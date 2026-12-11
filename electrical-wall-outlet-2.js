// Asset: electrical_wall_outlet | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'electrical_wall_outlet',
  name: 'Electrical Wall Outlet',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_cover', 'toggleable_switch', 'power_source', 'customizable_colorway'],
  sceneTags: ['electrical', 'outlet', 'socket', 'wall', 'switch', 'usb', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed outlet faceplate for status VFX or plug adapters',
    slot_1: 'Primary AC receptacle front face for plug-in cords or adapters',
    slot_2: 'Secondary AC receptacle front face on double-gang configurations',
    top_stack: 'Top outer hood of the hinged protective cover'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_ivory',
      options: ['studio_ivory', 'industrial_slate', 'brass_heritage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gangCount: {
      type: 'select',
      group: 'structure',
      default: 'double',
      options: ['single', 'double']
    },
    hasUsbModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.85,
      max: 1.6,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Dual Outlet',
      values: { colorway: 'studio_ivory', accentColor: '', gangCount: 'double', hasUsbModule: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Outlet',
      values: { colorway: 'studio_ivory', accentColor: '', gangCount: 'single', hasUsbModule: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Workshop Heavy Station',
      values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', gangCount: 'double', hasUsbModule: true, openAmount: 0.85, nightMode: false, scale: 1.45 }
    },
    night_or_state: {
      label: 'Nightlight Powered Outlet',
      values: { colorway: 'industrial_slate', accentColor: '#00E5FF', gangCount: 'double', hasUsbModule: true, openAmount: 0.55, nightMode: true, scale: 1.1 }
    },
    alt_silhouette: {
      label: 'Heritage Brass Single + USB',
      values: { colorway: 'brass_heritage', accentColor: '#FF9E2C', gangCount: 'single', hasUsbModule: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'heavy_power_plug_cord',
    'wall_light_dimmer_switch',
    'industrial_breaker_box',
    'surge_protector_power_strip'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_ivory', 'industrial_slate', 'brass_heritage'], 'studio_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gangCount = pick(options.gangCount, ['single', 'double'], 'double');
  const hasUsbModule = options.hasUsbModule !== undefined ? Boolean(options.hasUsbModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.6, 1.0);

  setAppliedOptions({
    colorway, accentColor, gangCount, hasUsbModule, openAmount, nightMode, scale: scaleVal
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
    studio_ivory:     { body: '#F2EDE2', trim: '#DDD6C8', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#383E47', cavity: '#262B33', led: '#00E5FF', reset: '#C93B4B', glass: '#B8E0F6' },
    industrial_slate: { body: '#525964', trim: '#3D444E', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#262A30', cavity: '#1B1F26', led: '#FF9E2C', reset: '#D64545', glass: '#9AC6DF' },
    brass_heritage:   { body: '#C89B4B', trim: '#8F6B2E', metal: '#D4A24C', brass: '#E2B862', rubber: '#3A3028', cavity: '#221E1A', led: '#FF9E2C', reset: '#B83838', glass: '#DFD2B8' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_ivory;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const isDouble = gangCount === 'double';
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);
  const plateW = (isDouble ? 0.215 : 0.132) * S;
  const plateH = (hasUsbModule ? 0.168 : 0.148) * S;
  const gasketD = 0.008 * S;
  const boxD = 0.038 * S;
  const bezelW = 0.015 * S;
  const recessD = 0.014 * S;
  const faceThick = 0.008 * S;
  const innerW = plateW - bezelW * 2.15;
  const innerH = plateH - bezelW * 2.15;
  const faceZ = gasketD + boxD - recessD + faceThick;
  const sockW = 0.068 * S;
  const sockH = 0.064 * S;
  const sockProtrude = 0.007 * S;
  const gangOffsetX = isDouble ? 0.048 * S : 0;
  const receptacleY = hasUsbModule ? 0.012 * S : -0.008 * S;
  const switchY = receptacleY + sockH * 0.5 + 0.022 * S;
  const usbY = -plateH * 0.5 + bezelW + 0.020 * S;
  const lidHingeY = plateH * 0.5 + 0.005 * S;
  const lidHingeZ = gasketD + boxD * 0.44;
  const lidOverhangZ = boxD * 0.56 + 0.024 * S;
  const rScrew = 0.0068 * S;
  const rGrommet = 0.013 * S;
  const rPin = 0.0055 * S;

  const L = strictLayout({
    S, isDouble, smooth, plateW, plateH, gasketD, boxD, bezelW, recessD, faceThick,
    innerW, innerH, faceZ, sockW, sockH, sockProtrude, gangOffsetX, receptacleY,
    switchY, usbY, lidHingeY, lidHingeZ, lidOverhangZ, rScrew, rGrommet, rPin
  });

  const matBody = makeMat('mat_outlet_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: colorway === 'brass_heritage' ? 0.42 : 0.05,
    hdrMetalness: colorway === 'brass_heritage' ? 0.82 : 0.08,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_outlet_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: colorway === 'brass_heritage' ? 0.36 : 0.06,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25
  });
  const matMetal = makeMat('mat_outlet_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_outlet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_outlet_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matCavity = makeMat('mat_outlet_cavity', 'stone_mineral', {
    color: pal.cavity, roughness: 0.84, metalness: 0.04
  });
  const matReset = makeMat('mat_outlet_reset', 'cloth_accent', {
    color: pal.reset, roughness: 0.38, metalness: 0.04
  });
  const matUsbTongue = makeMat('mat_outlet_usb_tongue', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.36, metalness: 0.06
  });
  const matGlass = makeMat('mat_outlet_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_outlet_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matNightBar = makeMat('mat_outlet_nightbar', 'emissive_core', {
    color: '#EEF5FB', roughness: 0.18, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.25 : 0.04,
    dayEmissive: '#EEF5FB', dayEmissiveIntensity: 0.04,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_ivory;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_outlet_body) matByName.mat_outlet_body.color.set(p.body);
    if (matByName.mat_outlet_trim) matByName.mat_outlet_trim.color.set(p.trim);
    if (matByName.mat_outlet_metal) matByName.mat_outlet_metal.color.set(p.metal);
    if (matByName.mat_outlet_brass) matByName.mat_outlet_brass.color.set(p.brass);
    if (matByName.mat_outlet_rubber) matByName.mat_outlet_rubber.color.set(p.rubber);
    if (matByName.mat_outlet_cavity) matByName.mat_outlet_cavity.color.set(p.cavity);
    if (matByName.mat_outlet_reset) matByName.mat_outlet_reset.color.set(p.reset);
    if (matByName.mat_outlet_glass) matByName.mat_outlet_glass.color.set(p.glass);
    if (matByName.mat_outlet_led) {
      matByName.mat_outlet_led.color.set(lHex);
      setDayEmissive(matByName.mat_outlet_led, lHex, 0.22);
      setNightEmissive(matByName.mat_outlet_led, lHex, 1.65);
    }
    if (matByName.mat_outlet_nightbar) {
      setDayEmissive(matByName.mat_outlet_nightbar, '#EEF5FB', 0.04);
      setNightEmissive(matByName.mat_outlet_nightbar, lHex, 1.25);
    }
  });

  // 1. Wall-back rubber sealing gasket & rear mounting ears (z = 0 plane)
  const gasketGeo = makeRoundedBox(L.plateW + 0.008 * S, L.plateH + 0.008 * S, L.gasketD, 0.009 * S, 2, L.smooth);
  const gasketMesh = markNamedPart(makeMesh('outlet_wall_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, 0, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, L.gasketD + 0.006 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`outlet_mount_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matMetal);
    ear.position.set(sx * (L.plateW * 0.5 + 0.005 * S), 0, (L.gasketD + 0.006 * S) * 0.5);
    animGroup.add(ear);
  }
  earGeo.dispose();

  // 2. Main recessed wall-box housing
  const housingGeo = makeRecessedPanel(L.plateW, L.plateH, L.boxD, L.bezelW, L.recessD, 0.009 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('outlet_housing', housingGeo, matBody));
  housingMesh.position.set(0, 0, L.gasketD + L.boxD * 0.5);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // 3. Inner faceplate insert
  const faceGeo = makeRoundedBox(L.innerW, L.innerH, L.faceThick, 0.005 * S, 2, L.smooth);
  const faceMesh = markNamedPart(makeMesh('outlet_faceplate', faceGeo, matTrim));
  faceMesh.position.set(0, 0, L.faceZ - L.faceThick * 0.5);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  // 4. Bottom cable conduit grommet (watertight lathe)
  const grommetGeo = makeLatheProfile([
    [0, 0],
    [L.rGrommet * 1.15, 0],
    [L.rGrommet * 1.15, 0.005 * S],
    [L.rGrommet * 0.88, 0.007 * S],
    [L.rGrommet * 0.88, 0.014 * S],
    [L.rGrommet * 0.62, 0.016 * S],
    [0, 0.016 * S]
  ], 14);
  const grommetMesh = markNamedPart(makeMesh('outlet_bottom_grommet', grommetGeo, matRubber));
  grommetMesh.rotation.x = Math.PI;
  grommetMesh.position.set(0, -L.plateH * 0.5 + 0.002 * S, L.gasketD + L.boxD * 0.48);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  // 5. Faceplate mounting screws
  const screwHeadGeo = makeLatheProfile([
    [0, 0],
    [L.rScrew, 0],
    [L.rScrew, 0.0025 * S],
    [L.rScrew * 0.72, 0.005 * S],
    [0, 0.0055 * S]
  ], 12);
  const screwSlotGeo = makeRoundedBox(L.rScrew * 1.45, 0.0022 * S, 0.0025 * S, 0.0005 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const screwX = sx * (L.innerW * 0.5 - 0.011 * S);
    const screwY = L.receptacleY;
    const screwHead = makeMesh(`outlet_screw_${sx > 0 ? 'l' : 'r'}`, screwHeadGeo, matMetal);
    screwHead.rotation.x = Math.PI * 0.5;
    screwHead.position.set(screwX, screwY, L.faceZ - 0.001 * S);
    animGroup.add(screwHead);

    const screwSlot = makeMesh(`outlet_screw_slot_${sx > 0 ? 'l' : 'r'}`, screwSlotGeo, matCavity, false);
    screwSlot.position.set(screwX, screwY, L.faceZ + 0.0046 * S);
    animGroup.add(screwSlot);
  }
  screwHeadGeo.dispose();
  screwSlotGeo.dispose();

  // 6. AC Power Receptacle(s) + Articulated Rocker Switch(es)
  const sockBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sockW, L.sockH, L.sockProtrude, 0.010 * S, 2, L.smooth));
  const slotGroundGeo = makeRoundedBox(0.0075 * S, 0.014 * S, 0.0055 * S, 0.0018 * S, 1, 2.4);
  const slotBladeGeo = makeRoundedBox(0.013 * S, 0.0075 * S, 0.0055 * S, 0.0018 * S, 1, 2.4);
  const contactPinGeo = makeRoundedBox(0.006 * S, 0.0036 * S, 0.004 * S, 0.0008 * S, 1, 2.2);
  const swBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.0065 * S, 0.004 * S, 1, 2.6));
  const swPaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.010 * S, 0.0032 * S, 2, 2.4));
  const swStripeGeo = makeRoundedBox(0.014 * S, 0.0032 * S, 0.0042 * S, 0.001 * S, 1, 2.2);

  const gangPositions = L.isDouble ? [-L.gangOffsetX, L.gangOffsetX] : [0];
  const switchTiltRad = nightMode ? -0.21 : 0.21;

  for (const [gIdx, gx] of gangPositions.entries()) {
    const tag = gIdx + 1;
    const sockZ = L.faceZ + L.sockProtrude * 0.5;
    const sockFaceZ = L.faceZ + L.sockProtrude;

    const sockBezel = markNamedPart(makeMesh(`outlet_receptacle_bezel_${tag}`, sockBezelGeo, matBody));
    sockBezel.position.set(gx, L.receptacleY, sockZ);
    animGroup.add(sockBezel);

    // Top vertical ground slot + bottom-left/right horizontal live/neutral slots
    const slotG = makeMesh(`outlet_slot_g_${tag}`, slotGroundGeo, matCavity, false);
    slotG.position.set(gx, L.receptacleY + 0.015 * S, sockFaceZ + 0.0022 * S);
    animGroup.add(slotG);

    for (const [sSide, sx] of [['l', -1], ['r', 1]]) {
      const slotB = makeMesh(`outlet_slot_${sSide}_${tag}`, slotBladeGeo, matCavity, false);
      slotB.position.set(gx + sx * 0.016 * S, L.receptacleY - 0.010 * S, sockFaceZ + 0.0022 * S);
      animGroup.add(slotB);

      const contact = makeMesh(`outlet_contact_${sSide}_${tag}`, contactPinGeo, matBrass, false);
      contact.position.set(gx + sx * 0.016 * S, L.receptacleY - 0.010 * S, sockFaceZ + 0.0042 * S);
      animGroup.add(contact);
    }

    // Rocker switch surround + articulated switch pivot
    const swBezel = makeMesh(`outlet_switch_bezel_${tag}`, swBezelGeo, matCavity);
    swBezel.position.set(gx, L.switchY, L.faceZ + 0.0025 * S);
    animGroup.add(swBezel);

    const swPivotName = tag === 1 ? 'switch_pivot' : `switch_${tag}_pivot`;
    const swPivot = markNamedPart(mountPivotAtLocal(swPivotName, animGroup, [gx, L.switchY, L.faceZ + 0.004 * S], {
      role: 'rocker_switch',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-18, 18] },
      defaultOpenRatio: nightMode ? 1 : 0
    }));
    const swOffset = makeOffsetGroup(swPivot, `switch_${tag}_offset`, { rot: [switchTiltRad, 0, 0] });

    const swPaddle = makeMesh(`outlet_switch_paddle_${tag}`, swPaddleGeo, matBody);
    swPaddle.position.set(0, 0, 0.004 * S);
    swOffset.add(swPaddle);

    const swStripe = makeMesh(`outlet_switch_stripe_${tag}`, swStripeGeo, matReset, false);
    swStripe.position.set(0, 0.0042 * S, 0.0085 * S);
    swOffset.add(swStripe);

    addSocket(`slot_${tag}`, animGroup, [gx, L.receptacleY, sockFaceZ + 0.005 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'pipe_port']
    });
  }
  sockBezelGeo.dispose(); slotGroundGeo.dispose(); slotBladeGeo.dispose();
  contactPinGeo.dispose(); swBezelGeo.dispose(); swPaddleGeo.dispose(); swStripeGeo.dispose();

  // 7. GFCI Test & Reset tactile micro-buttons + Power Status LED
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, 0.010 * S, 0.007 * S, 0.0022 * S, 1, 2.4));
  const btnX = L.isDouble ? 0 : -L.innerW * 0.28;
  const btnBaseY = L.isDouble ? L.receptacleY : L.switchY;

  const btnTest = markNamedPart(makeMesh('outlet_btn_test', btnGeo, matRubber));
  btnTest.position.set(btnX, btnBaseY + 0.008 * S, L.faceZ + 0.003 * S);
  animGroup.add(btnTest);

  const btnReset = markNamedPart(makeMesh('outlet_btn_reset', btnGeo, matReset));
  btnReset.position.set(btnX, btnBaseY - 0.008 * S, L.faceZ + 0.003 * S);
  animGroup.add(btnReset);
  btnGeo.dispose();

  const ledGeo = makeRoundedBox(0.010 * S, 0.0055 * S, 0.0055 * S, 0.0022 * S, 1, 2.2);
  const powerLed = markNamedPart(makeMesh('outlet_power_led', ledGeo, matLed, false));
  powerLed.position.set(L.isDouble ? 0 : L.innerW * 0.28, L.switchY, L.faceZ + 0.0028 * S);
  animGroup.add(powerLed);
  ledGeo.dispose();

  // Subtle recessed bottom nightlight accent strip (<= 10% surface area)
  const nightBarGeo = makeRoundedBox(L.innerW * 0.42, 0.0055 * S, 0.005 * S, 0.0022 * S, 1, 2.2);
  const nightBar = markNamedPart(makeMesh('outlet_night_bar', nightBarGeo, matNightBar, false));
  nightBar.position.set(0, -L.plateH * 0.5 + L.bezelW * 0.52, L.gasketD + L.boxD + 0.0018 * S);
  animGroup.add(nightBar);
  nightBarGeo.dispose();

  // 8. Optional USB-A + USB-C Fast-Charge Module
  if (hasUsbModule) {
    const usbBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.024 * S, 0.0065 * S, 0.0045 * S, 2, L.smooth));
    const usbBezel = markNamedPart(makeMesh('outlet_usb_bezel', usbBezelGeo, matMetal));
    usbBezel.position.set(0, L.usbY, L.faceZ + 0.0032 * S);
    animGroup.add(usbBezel);
    usbBezelGeo.dispose();

    const usbAGeo = makeRoundedBox(0.019 * S, 0.009 * S, 0.0055 * S, 0.0016 * S, 1, 2.2);
    const usbA = makeMesh('outlet_usb_a_port', usbAGeo, matCavity, false);
    usbA.position.set(-0.016 * S, L.usbY, L.faceZ + 0.0056 * S);
    animGroup.add(usbA);
    usbAGeo.dispose();

    const usbTongueGeo = makeRoundedBox(0.015 * S, 0.0028 * S, 0.0048 * S, 0.0008 * S, 1, 2.0);
    const usbTongue = makeMesh('outlet_usb_a_tongue', usbTongueGeo, matUsbTongue, false);
    usbTongue.position.set(-0.016 * S, L.usbY + 0.0016 * S, L.faceZ + 0.0072 * S);
    animGroup.add(usbTongue);
    usbTongueGeo.dispose();

    const usbCGeo = makeRoundedBox(0.014 * S, 0.0065 * S, 0.0055 * S, 0.0028 * S, 2, 2.4);
    const usbC = makeMesh('outlet_usb_c_port', usbCGeo, matCavity, false);
    usbC.position.set(0.013 * S, L.usbY, L.faceZ + 0.0056 * S);
    animGroup.add(usbC);
    usbCGeo.dispose();

    const usbLedGeo = makeRoundedBox(0.005 * S, 0.005 * S, 0.005 * S, 0.002 * S, 1, 2.2);
    const usbLed = makeMesh('outlet_usb_led', usbLedGeo, matLed, false);
    usbLed.position.set(0.028 * S, L.usbY, L.faceZ + 0.0056 * S);
    animGroup.add(usbLed);
    usbLedGeo.dispose();
  }

  // 9. 512px Voltage & Safety Spec Label Decal on upper front housing bezel
  const matSpecDecal = makeCanvasDecal('mat_outlet_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(44, 18);
    ctx2d.lineTo(28, 52);
    ctx2d.lineTo(42, 52);
    ctx2d.lineTo(34, 78);
    ctx2d.lineTo(56, 44);
    ctx2d.lineTo(42, 44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2EDE2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('240V ~ 16A GFCI', 74, h * 0.5, w - 92);
  }, { width: 512, height: 96, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('outlet_spec_decal', housingMesh, matSpecDecal, [L.plateW * 0.44, L.bezelW * 0.72], {
    face: '+z',
    offsetUV: [0, L.plateH * 0.5 - L.bezelW * 0.5],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Top hinge lugs + Articulated Weatherproof Flip Cover (lid_pivot at Z <= baseCenter.z)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.015 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const lugSpanX = L.plateW * 0.32;
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`outlet_hinge_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
    lug.position.set(sx * lugSpanX, L.plateH * 0.5 + 0.003 * S, L.lidHingeZ);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const pinGeo = makeLatheProfile([
    [0, -lugSpanX - 0.012 * S],
    [L.rPin, -lugSpanX - 0.012 * S],
    [L.rPin, lugSpanX + 0.012 * S],
    [0, lugSpanX + 0.012 * S]
  ], 10);
  const pinMesh = markNamedPart(makeMesh('outlet_lid_hinge_pin', pinGeo, matBrass));
  pinMesh.rotation.z = -Math.PI * 0.5;
  lidOffset.add(pinMesh);
  pinGeo.dispose();

  const hoodW = L.plateW + 0.006 * S;
  const lidTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.009 * S, L.lidOverhangZ, 0.004 * S, 2, L.smooth));
  const lidTop = markNamedPart(makeMesh('outlet_lid_top', lidTopGeo, matBody));
  lidTop.position.set(0, 0.003 * S, L.lidOverhangZ * 0.5);
  lidOffset.add(lidTop);
  lidTopGeo.dispose();

  const visorH = L.plateH * 0.92;
  const visorZ = L.lidOverhangZ - 0.005 * S;
  const visorGeo = makeRoundedBox(hoodW - 0.014 * S, visorH - 0.012 * S, 0.006 * S, 0.003 * S, 1, 2.4);
  const visorMesh = markNamedPart(makeMesh('outlet_lid_visor', visorGeo, matGlass, false));
  visorMesh.position.set(0, -visorH * 0.5, visorZ);
  lidOffset.add(visorMesh);
  visorGeo.dispose();

  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, visorH, 0.010 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rimSide = makeMesh(`outlet_lid_rim_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matTrim);
    rimSide.position.set(sx * (hoodW * 0.5 - 0.004 * S), -visorH * 0.5, visorZ);
    lidOffset.add(rimSide);
  }
  rimSideGeo.dispose();

  const rimBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.010 * S, 0.011 * S, 0.0035 * S, 1, 2.6));
  const rimBot = makeMesh('outlet_lid_rim_b', rimBotGeo, matTrim);
  rimBot.position.set(0, -visorH + 0.004 * S, visorZ);
  lidOffset.add(rimBot);
  rimBotGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  const lidTab = markNamedPart(makeMesh('outlet_lid_tab', tabGeo, matMetal));
  lidTab.position.set(0, -visorH - 0.002 * S, visorZ + 0.006 * S);
  lidOffset.add(lidTab);
  tabGeo.dispose();

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.receptacleY, L.faceZ + 0.004 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.008 * S, L.lidOverhangZ * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_outlet_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_outlet_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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