// Asset: laser_barcode_scanner | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'laser_barcode_scanner',
  name: 'Laser Barcode Scanner',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'handheld_tool', 'laser_emitter', 'customizable_colorway'],
  sceneTags: ['barcode', 'scanner', 'laser', 'retail', 'pos', 'warehouse', 'electronics', 'product', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating callout anchor above the scanner head for product spec badges',
    muzzle_fx: 'Front optical aperture emitter point for laser scan line VFX',
    grip: 'Ergonomic pistol-grip handle anchor for handheld tool attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_yellow',
      options: ['industrial_yellow', 'retail_slate', 'clinical_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    headLength: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.64,
      step: 0.02
    },
    hasCradleStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBumperGuard: {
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
      label: 'Industrial Docked Scanner',
      values: { colorway: 'industrial_yellow', accentColor: '', headLength: 0.52, hasCradleStand: true, hasBumperGuard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Handheld Retail',
      values: { colorway: 'retail_slate', accentColor: '', headLength: 0.42, hasCradleStand: false, hasBumperGuard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Warehouse Long-Range',
      values: { colorway: 'industrial_yellow', accentColor: '', headLength: 0.64, hasCradleStand: true, hasBumperGuard: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Night Laser Scan',
      values: { colorway: 'retail_slate', accentColor: '#FF2A4B', headLength: 0.54, hasCradleStand: true, hasBumperGuard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clinical Pharmacy Scanner',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', headLength: 0.48, hasCradleStand: true, hasBumperGuard: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'thermal_receipt_printer',
    'countertop_pos_terminal',
    'shipping_barcode_parcel',
    'wireless_inventory_handheld'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLoftSurface,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_yellow', 'retail_slate', 'clinical_white'], 'industrial_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const headLength = clamp(options.headLength, 0.42, 0.64, 0.52);
  const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
  const hasBumperGuard = options.hasBumperGuard !== undefined ? Boolean(options.hasBumperGuard) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, headLength, hasCradleStand, hasBumperGuard, nightMode, scale: S
  });

  const PALETTES = {
    industrial_yellow: {
      body: '#E8A820', rubber: '#262B33', grip: '#303640', metal: '#B8C4D0',
      cradle: '#2C323B', brass: '#D4A24C', laser: '#FF2A4B', led: '#3FB950'
    },
    retail_slate: {
      body: '#3A4350', rubber: '#1D222A', grip: '#282E38', metal: '#C2CDD8',
      cradle: '#232932', brass: '#D4A24C', laser: '#FF3B5C', led: '#00E5FF'
    },
    clinical_white: {
      body: '#EAEFF5', rubber: '#748292', grip: '#617080', metal: '#BAC6D2',
      cradle: '#CFD9E3', brass: '#D4A24C', laser: '#00E5FF', led: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
  const laserHex = resolveHex(accentColor, pal.laser);
  const ledHex = pal.led;

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const cradleW = 0.50 * S;
  const cradleH = 0.105 * S;
  const cradleD = 0.58 * S;
  const scannerBaseY = hasCradleStand ? cradleH + 0.032 * S : 0.0;
  const handleH = 0.50 * S;
  const neckY = scannerBaseY + handleH;
  const headY = neckY + 0.125 * S;
  const headLen = headLength * S;
  const headRearZ = -headLen * 0.44;
  const headFrontZ = headLen * 0.56;
  const headHalfW = 0.128 * S;
  const headHalfH = 0.102 * S;
  const L = strictLayout({
    S, cradleW, cradleH, cradleD, scannerBaseY, handleH,
    neckY, headY, headLen, headRearZ, headFrontZ, headHalfW, headHalfH
  });

  const matBody = makeMat('mat_scanner_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matRubber = makeMat('mat_scanner_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_scanner_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matCradle = makeMat('mat_scanner_cradle', 'secondary_trim', {
    color: pal.cradle, roughness: 0.78, metalness: 0.05, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_scanner_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_scanner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
    color: '#9ED8F5', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, renderOrder: 6
  });
  const matLaser = makeMat('mat_scanner_laser', 'emissive_core', {
    color: laserHex, roughness: 0.12, metalness: 0.10,
    emissive: laserHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: laserHex, dayEmissiveIntensity: 0.42,
    nightEmissive: laserHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_scanner_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35
  });

  const matRearLcd = makeCanvasDecal('mat_scanner_rear_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = laserHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8F2FC';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SCAN READY', 32, 74, w - 64);
    const barWidths = [10, 4, 14, 6, 4, 16, 6, 10, 4, 12, 8, 4, 14, 6, 10, 4, 12, 6];
    let bx = 36;
    ctx2d.fillStyle = '#D8E6F2';
    for (let i = 0; i < barWidths.length; i++) {
      const bw = barWidths[i];
      if (i % 2 === 0) ctx2d.fillRect(bx, 98, bw, 118);
      bx += bw + 10;
    }
    ctx2d.fillStyle = laserHex;
    ctx2d.fillRect(28, 152, w - 56, 10);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('BT 5.2   98%', 32, h - 34, w - 64);
  }, {
    width: 512, height: 320, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matCradleDecal = makeCanvasDecal('mat_scanner_cradle_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = laserHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OPTIX-2D LASER', 28, h * 0.62, w - 120);
    ctx2d.fillStyle = ledHex;
    ctx2d.beginPath();
    ctx2d.arc(w - 52, h * 0.5, 18, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
    const lHex = rHex(applied.accentColor, p.laser);
    if (matByName.mat_scanner_body) matByName.mat_scanner_body.color.set(p.body);
    if (matByName.mat_scanner_rubber) matByName.mat_scanner_rubber.color.set(p.rubber);
    if (matByName.mat_scanner_grip) matByName.mat_scanner_grip.color.set(p.grip);
    if (matByName.mat_scanner_cradle) matByName.mat_scanner_cradle.color.set(p.cradle);
    if (matByName.mat_scanner_metal) matByName.mat_scanner_metal.color.set(p.metal);
    if (matByName.mat_scanner_laser) {
      matByName.mat_scanner_laser.color.set(lHex);
      setDayEmissive(matByName.mat_scanner_laser, lHex, 0.42);
      setNightEmissive(matByName.mat_scanner_laser, lHex, 1.65);
    }
    if (matByName.mat_scanner_led) {
      matByName.mat_scanner_led.color.set(p.led);
      setDayEmissive(matByName.mat_scanner_led, p.led, 0.28);
      setNightEmissive(matByName.mat_scanner_led, p.led, 1.35);
    }
    if (matByName.mat_scanner_rear_lcd) {
      setDayEmissive(matByName.mat_scanner_rear_lcd, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_scanner_rear_lcd, '#FFFFFF', 0.95);
    }
    if (matByName.mat_scanner_cradle_plaque) {
      setDayEmissive(matByName.mat_scanner_cradle_plaque, '#FFFFFF', 0.18);
      setNightEmissive(matByName.mat_scanner_cradle_plaque, '#FFFFFF', 0.85);
    }
  });

  if (hasCradleStand) {
    const cradleBaseGeo = makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.032 * S, 3, roleProfile.smoothness);
    const cradleBase = markNamedPart(makeMesh('cradle_base', cradleBaseGeo, matCradle));
    cradleBase.position.set(0, L.cradleH * 0.5 + 0.014 * S, -0.02 * S);
    animGroup.add(cradleBase);
    cradleBaseGeo.dispose();

    const footGeo = makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.cradleW * 0.36), 0.012 * S, -0.02 * S + sz * (L.cradleD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const dockWellGeo = makeRecessedPanel(0.245 * S, 0.165 * S, 0.265 * S, 0.032 * S, 0.105 * S, 0.012 * S, { upAxis: '+y' });
    const dockWell = markNamedPart(makeMesh('cradle_dock_well', dockWellGeo, matRubber));
    dockWell.position.set(0, L.cradleH + 0.068 * S, -0.085 * S);
    dockWell.rotation.x = -0.14;
    animGroup.add(dockWell);
    dockWellGeo.dispose();

    const rPin = 0.010 * S;
    const pinGeo = new THREE.CylinderGeometry(rPin, rPin * 1.15, 0.036 * S, 8);
    for (const [idx, px] of [-0.038 * S, 0, 0.038 * S].entries()) {
      const pin = makeMesh(`cradle_pogo_pin_${idx + 1}`, pinGeo, matBrass);
      pin.position.set(px, L.cradleH + 0.036 * S, -0.085 * S);
      animGroup.add(pin);
    }
    pinGeo.dispose();

    const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.275 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.55));
    const plaqueHousing = markNamedPart(makeMesh('cradle_plaque_housing', plaqueHousingGeo, matMetal));
    mountOnBounds(plaqueHousing, cradleBase, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueHousingGeo.dispose();
    mountSurfaceDecal('cradle_plaque_face', plaqueHousing, matCradleDecal, [0.235 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cradleLedGeo = makeRoundedBox(0.18 * S, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    const cradleLed = makeMesh('cradle_status_led', cradleLedGeo, matLed, false);
    cradleLed.position.set(0, L.cradleH + 0.016 * S, L.cradleD * 0.32);
    animGroup.add(cradleLed);
    cradleLedGeo.dispose();

    const rearPortGeo = makeRoundedBox(0.105 * S, 0.048 * S, 0.045 * S, 0.010 * S, 2, 2.5);
    const rearPort = makeMesh('cradle_rear_port', rearPortGeo, matMetal);
    rearPort.position.set(0, L.cradleH * 0.56 + 0.014 * S, -0.02 * S - L.cradleD * 0.5 - 0.006 * S);
    animGroup.add(rearPort);
    rearPortGeo.dispose();

    const cordGeo = makeTaperedTube([
      [0, L.cradleH * 0.56 + 0.014 * S, -0.02 * S - L.cradleD * 0.5],
      [0, L.cradleH * 0.44 + 0.014 * S, -0.02 * S - L.cradleD * 0.5 - 0.075 * S],
      [0.055 * S, 0.026 * S, -0.02 * S - L.cradleD * 0.5 - 0.12 * S],
      [0.125 * S, 0.024 * S, -0.02 * S - L.cradleD * 0.5 - 0.08 * S]
    ], [0.018 * S, 0.015 * S, 0.014 * S, 0.014 * S], 14, 8, { profile: 'round' });
    const cordMesh = makeMesh('cradle_usb_cord', cordGeo, matRubber);
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }

  const heelGeo = makeRoundedBox(0.162 * S, 0.095 * S, 0.196 * S, 0.024 * S, 3, roleProfile.smoothness);
  const heelMesh = markNamedPart(makeMesh('scanner_heel_cap', heelGeo, matBody));
  heelMesh.position.set(0, L.scannerBaseY + 0.048 * S, -0.088 * S);
  animGroup.add(heelMesh);
  heelGeo.dispose();

  const contactGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`scanner_contact_${sx > 0 ? 'l' : 'r'}`, contactGeo, matBrass);
    pad.position.set(sx * 0.036 * S, L.scannerBaseY + 0.008 * S, -0.088 * S);
    animGroup.add(pad);
  }
  contactGeo.dispose();

  const lanyardGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14);
  const lanyardRing = makeMesh('scanner_lanyard_ring', lanyardGeo, matMetal);
  lanyardRing.rotation.y = Math.PI * 0.5;
  lanyardRing.position.set(0, L.scannerBaseY + 0.048 * S, -0.186 * S);
  animGroup.add(lanyardRing);
  lanyardGeo.dispose();

  const handleProfile = [
    [-0.068 * S, -0.085 * S], [0.068 * S, -0.085 * S], [0.082 * S, -0.035 * S],
    [0.076 * S, 0.055 * S], [0.052 * S, 0.092 * S], [-0.052 * S, 0.092 * S],
    [-0.076 * S, 0.055 * S], [-0.082 * S, -0.035 * S]
  ];
  const handleGeo = makeLoftSurface(
    [
      [0, L.scannerBaseY + 0.065 * S, -0.088 * S],
      [0, L.scannerBaseY + L.handleH * 0.42, -0.062 * S],
      [0, L.scannerBaseY + L.handleH * 0.78, -0.024 * S],
      [0, L.neckY + 0.035 * S, -0.005 * S]
    ],
    [
      { t: 0.0, profile: handleProfile, scaleX: 1.04, scaleY: 1.06 },
      { t: 0.42, profile: handleProfile, scaleX: 0.92, scaleY: 0.94 },
      { t: 0.78, profile: handleProfile, scaleX: 0.96, scaleY: 1.02 },
      { t: 1.0, profile: handleProfile, scaleX: 1.12, scaleY: 1.15 }
    ],
    { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  );
  const handleMesh = markNamedPart(makeMesh('scanner_handle_core', handleGeo, matBody));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripWrapGeo = makeTaperedTube([
    [0, L.scannerBaseY + 0.10 * S, -0.138 * S],
    [0, L.scannerBaseY + L.handleH * 0.48, -0.114 * S],
    [0, L.neckY - 0.05 * S, -0.072 * S]
  ], [0.052 * S, 0.056 * S, 0.050 * S], 12, 10, {
    profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, -1]
  });
  const gripWrap = markNamedPart(makeMesh('scanner_grip_backstrap', gripWrapGeo, matGrip));
  animGroup.add(gripWrap);
  gripWrapGeo.dispose();

  const ribGeo = makeRoundedBox(0.112 * S, 0.022 * S, 0.032 * S, 0.008 * S, 2, 2.4);
  for (let i = 0; i < 3; i++) {
    const t = 0.24 + i * 0.18;
    const rib = makeMesh(`scanner_finger_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(0, L.scannerBaseY + L.handleH * t, -0.088 * S + t * 0.082 * S + 0.076 * S);
    rib.rotation.x = -0.18;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, L.neckY - 0.048 * S, 0.068 * S], {
    role: 'trigger_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 22] }
  }));
  const triggerOffset = makeOffsetGroup(triggerPivot, 'trigger_offset', { rot: [0.10, 0, 0] });
  const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.015 * S, 0.020 * S], [0.032 * S, 0.015 * S], [0.052 * S, -0.025 * S],
      [0.042 * S, -0.088 * S], [0.014 * S, -0.095 * S], [-0.018 * S, -0.048 * S]
    ],
    0.054 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const triggerMesh = markNamedPart(makeMesh('scanner_trigger_blade', triggerGeo, matMetal));
  triggerOffset.add(triggerMesh);
  triggerGeo.dispose();

  const rTriggerPin = 0.011 * S;
  const triggerPinGeo = new THREE.CylinderGeometry(rTriggerPin, rTriggerPin, 0.146 * S, 10);
  const triggerPin = makeMesh('scanner_trigger_pin', triggerPinGeo, matBrass);
  triggerPin.rotation.z = Math.PI * 0.5;
  triggerPivot.add(triggerPin);
  triggerPinGeo.dispose();

  const neckCollarGeo = makeRoundedBox(0.185 * S, 0.088 * S, 0.215 * S, 0.024 * S, 3, { smoothness: 2.5, taper: 1.16 });
  const neckCollar = makeMesh('scanner_neck_collar', neckCollarGeo, matRubber);
  neckCollar.position.set(0, L.neckY + 0.018 * S, -0.004 * S);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const headProfile = [
    [-0.78, -0.82], [0.78, -0.82], [1.0, -0.35], [1.0, 0.42],
    [0.74, 0.92], [0.35, 1.0], [-0.35, 1.0], [-0.74, 0.92],
    [-1.0, 0.42], [-1.0, -0.35]
  ];
  const headGeo = makeLoftSurface(
    [
      [0, L.headY - 0.010 * S, L.headRearZ],
      [0, L.headY + 0.004 * S, L.headRearZ + L.headLen * 0.38],
      [0, L.headY + 0.012 * S, L.headRearZ + L.headLen * 0.84],
      [0, L.headY + 0.008 * S, L.headFrontZ]
    ],
    [
      { t: 0.0, profile: headProfile, scaleX: L.headHalfW * 0.72, scaleY: L.headHalfH * 0.72 },
      { t: 0.38, profile: headProfile, scaleX: L.headHalfW * 0.92, scaleY: L.headHalfH * 0.92 },
      { t: 0.84, profile: headProfile, scaleX: L.headHalfW * 1.06, scaleY: L.headHalfH * 1.06 },
      { t: 1.0, profile: headProfile, scaleX: L.headHalfW * 1.01, scaleY: L.headHalfH * 1.01 }
    ],
    { tubularSeg: 14, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
  );
  const headMesh = markNamedPart(makeMesh('scanner_head_shell', headGeo, matBody));
  animGroup.add(headMesh);
  headGeo.dispose();

  const bayGeo = makeRecessedPanel(0.215 * S, 0.148 * S, 0.068 * S, 0.022 * S, 0.046 * S, 0.010 * S, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('scanner_window_bay', bayGeo, matRubber));
  bayMesh.position.set(0, L.headY + 0.006 * S, L.headFrontZ - 0.014 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + 0.006 * S, L.headFrontZ - 0.014 * S], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const mirrorGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.038 * S, 8)));
  const mirrorMesh = makeMesh('scanner_laser_mirror', mirrorGeo, matMetal);
  corePivot.add(mirrorMesh);
  mirrorGeo.dispose();

  const laserBarGeo = makeRoundedBox(0.152 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.4);
  const laserBar = markNamedPart(makeMesh('scanner_laser_emitter', laserBarGeo, matLaser, false));
  laserBar.position.set(0, L.headY + 0.006 * S, L.headFrontZ + 0.006 * S);
  animGroup.add(laserBar);
  laserBarGeo.dispose();

  const rLens = 0.017 * S;
  const lensGeo = new THREE.CylinderGeometry(rLens, rLens * 1.1, 0.022 * S, 12);
  for (const sx of [-1, 1]) {
    const lens = makeMesh(`scanner_optic_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matMetal);
    lens.rotation.x = Math.PI * 0.5;
    lens.position.set(sx * 0.058 * S, L.headY + 0.026 * S, L.headFrontZ - 0.010 * S);
    animGroup.add(lens);
  }
  lensGeo.dispose();

  const glassGeo = makeRoundedBox(0.172 * S, 0.104 * S, 0.008 * S, 0.004 * S, 2, 2.4);
  const glassMesh = markNamedPart(makeMesh('scanner_window_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.headY + 0.006 * S, L.headFrontZ + 0.020 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const topLedBezelGeo = makeRoundedBox(0.118 * S, 0.022 * S, 0.056 * S, 0.008 * S, 2, 2.5);
  const topLedBezel = makeMesh('scanner_top_led_bezel', topLedBezelGeo, matRubber);
  topLedBezel.position.set(0, L.headY + L.headHalfH * 1.03, L.headRearZ + L.headLen * 0.62);
  animGroup.add(topLedBezel);
  topLedBezelGeo.dispose();

  const topLedGeo = makeRoundedBox(0.088 * S, 0.012 * S, 0.028 * S, 0.004 * S, 2, 2.4);
  const topLed = makeMesh('scanner_top_led_bar', topLedGeo, matLed, false);
  topLed.position.set(0, L.headY + L.headHalfH * 1.10, L.headRearZ + L.headLen * 0.62);
  animGroup.add(topLed);
  topLedGeo.dispose();

  const btnGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.036 * S, 0.007 * S, 2, 2.5);
  for (const [bIdx, bx] of [-0.028 * S, 0.028 * S].entries()) {
    const btn = makeMesh(`scanner_top_btn_${bIdx + 1}`, btnGeo, matMetal);
    btn.position.set(bx, L.headY + L.headHalfH * 0.94, L.headRearZ + L.headLen * 0.34);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ventGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (let vi = 0; vi < 2; vi++) {
      const vent = makeMesh(`scanner_vent_${sx > 0 ? 'l' : 'r'}_${vi + 1}`, ventGeo, matRubber);
      vent.position.set(sx * (L.headHalfW * 0.94), L.headY + 0.028 * S, L.headRearZ + L.headLen * (0.34 + vi * 0.16));
      animGroup.add(vent);
    }
  }
  ventGeo.dispose();

  const rearLcdBezelGeo = makeRoundedBox(0.156 * S, 0.106 * S, 0.036 * S, 0.012 * S, 2, 2.5);
  const rearLcdBezel = markNamedPart(makeMesh('scanner_rear_lcd_bezel', rearLcdBezelGeo, matRubber));
  rearLcdBezel.position.set(0, L.headY - 0.006 * S, L.headRearZ - 0.010 * S);
  animGroup.add(rearLcdBezel);
  rearLcdBezelGeo.dispose();
  mountSurfaceDecal('scanner_rear_lcd_face', rearLcdBezel, matRearLcd, [0.128 * S, 0.080 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, L.headLen * 0.42, 0.006 * S, 2, 2.5));
  const rScrew = 0.010 * S;
  const screwGeo = new THREE.CylinderGeometry(rScrew, rScrew, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    const plate = makeMesh(`scanner_side_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matMetal);
    plate.position.set(sx * (L.headHalfW * 0.98), L.headY - 0.008 * S, L.headRearZ + L.headLen * 0.48);
    animGroup.add(plate);
    for (const [sIdx, szOff] of [-0.075 * S, 0.075 * S].entries()) {
      const screw = makeMesh(`scanner_screw_${sx > 0 ? 'l' : 'r'}_${sIdx + 1}`, screwGeo, matBrass);
      screw.rotation.z = Math.PI * 0.5;
      screw.position.set(sx * (L.headHalfW * 1.05), L.headY - 0.008 * S, L.headRearZ + L.headLen * 0.48 + szOff);
      animGroup.add(screw);
    }
  }
  sidePlateGeo.dispose();
  screwGeo.dispose();

  if (hasBumperGuard) {
    const noseHorizGeo = makeRoundedBox(L.headHalfW * 2.18, 0.036 * S, 0.082 * S, 0.014 * S, 2, 2.45);
    const noseTop = markNamedPart(makeMesh('scanner_bumper_top', noseHorizGeo, matRubber));
    noseTop.position.set(0, L.headY + L.headHalfH * 1.08, L.headFrontZ - 0.012 * S);
    const noseBot = makeMesh('scanner_bumper_bot', noseHorizGeo, matRubber);
    noseBot.position.set(0, L.headY - L.headHalfH * 0.96, L.headFrontZ - 0.012 * S);
    animGroup.add(noseTop, noseBot);
    noseHorizGeo.dispose();

    const noseSideGeo = makeRoundedBox(0.038 * S, L.headHalfH * 2.02, 0.082 * S, 0.014 * S, 2, 2.45);
    for (const sx of [-1, 1]) {
      const noseSide = makeMesh(`scanner_bumper_nose_${sx > 0 ? 'l' : 'r'}`, noseSideGeo, matRubber);
      noseSide.position.set(sx * (L.headHalfW * 1.08), L.headY + 0.006 * S, L.headFrontZ - 0.012 * S);
      animGroup.add(noseSide);

      const railGeo = makeTaperedTube([
        [sx * (L.headHalfW * 0.78), L.headY + 0.038 * S, L.headRearZ + 0.02 * S],
        [sx * (L.headHalfW * 1.02), L.headY + 0.046 * S, L.headRearZ + L.headLen * 0.50],
        [sx * (L.headHalfW * 1.08), L.headY + 0.042 * S, L.headFrontZ - 0.02 * S]
      ], [0.018 * S, 0.022 * S, 0.024 * S], 10, 8, {
        profile: 'd_trim', normalHint: [sx, 0.25, 0]
      });
      const rail = makeMesh(`scanner_bumper_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matRubber);
      animGroup.add(rail);
      railGeo.dispose();
    }
    noseSideGeo.dispose();

    const heelBumpGeo = makeRoundedBox(0.184 * S, 0.044 * S, 0.125 * S, 0.016 * S, 2, 2.45);
    const heelBump = makeMesh('scanner_bumper_heel', heelBumpGeo, matRubber);
    heelBump.position.set(0, L.scannerBaseY + 0.036 * S, -0.142 * S);
    animGroup.add(heelBump);
    heelBumpGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.headY + L.headHalfH + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('muzzle_fx', animGroup, [0, L.headY + 0.006 * S, L.headFrontZ + 0.028 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('grip', animGroup, [0, L.scannerBaseY + L.handleH * 0.48, -0.056 * S], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_scanner_main',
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