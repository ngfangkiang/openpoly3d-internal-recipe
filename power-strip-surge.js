// Asset: power_strip_surge | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Surge protector power strip with hinged switch safety guard, articulated rocker, USB-C/A hub, and grounded cord.
export const meta = {
  id: 'power_strip_surge',
  name: 'Power Strip Surge Protector',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_switch', 'power_distribution', 'customizable_colorway'],
  sceneTags: ['power_strip', 'surge_protector', 'electronics', 'office', 'tech', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary AC outlet #1 for desktop plugs or power bricks',
    slot_2: 'AC outlet #2 for monitor or peripheral power plugs',
    slot_3: 'AC outlet #3 for charger or lamp plugs',
    top_stack: 'Top center deck for cable clips or small desktop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_slate',
      options: ['matte_slate', 'studio_ivory', 'hazard_workshop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    outletCount: {
      type: 'number',
      group: 'proportion',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasUsbHub: {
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
      step: 0.25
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
      label: 'Slate 6-Outlet Pro',
      values: { colorway: 'matte_slate', accentColor: '', outletCount: 6, hasUsbHub: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 4-Outlet Strip',
      values: { colorway: 'studio_ivory', accentColor: '', outletCount: 4, hasUsbHub: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Workshop 8-Outlet Rig',
      values: { colorway: 'hazard_workshop', accentColor: '', outletCount: 8, hasUsbHub: true, openAmount: 1.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Surge',
      values: { colorway: 'matte_slate', accentColor: '#00E5FF', outletCount: 6, hasUsbHub: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Ivory 8-Outlet',
      values: { colorway: 'studio_ivory', accentColor: '#FF9E2C', outletCount: 8, hasUsbHub: false, openAmount: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'desktop_ups_battery',
    'coiled_usb_cable',
    'smart_wall_charger',
    'desk_cable_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_slate', 'studio_ivory', 'hazard_workshop'], 'matte_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawOutlets = clampInt(options.outletCount, 4, 8, 6);
  const outletCount = rawOutlets % 2 === 0 ? rawOutlets : rawOutlets + 1;
  const hasUsbHub = options.hasUsbHub !== undefined ? Boolean(options.hasUsbHub) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, outletCount, hasUsbHub, openAmount, nightMode, scale: S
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
    matte_slate:     { body: '#3C4450', deck: '#252A32', bumper: '#2E343E', metal: '#C4CED8', brass: '#D4A24C', rocker: '#D93B48', led: '#2ECC71', usb: '#2F6FD6', cord: '#22262E' },
    studio_ivory:    { body: '#E8E3D8', deck: '#C8C2B6', bumper: '#9DA5B0', metal: '#B8C4D0', brass: '#D4A24C', rocker: '#E0483E', led: '#00E5FF', usb: '#2F6FD6', cord: '#505660' },
    hazard_workshop: { body: '#E0A025', deck: '#262A30', bumper: '#23272D', metal: '#B4BEC8', brass: '#D4A24C', rocker: '#C93B4B', led: '#FF9E2C', usb: '#3B8C5A', cord: '#1F2329' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_slate;
  const ledHex = resolveHex(accentColor, pal.led);
  const rockerHex = resolveHex(accentColor, pal.rocker);

  const outletPitch = 0.056 * S;
  const outletsSpan = outletCount * outletPitch;
  const ctrlZoneW = 0.132 * S;
  const usbZoneW = hasUsbHub ? 0.096 * S : 0.026 * S;
  const bodyW = ctrlZoneW + outletsSpan + usbZoneW;
  const bodyH = 0.054 * S;
  const bodyD = 0.132 * S;
  const footH = 0.010 * S;
  const topY = footH + bodyH;
  const leftX = -bodyW * 0.5;
  const rightX = bodyW * 0.5;
  const switchX = leftX + 0.058 * S;
  const outletsStartX = leftX + ctrlZoneW + outletPitch * 0.5;
  const usbCenterX = rightX - usbZoneW * 0.5 - 0.004 * S;
  const rCord = 0.0085 * S;
  const rLed = 0.0065 * S;
  const rFoot = 0.014 * S;
  const rPin = 0.0032 * S;

  const L = strictLayout({
    S, outletCount, hasUsbHub, outletPitch, outletsSpan, ctrlZoneW, usbZoneW,
    bodyW, bodyH, bodyD, footH, topY, leftX, rightX,
    switchX, outletsStartX, usbCenterX, rCord, rLed, rFoot, rPin
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_strip_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matDeck = makeMat('mat_strip_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matBumper = makeMat('mat_strip_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_strip_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_strip_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCord = makeMat('mat_strip_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matUsbAccent = makeMat('mat_strip_usb', 'cloth_accent', {
    color: pal.usb, roughness: 0.36, metalness: 0.06
  });
  const matRocker = makeMat('mat_strip_rocker', 'emissive_core', {
    color: pal.rocker, roughness: 0.26, metalness: 0.05,
    emissive: rockerHex, emissiveIntensity: nightMode ? 1.05 : 0.22,
    dayEmissive: pal.rocker, dayEmissiveIntensity: 0.22,
    nightEmissive: rockerHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_strip_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGuard = makeMat('mat_strip_guard', 'glass_clear', {
    color: '#D6ECFA', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_slate;
    const lHex = rHex(applied.accentColor, p.led);
    const rckHex = rHex(applied.accentColor, p.rocker);
    if (matByName.mat_strip_body) matByName.mat_strip_body.color.set(p.body);
    if (matByName.mat_strip_deck) matByName.mat_strip_deck.color.set(p.deck);
    if (matByName.mat_strip_bumper) matByName.mat_strip_bumper.color.set(p.bumper);
    if (matByName.mat_strip_metal) matByName.mat_strip_metal.color.set(p.metal);
    if (matByName.mat_strip_cord) matByName.mat_strip_cord.color.set(p.cord);
    if (matByName.mat_strip_usb) matByName.mat_strip_usb.color.set(p.usb);
    if (matByName.mat_strip_rocker) {
      matByName.mat_strip_rocker.color.set(p.rocker);
      setDayEmissive(matByName.mat_strip_rocker, p.rocker, 0.22);
      setNightEmissive(matByName.mat_strip_rocker, rckHex, 1.05);
    }
    if (matByName.mat_strip_led) {
      matByName.mat_strip_led.color.set(lHex);
      setDayEmissive(matByName.mat_strip_led, lHex, 0.35);
      setNightEmissive(matByName.mat_strip_led, lHex, 1.45);
    }
  });

  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.014 * S, 2, smoothVal));
  const chassisMesh = markNamedPart(makeMesh('strip_chassis_base', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const bumperGeo = makeRoundedBox(0.024 * S, L.bodyH + 0.006 * S, L.bodyD + 0.008 * S, 0.008 * S, 2, 2.35);
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const bumper = markNamedPart(makeMesh(`strip_bumper_${tag}`, bumperGeo, matBumper));
    bumper.position.set(sgn * (L.bodyW * 0.5 - 0.004 * S), L.footH + L.bodyH * 0.5, 0);
    animGroup.add(bumper);

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.5));
    const ear = makeMesh(`strip_mount_ear_${tag}`, earGeo, matBumper);
    ear.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), L.footH + 0.006 * S, 0);
    animGroup.add(ear);
    earGeo.dispose();
  }
  bumperGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.08, L.footH * 0.65], [L.rFoot * 0.92, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`strip_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCord);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), 0, sz * (L.bodyD * 0.5 - 0.024 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const wellW = L.outletsSpan + 0.016 * S;
  const wellCenterX = L.outletsStartX + (L.outletCount - 1) * L.outletPitch * 0.5;
  const wellGeo = makeRecessedPanel(wellW, 0.014 * S, L.bodyD * 0.72, 0.009 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const wellMesh = markNamedPart(makeMesh('strip_outlet_well', wellGeo, matDeck));
  wellMesh.position.set(wellCenterX, L.topY - 0.001 * S, 0);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.010 * S, 0.064 * S, 0.004 * S, 1, 2.5));
  const slotTallGeo = makeRoundedBox(0.0045 * S, 0.004 * S, 0.016 * S, 0.001 * S, 1, 2.8);
  const slotShortGeo = makeRoundedBox(0.0045 * S, 0.004 * S, 0.013 * S, 0.001 * S, 1, 2.8);
  const groundHoleGeo = makeLatheProfile([[0, 0], [0.0052 * S, 0], [0.0052 * S, 0.004 * S], [0, 0.004 * S]], 8);
  const brassContactGeo = makeRoundedBox(0.0022 * S, 0.003 * S, 0.010 * S, 0.0005 * S, 1, 2.8);

  for (let i = 0; i < L.outletCount; i++) {
    const ox = L.outletsStartX + i * L.outletPitch;
    const faceY = L.topY + 0.003 * S;
    const outletFace = makeMesh(`strip_outlet_${i + 1}`, faceGeo, matBody);
    outletFace.position.set(ox, faceY, 0);
    animGroup.add(outletFace);

    const slotL = makeMesh(`strip_slot_n_${i + 1}`, slotTallGeo, matCord, false);
    slotL.position.set(ox - 0.009 * S, faceY + 0.0042 * S, -0.008 * S);
    const slotR = makeMesh(`strip_slot_h_${i + 1}`, slotShortGeo, matCord, false);
    slotR.position.set(ox + 0.009 * S, faceY + 0.0042 * S, -0.008 * S);
    const groundHole = makeMesh(`strip_slot_g_${i + 1}`, groundHoleGeo, matCord, false);
    groundHole.position.set(ox, faceY + 0.0022 * S, 0.014 * S);
    const brassBit = makeMesh(`strip_contact_${i + 1}`, brassContactGeo, matBrass, false);
    brassBit.position.set(ox + 0.009 * S, faceY + 0.0048 * S, -0.008 * S);
    animGroup.add(slotL, slotR, groundHole, brassBit);

    if (i < 3) {
      addSocket(`slot_${i + 1}`, animGroup, [ox, faceY + 0.006 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
      });
    }
  }
  faceGeo.dispose(); slotTallGeo.dispose(); slotShortGeo.dispose(); groundHoleGeo.dispose(); brassContactGeo.dispose();

  const switchBezelGeo = makeRecessedPanel(0.044 * S, 0.012 * S, 0.056 * S, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const switchBezel = markNamedPart(makeMesh('strip_switch_bezel', switchBezelGeo, matDeck));
  switchBezel.position.set(L.switchX, L.topY + 0.002 * S, 0);
  animGroup.add(switchBezel);
  switchBezelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.switchX, L.topY + 0.004 * S, 0], {
    role: 'switch_rocker',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 18] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount > 0.25 ? -1 : 1) * 0.22, 0, 0] });
  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.038 * S, 0.004 * S, 2, 2.4));
  const rockerMesh = markNamedPart(makeMesh('strip_rocker_switch', rockerGeo, matRocker));
  rockerMesh.position.set(0, 0.005 * S, 0);
  const rockerRidgeGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.005 * S, 0.001 * S, 1, 2.6);
  const rockerRidge = makeMesh('strip_rocker_ridge', rockerRidgeGeo, matMetal, false);
  rockerRidge.position.set(0, 0.012 * S, 0.011 * S);
  leverOffset.add(rockerMesh, rockerRidge);
  rockerGeo.dispose(); rockerRidgeGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.switchX, L.topY + 0.007 * S, -0.028 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
  const guardGeo = makeVaultedChestBox(0.044 * S, 0.040 * S, 0.016 * S, 0.056 * S, 0.052 * S, 0.007 * S, {
    hollow: true, wallThickness: 0.004 * S
  });
  const guardMesh = markNamedPart(makeMesh('strip_switch_guard', guardGeo, matGuard, false));
  guardMesh.position.set(0, 0.008 * S, 0.028 * S);
  const guardTabGeo = makeRoundedBox(0.018 * S, 0.004 * S, 0.010 * S, 0.0015 * S, 1, 2.6);
  const guardTab = makeMesh('strip_guard_tab', guardTabGeo, matMetal, false);
  guardTab.position.set(0, 0.002 * S, 0.058 * S);
  lidOffset.add(guardMesh, guardTab);
  guardGeo.dispose(); guardTabGeo.dispose();

  const hingePinGeo = makeRoundedBox(0.036 * S, 0.007 * S, 0.007 * S, 0.002 * S, 1, 2.6);
  const hingePin = makeMesh('strip_guard_hinge_pin', hingePinGeo, matMetal);
  hingePin.position.set(L.switchX, L.topY + 0.007 * S, -0.028 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const breakerCollarGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.008 * S, 0.009 * S], [0, 0.009 * S]
  ], 10);
  const breakerCollar = makeMesh('strip_breaker_collar', breakerCollarGeo, matMetal);
  breakerCollar.position.set(L.leftX + 0.024 * S, L.topY - 0.002 * S, 0.024 * S);
  const breakerBtnGeo = makeLatheProfile([
    [0, 0], [0.0065 * S, 0], [0.0065 * S, 0.008 * S], [0.005 * S, 0.010 * S], [0, 0.010 * S]
  ], 10);
  const breakerBtn = makeMesh('strip_breaker_btn', breakerBtnGeo, matCord);
  breakerBtn.position.set(L.leftX + 0.024 * S, L.topY + 0.002 * S, 0.024 * S);
  animGroup.add(breakerCollar, breakerBtn);
  breakerCollarGeo.dispose(); breakerBtnGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.35, 0.005 * S], [0, 0.005 * S]
  ], 10);
  const ledLensGeo = new THREE.SphereGeometry(L.rLed, 10, 6);
  for (const [idx, lz] of [[1, -0.018 * S], [2, 0.018 * S]]) {
    const lx = L.switchX + 0.042 * S;
    const bezel = makeMesh(`strip_led_bezel_${idx}`, ledBezelGeo, matMetal);
    bezel.position.set(lx, L.topY - 0.001 * S, lz);
    const lens = makeMesh(`strip_led_indicator_${idx}`, ledLensGeo, matLed, false);
    lens.position.set(lx, L.topY + 0.0035 * S, lz);
    lens.scale.set(1, 0.65, 1);
    animGroup.add(bezel, lens);
  }
  ledBezelGeo.dispose(); ledLensGeo.dispose();

  if (L.hasUsbHub) {
    const usbPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.012 * S, L.bodyD * 0.72, 0.006 * S, 2, 2.5));
    const usbPlate = markNamedPart(makeMesh('strip_usb_hub_plate', usbPlateGeo, matDeck));
    usbPlate.position.set(L.usbCenterX, L.topY + 0.002 * S, 0);
    animGroup.add(usbPlate);
    usbPlateGeo.dispose();

    const usbAShroudGeo = makeRoundedBox(0.011 * S, 0.006 * S, 0.022 * S, 0.0015 * S, 1, 2.8);
    const usbATongueGeo = makeRoundedBox(0.004 * S, 0.004 * S, 0.017 * S, 0.0008 * S, 1, 2.8);
    for (const [ui, uz] of [[1, -0.022 * S], [2, 0.022 * S]]) {
      const shroud = makeMesh(`strip_usb_a_shroud_${ui}`, usbAShroudGeo, matMetal);
      shroud.position.set(L.usbCenterX - 0.014 * S, L.topY + 0.007 * S, uz);
      const tongue = makeMesh(`strip_usb_a_tongue_${ui}`, usbATongueGeo, matUsbAccent, false);
      tongue.position.set(L.usbCenterX - 0.016 * S, L.topY + 0.0085 * S, uz);
      animGroup.add(shroud, tongue);
    }
    usbAShroudGeo.dispose(); usbATongueGeo.dispose();

    const usbCShroudGeo = makeRoundedBox(0.008 * S, 0.006 * S, 0.015 * S, 0.0025 * S, 1, 2.6);
    for (const [ci, cz] of [[1, -0.018 * S], [2, 0.018 * S]]) {
      const shroudC = makeMesh(`strip_usb_c_port_${ci}`, usbCShroudGeo, matMetal);
      shroudC.position.set(L.usbCenterX + 0.014 * S, L.topY + 0.007 * S, cz);
      animGroup.add(shroudC);
    }
    usbCShroudGeo.dispose();

    const usbLed = makeMesh('strip_usb_pd_led', new THREE.SphereGeometry(L.rLed * 0.78, 8, 6), matLed, false);
    usbLed.position.set(L.usbCenterX + 0.014 * S, L.topY + 0.008 * S, 0);
    usbLed.scale.set(1, 0.6, 1);
    animGroup.add(usbLed);

    const clipGeo = makeRoundedBox(0.024 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const rearClip = makeMesh('strip_usb_cable_clip', clipGeo, matBumper);
    rearClip.position.set(L.usbCenterX, L.footH + L.bodyH * 0.52, -L.bodyD * 0.5 - 0.005 * S);
    animGroup.add(rearClip);
    clipGeo.dispose();
  }

  const ventGeo = makeRoundedBox(0.052 * S, 0.006 * S, 0.008 * S, 0.0015 * S, 1, 2.6);
  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`strip_rear_vent_${vi + 1}`, ventGeo, matDeck);
    vent.position.set(
      -L.bodyW * 0.24 + (vi % 2) * 0.068 * S,
      L.footH + L.bodyH * (vi < 2 ? 0.64 : 0.36),
      -L.bodyD * 0.5 - 0.001 * S
    );
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.004 * S], [0, 0.004 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`strip_corner_bolt_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal, false);
      bolt.position.set(sx * (L.bodyW * 0.5 - 0.022 * S), L.topY - 0.001 * S, sz * (L.bodyD * 0.5 - 0.016 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const bootGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.012 * S], [0.013 * S, 0.026 * S],
    [0.011 * S, 0.040 * S], [L.rCord * 1.15, 0.050 * S], [0, 0.050 * S]
  ], 10);
  const bootMesh = markNamedPart(makeMesh('strip_strain_boot', bootGeo, matCord));
  bootMesh.rotation.z = Math.PI * 0.5;
  bootMesh.position.set(L.leftX - 0.006 * S, L.footH + L.bodyH * 0.44, 0);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const cordPts = [
    [L.leftX - 0.048 * S, L.footH + L.bodyH * 0.44, 0],
    [L.leftX - 0.095 * S, L.rCord + 0.014 * S, 0.020 * S],
    [L.leftX - 0.125 * S, L.rCord + 0.002 * S, 0.095 * S],
    [L.leftX - 0.065 * S, L.rCord + 0.002 * S, 0.175 * S],
    [L.leftX + 0.025 * S, L.rCord + 0.002 * S, 0.195 * S],
    [L.leftX + 0.088 * S, 0.016 * S, 0.178 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 24, 10, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('strip_power_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugX = L.leftX + 0.106 * S;
  const plugZ = 0.172 * S;
  const plugH = 0.032 * S;
  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, plugH, 0.036 * S, 0.007 * S, 2, 2.4));
  const plugMesh = markNamedPart(makeMesh('strip_wall_plug', plugGeo, matCord));
  plugMesh.position.set(plugX, plugH * 0.5, plugZ);
  plugMesh.rotation.y = 0.28;
  animGroup.add(plugMesh);
  plugGeo.dispose();

  const prongBladeGeo = makeRoundedBox(0.020 * S, 0.008 * S, 0.0024 * S, 0.0005 * S, 1, 2.8);
  const groundPinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin, 0.020 * S], [0, 0.022 * S]], 8);
  const cosP = Math.cos(0.28);
  const sinP = Math.sin(0.28);
  for (const [pi, oz] of [[1, -0.0075 * S], [2, 0.0075 * S]]) {
    const prong = makeMesh(`strip_plug_prong_${pi}`, prongBladeGeo, matBrass);
    prong.rotation.y = 0.28;
    prong.position.set(
      plugX + 0.026 * S * cosP - oz * sinP,
      plugH * 0.62,
      plugZ - 0.026 * S * sinP + oz * cosP
    );
    animGroup.add(prong);
  }
  const gPin = makeMesh('strip_plug_ground_pin', groundPinGeo, matBrass);
  gPin.rotation.set(0, 0.28, -Math.PI * 0.5);
  gPin.position.set(plugX + 0.018 * S * cosP, plugH * 0.30, plugZ - 0.018 * S * sinP);
  animGroup.add(gPin);
  prongBladeGeo.dispose(); groundPinGeo.dispose();

  const matFrontBadge = makeCanvasDecal('mat_strip_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SURGE GUARD 2400J · 15A', w * 0.5, h * 0.52, w - 24);
  }, { width: 512, height: 96, roughness: 0.32, metalness: 0.15 });
  mountSurfaceDecal('strip_front_badge', chassisMesh, matFrontBadge, [0.18 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_strip_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8A96A8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL PS-2400  125V~ 60Hz', 18, h * 0.34, w - 36);
    ctx2d.fillStyle = '#8FA4B8';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('RESET BREAKER · PROTECTED', 18, h * 0.68, w - 36);
  }, { width: 512, height: 112, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('strip_rear_spec_plate', chassisMesh, matRearPlate, [0.15 * S, 0.026 * S], {
    face: '-z',
    offsetUV: [0.06 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  addSocket('top_stack', animGroup, [0, L.topY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_strip_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plugMesh, {
    name: 'col_strip_plug',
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