// Asset: surge_protector_strip | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized 4/6/8-outlet surge protector with illuminated rocker switch, flip safety guard, USB hub, and coiled cord.
// Rig: hinge_mechanism (lever_pivot + lid_pivot) | Alignment: bottom-only | PBR: unlit_safe / ibl_hdr

export const meta = {
  id: 'surge_protector_strip',
  name: 'Surge Protector Strip',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'interactive_switch', 'power_hub', 'customizable_colorway'],
  sceneTags: ['electronics', 'surge_protector', 'power_strip', 'office', 'tech', 'prop', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary AC outlet bay near control switch for plug-in adapters or small props',
    slot_2: 'Center AC outlet bay for power bricks or desk accessories',
    slot_3: 'Far AC outlet bay for secondary plugs or chargers',
    top_stack: 'Top center of surge protector deck for small desk items or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_ivory',
      options: ['studio_ivory', 'obsidian_pro', 'industrial_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    outletCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasUsbHubAndCable: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    switchOn: {
      type: 'number',
      group: 'state',
      default: 1.0,
      min: 0.0,
      max: 1.0,
      step: 0.5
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
      label: '6-Outlet Studio Strip',
      values: { colorway: 'studio_ivory', accentColor: '', outletCount: 6, hasUsbHubAndCable: true, switchOn: 1.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 4-Outlet Strip',
      values: { colorway: 'obsidian_pro', accentColor: '', outletCount: 4, hasUsbHubAndCable: false, switchOn: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy 8-Outlet Workshop',
      values: { colorway: 'industrial_yellow', accentColor: '', outletCount: 8, hasUsbHubAndCable: true, switchOn: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Desk Surge Bar',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', outletCount: 6, hasUsbHubAndCable: true, switchOn: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: '8-Outlet Wall Bar',
      values: { colorway: 'studio_ivory', accentColor: '#FF9E2C', outletCount: 8, hasUsbHubAndCable: false, switchOn: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'desktop_usb_charging_dock',
    'braided_power_adapter_brick',
    'retro_desk_cable_organizer',
    'smart_wall_outlet_meter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_ivory', 'obsidian_pro', 'industrial_yellow'], 'studio_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawOutlets = clampInt(options.outletCount, 4, 8, 6);
  const outletCount = rawOutlets <= 5 ? 4 : rawOutlets >= 7 ? 8 : 6;
  const hasUsbHubAndCable = options.hasUsbHubAndCable !== undefined ? Boolean(options.hasUsbHubAndCable) : true;
  const switchOn = clamp(options.switchOn, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, outletCount, hasUsbHubAndCable, switchOn, nightMode, scale: scaleVal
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
    studio_ivory:      { body: '#E8E3D9', trim: '#323842', metal: '#BCC6D1', brass: '#D4A24C', sw: '#E0483E', led: '#3FB950', slotDark: '#1C2026' },
    obsidian_pro:      { body: '#2B303A', trim: '#1C2028', metal: '#A6B2C0', brass: '#D4A24C', sw: '#FF4B5C', led: '#00E5FF', slotDark: '#12151B' },
    industrial_yellow: { body: '#E5A924', trim: '#282C33', metal: '#B4BFC9', brass: '#D9A74A', sw: '#D93829', led: '#FF9E2C', slotDark: '#181B20' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_ivory;
  const swHex = resolveHex(accentColor, pal.sw);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.006 * S;
  const lowerH = 0.020 * S;
  const upperH = 0.018 * S;
  const chassisH = lowerH + upperH;
  const topY = footH + chassisH;
  const chassisD = 0.118 * S;
  const outletPitch = 0.056 * S;
  const switchBayW = 0.092 * S;
  const usbBayW = hasUsbHubAndCable ? 0.068 * S : 0.024 * S;
  const chassisW = switchBayW + outletCount * outletPitch + usbBayW + 0.026 * S;
  const switchCenterX = -chassisW * 0.5 + 0.048 * S;
  const switchCenterZ = 0.004 * S;
  const outletsStartX = -chassisW * 0.5 + switchBayW + 0.014 * S + outletPitch * 0.5;
  const usbCenterX = chassisW * 0.5 - 0.046 * S;
  const rCord = 0.0072 * S;
  const rLed = 0.0046 * S;
  const rBtn = 0.0085 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, footH, lowerH, upperH, chassisH, topY, chassisD, chassisW,
    outletCount, outletPitch, switchBayW, usbBayW,
    switchCenterX, switchCenterZ, outletsStartX, usbCenterX,
    rCord, rLed, rBtn, smoothness, hasUsbHubAndCable
  });

  const swDayInt = 0.16 + switchOn * 0.34;
  const swNightInt = 0.35 + switchOn * 1.15;
  const ledDayInt = 0.14 + switchOn * 0.32;
  const ledNightInt = 0.25 + switchOn * 1.35;

  const matBody = makeMat('mat_strip_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_strip_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matSlotDark = makeMat('mat_strip_slot_dark', 'secondary_trim', {
    color: pal.slotDark, roughness: 0.88, metalness: 0.02
  });
  const matMetal = makeMat('mat_strip_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_strip_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSwitch = makeMat('mat_strip_switch', 'emissive_core', {
    color: swHex, roughness: 0.18, metalness: 0.08,
    emissive: swHex, emissiveIntensity: nightMode ? swNightInt : swDayInt,
    dayEmissive: swHex, dayEmissiveIntensity: swDayInt,
    nightEmissive: swHex, nightEmissiveIntensity: swNightInt,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_strip_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.06,
    emissive: ledHex, emissiveIntensity: nightMode ? ledNightInt : ledDayInt,
    dayEmissive: ledHex, dayEmissiveIntensity: ledDayInt,
    nightEmissive: ledHex, nightEmissiveIntensity: ledNightInt,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_strip_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_ivory;
    const sHex = rHex(applied.accentColor, p.sw);
    const lHex = rHex(applied.accentColor, p.led);
    const swVal = clamp(applied.switchOn, 0.0, 1.0, 1.0);
    if (matByName.mat_strip_body) matByName.mat_strip_body.color.set(p.body);
    if (matByName.mat_strip_trim) matByName.mat_strip_trim.color.set(p.trim);
    if (matByName.mat_strip_slot_dark) matByName.mat_strip_slot_dark.color.set(p.slotDark);
    if (matByName.mat_strip_metal) matByName.mat_strip_metal.color.set(p.metal);
    if (matByName.mat_strip_brass) matByName.mat_strip_brass.color.set(p.brass);
    if (matByName.mat_strip_switch) {
      matByName.mat_strip_switch.color.set(sHex);
      setDayEmissive(matByName.mat_strip_switch, sHex, 0.16 + swVal * 0.34);
      setNightEmissive(matByName.mat_strip_switch, sHex, 0.35 + swVal * 1.15);
    }
    if (matByName.mat_strip_led) {
      matByName.mat_strip_led.color.set(lHex);
      setDayEmissive(matByName.mat_strip_led, lHex, 0.14 + swVal * 0.32);
      setNightEmissive(matByName.mat_strip_led, lHex, 0.25 + swVal * 1.35);
    }
  });

  // ---- Primary Housing & Non-Slip Feet ----
  const lowerGeo = makeRoundedBox(L.chassisW, L.lowerH, L.chassisD, 0.008 * S, 2, L.smoothness);
  const lowerChassis = markNamedPart(makeMesh('strip_lower_chassis', lowerGeo, matTrim));
  lowerChassis.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerChassis);
  lowerGeo.dispose();

  const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.008 * S, L.upperH + 0.004 * S, L.chassisD - 0.008 * S, 0.009 * S, 2, L.smoothness));
  const upperDeck = markNamedPart(makeMesh('strip_upper_deck', upperGeo, matBody));
  upperDeck.position.set(0, L.footH + L.lowerH + L.upperH * 0.5 - 0.002 * S, 0);
  animGroup.add(upperDeck);
  upperGeo.dispose();

  const frontAccentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.78, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.5));
  const frontAccent = makeMesh('strip_front_trim_bar', frontAccentGeo, matMetal);
  frontAccent.position.set(0, L.footH + L.lowerH, L.chassisD * 0.5 - 0.001 * S);
  animGroup.add(frontAccent);
  frontAccentGeo.dispose();

  const footGeo = makeRoundedBox(0.032 * S, L.footH + 0.003 * S, 0.022 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`strip_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSlotDark);
      foot.position.set(sx * (L.chassisW * 0.5 - 0.028 * S), (L.footH + 0.003 * S) * 0.5, sz * (L.chassisD * 0.5 - 0.020 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // ---- Wall-Mount Keyhole Ears (-X / +X ends) ----
  const earPts = [
    [-0.016 * S, -0.022 * S],
    [0.014 * S, -0.016 * S],
    [0.018 * S, 0],
    [0.014 * S, 0.016 * S],
    [-0.016 * S, 0.022 * S]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const earScrewGeo = makeLatheProfile([[0, 0], [0.005 * S, 0], [0.005 * S, 0.0025 * S], [0.0035 * S, 0.004 * S], [0, 0.004 * S]], 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'r' : 'l';
    const ear = makeMesh(`strip_mount_ear_${tag}`, earGeo, matTrim);
    ear.position.set(sx * (L.chassisW * 0.5 + 0.006 * S), L.footH + 0.004 * S, 0);
    if (sx < 0) ear.rotation.y = Math.PI;
    animGroup.add(ear);

    const screw = makeMesh(`strip_ear_screw_${tag}`, earScrewGeo, matMetal);
    screw.position.set(sx * (L.chassisW * 0.5 + 0.012 * S), L.footH + 0.007 * S, 0);
    animGroup.add(screw);
  }
  earGeo.dispose();
  earScrewGeo.dispose();

  // ---- Recessed AC Outlet Array ----
  const wellGeo = makeRecessedPanel(0.044 * S, 0.008 * S, 0.068 * S, 0.005 * S, 0.0045 * S, 0.002 * S, { upAxis: '+y' });
  const facePadGeo = makeRoundedBox(0.032 * S, 0.005 * S, 0.056 * S, 0.004 * S, 1, 2.3);
  const slotNeutralGeo = makeRoundedBox(0.0032 * S, 0.003 * S, 0.014 * S, 0.0008 * S, 1, 2.4);
  const slotHotGeo = makeRoundedBox(0.0032 * S, 0.003 * S, 0.011 * S, 0.0008 * S, 1, 2.4);
  const slotGroundGeo = makeLatheProfile([[0, 0], [0.0038 * S, 0], [0.0038 * S, 0.003 * S], [0, 0.003 * S]], 8);
  const dividerGeo = makeRoundedBox(0.0035 * S, 0.004 * S, 0.058 * S, 0.001 * S, 1, 2.4);

  for (let i = 0; i < L.outletCount; i++) {
    const ox = L.outletsStartX + i * L.outletPitch;
    const well = makeMesh(`outlet_well_${i + 1}`, wellGeo, matTrim);
    well.position.set(ox, L.topY + 0.001 * S, 0.002 * S);
    animGroup.add(well);

    const pad = makeMesh(`outlet_face_${i + 1}`, facePadGeo, matBody);
    pad.position.set(ox, L.topY + 0.0018 * S, 0.002 * S);
    animGroup.add(pad);

    const slotN = makeMesh(`outlet_slot_n_${i + 1}`, slotNeutralGeo, matSlotDark, false);
    slotN.position.set(ox - 0.007 * S, L.topY + 0.0038 * S, -0.007 * S);
    const slotH = makeMesh(`outlet_slot_h_${i + 1}`, slotHotGeo, matSlotDark, false);
    slotH.position.set(ox + 0.007 * S, L.topY + 0.0038 * S, -0.007 * S);
    const slotG = makeMesh(`outlet_slot_g_${i + 1}`, slotGroundGeo, matSlotDark, false);
    slotG.position.set(ox, L.topY + 0.0028 * S, 0.012 * S);
    animGroup.add(slotN, slotH, slotG);

    if (i < L.outletCount - 1) {
      const div = makeMesh(`outlet_divider_${i + 1}`, dividerGeo, matMetal, false);
      div.position.set(ox + L.outletPitch * 0.5, L.topY + 0.0012 * S, 0.002 * S);
      animGroup.add(div);
    }
  }
  wellGeo.dispose();
  facePadGeo.dispose();
  slotNeutralGeo.dispose();
  slotHotGeo.dispose();
  slotGroundGeo.dispose();
  dividerGeo.dispose();

  // ---- Control Bay: Illuminated Rocker Switch (lever_pivot) + Flip Safety Guard (lid_pivot) ----
  const swWellGeo = makeRecessedPanel(0.036 * S, 0.010 * S, 0.048 * S, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' });
  const swWell = markNamedPart(makeMesh('switch_bay_well', swWellGeo, matTrim));
  swWell.position.set(L.switchCenterX, L.topY + 0.002 * S, L.switchCenterZ);
  animGroup.add(swWell);
  swWellGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.switchCenterX, L.topY + 0.004 * S, L.switchCenterZ], {
    role: 'rocker_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 18] },
    defaultOpenRatio: switchOn
  }));
  const switchOffset = makeOffsetGroup(leverPivot, 'switch_rocker_offset', {
    rot: [(0.5 - switchOn) * 0.42, 0, 0]
  });

  const rockerPts = [
    [-0.015 * S, -0.002 * S],
    [0.015 * S, -0.002 * S],
    [0.013 * S, 0.011 * S],
    [0.004 * S, 0.0085 * S],
    [-0.004 * S, 0.0085 * S],
    [-0.013 * S, 0.011 * S]
  ];
  const rockerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rockerPts, 0.022 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.0025 * S, bevelSegments: 1 }));
  const rockerMesh = markNamedPart(makeMesh('rocker_switch_paddle', rockerGeo, matSwitch));
  rockerMesh.position.set(0, 0, 0);
  switchOffset.add(rockerMesh);
  rockerGeo.dispose();

  // Hinged transparent safety guard cover (lid_pivot at upper-rear rim of switch well, Z <= baseCenter.z)
  const guardHingeZ = L.switchCenterZ - 0.026 * S;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.switchCenterX, L.topY + 0.007 * S, guardHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: switchOn
  }));
  const guardOffset = makeOffsetGroup(lidPivot, 'switch_guard_offset', {
    rot: [-switchOn * 1.15, 0, 0]
  });

  const guardFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.040 * S, 0.014 * S, 0.052 * S, 0.005 * S, 0.010 * S, 0.002 * S, { upAxis: '-y' }));
  const guardFrame = markNamedPart(makeMesh('switch_safety_guard_frame', guardFrameGeo, matMetal));
  guardFrame.position.set(0, 0.007 * S, 0.026 * S);
  guardOffset.add(guardFrame);
  guardFrameGeo.dispose();

  const guardLensGeo = makeRoundedBox(0.032 * S, 0.003 * S, 0.044 * S, 0.0015 * S, 1, 2.4);
  const guardLens = makeMesh('switch_safety_guard_lens', guardLensGeo, matGlass, false);
  guardLens.position.set(0, 0.0135 * S, 0.026 * S);
  guardOffset.add(guardLens);
  guardLensGeo.dispose();

  makeStrutBetween('switch_guard_hinge_pin', [L.switchCenterX - 0.019 * S, L.topY + 0.007 * S, guardHingeZ], [L.switchCenterX + 0.019 * S, L.topY + 0.007 * S, guardHingeZ], 0.0028 * S, matMetal, { parent: animGroup, embed: 0.003 * S });

  // ---- Status LEDs & Thermal Breaker Reset Button ----
  const ledBezelGeo = makeLatheProfile([[0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.35, 0.0035 * S], [0, 0.0035 * S]], 10);
  const ledDomeGeo = makeLatheProfile([[0, 0], [L.rLed, 0], [L.rLed * 0.92, 0.003 * S], [L.rLed * 0.55, 0.0055 * S], [0, 0.0062 * S]], 10);
  for (const [idx, lz] of [[1, -0.022 * S], [2, 0.022 * S]]) {
    const lx = L.switchCenterX + 0.032 * S;
    const bez = makeMesh(`status_led_bezel_${idx}`, ledBezelGeo, matMetal);
    bez.position.set(lx, L.topY - 0.0005 * S, lz);
    const dome = makeMesh(`status_led_${idx}`, ledDomeGeo, matLed, false);
    dome.position.set(lx, L.topY + 0.001 * S, lz);
    animGroup.add(bez, dome);
  }
  ledBezelGeo.dispose();
  ledDomeGeo.dispose();

  const btnCollarGeo = makeLatheProfile([[0, 0], [L.rBtn * 1.32, 0], [L.rBtn * 1.24, 0.005 * S], [0, 0.005 * S]], 10);
  const btnCapGeo = makeLatheProfile([[0, 0], [L.rBtn, 0], [L.rBtn * 0.92, 0.008 * S], [0, 0.0085 * S]], 10);
  const btnCollar = makeMesh('breaker_reset_collar', btnCollarGeo, matMetal);
  btnCollar.rotation.z = Math.PI * 0.5;
  btnCollar.position.set(-L.chassisW * 0.5 + 0.002 * S, L.footH + L.chassisH * 0.56, 0.026 * S);
  const btnCap = markNamedPart(makeMesh('breaker_reset_button', btnCapGeo, matSwitch));
  btnCap.rotation.z = Math.PI * 0.5;
  btnCap.position.set(-L.chassisW * 0.5 - 0.001 * S, L.footH + L.chassisH * 0.56, 0.026 * S);
  animGroup.add(btnCollar, btnCap);
  btnCollarGeo.dispose();
  btnCapGeo.dispose();

  // ---- Optional USB Charging Hub & Heavy-Duty Power Cord + 3-Prong Plug ----
  let plugBody = null;
  if (L.hasUsbHubAndCable) {
    const usbWellGeo = makeRecessedPanel(0.046 * S, 0.008 * S, 0.072 * S, 0.005 * S, 0.004 * S, 0.002 * S, { upAxis: '+y' });
    const usbWell = markNamedPart(makeMesh('usb_hub_panel', usbWellGeo, matMetal));
    usbWell.position.set(L.usbCenterX, L.topY + 0.0015 * S, 0.002 * S);
    animGroup.add(usbWell);
    usbWellGeo.dispose();

    const usbAGeo = makeRoundedBox(0.007 * S, 0.004 * S, 0.017 * S, 0.001 * S, 1, 2.4);
    const usbTongueGeo = makeRoundedBox(0.0025 * S, 0.003 * S, 0.013 * S, 0.0005 * S, 1, 2.4);
    for (const [uIdx, uz] of [[1, -0.018 * S], [2, 0.002 * S]]) {
      const port = makeMesh(`usb_a_port_${uIdx}`, usbAGeo, matSlotDark, false);
      port.position.set(L.usbCenterX, L.topY + 0.0035 * S, uz);
      const tongue = makeMesh(`usb_a_tongue_${uIdx}`, usbTongueGeo, matLed, false);
      tongue.position.set(L.usbCenterX + 0.0016 * S, L.topY + 0.0042 * S, uz);
      animGroup.add(port, tongue);
    }
    usbAGeo.dispose();
    usbTongueGeo.dispose();

    const usbCGeo = makeRoundedBox(0.005 * S, 0.004 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    const usbC = makeMesh('usb_c_port_1', usbCGeo, matSlotDark, false);
    usbC.position.set(L.usbCenterX, L.topY + 0.0035 * S, 0.022 * S);
    animGroup.add(usbC);
    usbCGeo.dispose();

    // Ribbed strain-relief boot on -X end
    const bootGeo = makeLatheProfile([
      [0, 0], [0.013 * S, 0], [0.012 * S, 0.008 * S], [0.010 * S, 0.014 * S],
      [0.011 * S, 0.018 * S], [0.009 * S, 0.025 * S], [0.008 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const boot = markNamedPart(makeMesh('cord_strain_relief', bootGeo, matTrim));
    boot.rotation.z = Math.PI * 0.5;
    boot.position.set(-L.chassisW * 0.5 + 0.003 * S, L.footH + L.lowerH * 0.62, -0.022 * S);
    animGroup.add(boot);
    bootGeo.dispose();

    // S-curved heavy-duty power cord wrapping cleanly behind the strip (-Z)
    const cordStartX = -L.chassisW * 0.5 - 0.024 * S;
    const cordY = L.rCord + 0.001 * S;
    const cordPts = [
      [cordStartX + 0.006 * S, L.footH + L.lowerH * 0.62, -0.022 * S],
      [cordStartX - 0.042 * S, cordY + 0.004 * S, -0.036 * S],
      [cordStartX - 0.056 * S, cordY, -0.105 * S],
      [-L.chassisW * 0.22, cordY, -L.chassisD * 0.5 - 0.072 * S],
      [L.chassisW * 0.12, cordY, -L.chassisD * 0.5 - 0.048 * S],
      [L.chassisW * 0.26, cordY + 0.005 * S, -L.chassisD * 0.5 - 0.088 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 28, 10);
    const cordMesh = markNamedPart(makeMesh('power_cord_cable', cordGeo, matTrim));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    // Sculpted 3-prong NEMA plug at cord end
    const plugX = L.chassisW * 0.26 + 0.020 * S;
    const plugZ = -L.chassisD * 0.5 - 0.094 * S;
    const plugH = 0.026 * S;
    const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, plugH, 0.032 * S, 0.007 * S, 2, 2.3));
    plugBody = markNamedPart(makeMesh('power_plug_body', plugGeo, matTrim));
    plugBody.position.set(plugX, plugH * 0.5, plugZ);
    plugBody.rotation.y = -0.22;
    animGroup.add(plugBody);
    plugGeo.dispose();

    const bladeGeo = makeRoundedBox(0.020 * S, 0.0022 * S, 0.0065 * S, 0.0005 * S, 1, 2.4);
    const gPinGeo = makeLatheProfile([[0, 0], [0.0024 * S, 0], [0.0024 * S, 0.022 * S], [0.0014 * S, 0.024 * S], [0, 0.024 * S]], 8);
    const cosP = Math.cos(-0.22);
    const sinP = Math.sin(-0.22);
    for (const [bIdx, bz] of [[1, -0.0065 * S], [2, 0.0065 * S]]) {
      const blade = makeMesh(`plug_prong_${bIdx}`, bladeGeo, matBrass);
      const lx = 0.028 * S;
      blade.position.set(plugX + lx * cosP + bz * sinP, plugH * 0.62, plugZ - lx * sinP + bz * cosP);
      blade.rotation.y = -0.22;
      animGroup.add(blade);
    }
    const gPin = makeMesh('plug_ground_pin', gPinGeo, matBrass);
    const gx = 0.020 * S;
    gPin.position.set(plugX + gx * cosP, plugH * 0.34, plugZ - gx * sinP);
    gPin.rotation.set(0, -0.22, -Math.PI * 0.5);
    animGroup.add(gPin);
    bladeGeo.dispose();
    gPinGeo.dispose();
  }

  // ---- Rear (-Z) Cooling Louvers & Specification Nameplate Decal ----
  const louverGeo = makeRoundedBox(0.018 * S, 0.003 * S, 0.005 * S, 0.001 * S, 1, 2.4);
  for (let vi = 0; vi < 5; vi++) {
    const vx = -L.chassisW * 0.30 + vi * 0.026 * S;
    const louver = makeMesh(`rear_vent_louver_${vi + 1}`, louverGeo, matSlotDark, false);
    louver.position.set(vx, L.footH + L.lowerH + 0.005 * S, -L.chassisD * 0.5 + 0.003 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_strip_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SURGE GUARD 2400J', w * 0.5, 44, w - 28);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('125V~ 15A 1875W MAX', w * 0.5, 78, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('PROTECTED · UL LISTED', w * 0.5, 106, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('rear_spec_plate', upperDeck, matSpecDecal, [0.115 * S, 0.015 * S], {
    face: '-z',
    offsetUV: [L.chassisW * 0.16, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matTopLegend = makeCanvasDecal('mat_strip_top_legend', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B7685';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SURGE', w * 0.5, 44, w - 24);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('GROUND', w * 0.5, 96, w - 24);
  }, { width: 128, height: 128, roughness: 0.34, metalness: 0.12 });
  mountSurfaceDecal('top_status_legend', upperDeck, matTopLegend, [0.024 * S, 0.030 * S], {
    face: '+y',
    offsetUV: [L.switchCenterX + 0.032 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Sockets & Analytical Colliders ----
  const midIdx = Math.floor((L.outletCount - 1) * 0.5);
  addSocket('slot_1', animGroup, [L.outletsStartX, L.topY + 0.004 * S, 0.002 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.outletsStartX + midIdx * L.outletPitch, L.topY + 0.004 * S, 0.002 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_3', animGroup, [L.outletsStartX + (L.outletCount - 1) * L.outletPitch, L.topY + 0.004 * S, 0.002 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([lowerChassis, upperDeck], {
    name: 'col_strip_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (plugBody) {
    addAutoCollider(plugBody, {
      name: 'col_power_plug',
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