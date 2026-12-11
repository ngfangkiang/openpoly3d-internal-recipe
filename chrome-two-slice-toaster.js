// Asset: chrome_two_slice_toaster | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'chrome_two_slice_toaster',
  name: 'Chrome Two-Slice Toaster',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'counter',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_counter', 'interactive_lever', 'rotary_dial', 'customizable_colorway'],
  sceneTags: ['retro', 'kitchen', 'appliance', 'chrome', 'toaster', 'diner', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front toast slot carriage mount for bread, bagels, or waffles',
    slot_2: 'Rear toast slot carriage mount for bread, bagels, or waffles',
    top_stack: 'Top deck or warming rack mount for buns, croissants, or small kitchen props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_chrome',
      options: ['classic_chrome', 'mint_retro', 'crimson_diner', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    toasterWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    hasToastSlices: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarmingRack: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    leverDown: {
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
      label: 'Classic Chrome Toaster',
      values: { colorway: 'classic_chrome', accentColor: '', toasterWidth: 0.34, hasToastSlices: true, hasWarmingRack: false, leverDown: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Obsidian Toaster',
      values: { colorway: 'matte_obsidian', accentColor: '', toasterWidth: 0.28, hasToastSlices: false, hasWarmingRack: false, leverDown: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Diner Toaster & Rack',
      values: { colorway: 'crimson_diner', accentColor: '', toasterWidth: 0.42, hasToastSlices: true, hasWarmingRack: true, leverDown: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Active Glowing Toast Cycle',
      values: { colorway: 'classic_chrome', accentColor: '#FF5E1A', toasterWidth: 0.36, hasToastSlices: true, hasWarmingRack: false, leverDown: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mint Retro Warming Rack',
      values: { colorway: 'mint_retro', accentColor: '#00E5FF', toasterWidth: 0.34, hasToastSlices: false, hasWarmingRack: true, leverDown: 0.0, nightMode: false }
    }
  },
  relatedAssets: [
    'retro_chrome_kettle',
    'diner_coffee_carafe',
    'vintage_stand_mixer',
    'ceramic_butter_dish'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_chrome', 'mint_retro', 'crimson_diner', 'matte_obsidian'], 'classic_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const toasterWidth = clamp(options.toasterWidth, 0.28, 0.42, 0.34);
  const hasToastSlices = options.hasToastSlices !== undefined ? Boolean(options.hasToastSlices) : true;
  const hasWarmingRack = options.hasWarmingRack !== undefined ? Boolean(options.hasWarmingRack) : false;
  const leverDown = clamp(options.leverDown, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, toasterWidth, hasToastSlices, hasWarmingRack, leverDown, nightMode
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
    classic_chrome: { body: '#D6DEE6', bodyRough: 0.16, bodyMetal: 0.58, bodyHdrMetal: 0.92, trim: '#C4CFD9', bakelite: '#262A30', led: '#FF4B2B', coil: '#FF5E1A', badgeBg: '#1D2228' },
    mint_retro:     { body: '#8FD1BE', bodyRough: 0.26, bodyMetal: 0.14, bodyHdrMetal: 0.22, trim: '#D6DEE6', bakelite: '#302A26', led: '#00E5FF', coil: '#FF6B24', badgeBg: '#233B34' },
    crimson_diner:  { body: '#C4343E', bodyRough: 0.24, bodyMetal: 0.18, bodyHdrMetal: 0.28, trim: '#DCE3EA', bakelite: '#23252A', led: '#FF9E2C', coil: '#FF5A18', badgeBg: '#3D1418' },
    matte_obsidian: { body: '#363C45', bodyRough: 0.42, bodyMetal: 0.32, bodyHdrMetal: 0.52, trim: '#B8C4D0', bakelite: '#1E2126', led: '#00E5FF', coil: '#FF5511', badgeBg: '#16191F' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_chrome;
  const ledHex = resolveHex(accentColor, pal.led);
  const coilActive = nightMode || leverDown >= 0.4;

  const bodyW = toasterWidth;
  const bodyH = 0.215;
  const bodyD = 0.215;
  const footH = 0.016;
  const plinthH = 0.028;
  const bodyBaseY = footH + plinthH;
  const topDeckY = bodyBaseY + bodyH;
  const bezelH = 0.014;
  const slotW = bodyW * 0.68;
  const slotD = 0.044;
  const slotOffsetZ = 0.040;
  const slotRecessH = 0.068;
  const leverSlotH = 0.105;
  const leverRestY = bodyBaseY + bodyH * 0.68;
  const leverStroke = 0.068;
  const dialY = bodyBaseY + bodyH * 0.34;
  const dialZ = 0.052;
  const btnY = bodyBaseY + bodyH * 0.26;
  const rFoot = 0.017;
  const rDial = 0.022;
  const rBtn = 0.011;
  const rWire = 0.0038;
  const rCord = 0.0055;
  const rRivet = 0.0042;
  const rackRise = 0.058;

  const L = strictLayout({
    bodyW, bodyH, bodyD, footH, plinthH, bodyBaseY, topDeckY, bezelH,
    slotW, slotD, slotOffsetZ, slotRecessH, leverSlotH, leverRestY, leverStroke,
    dialY, dialZ, btnY, rFoot, rDial, rBtn, rWire, rCord, rRivet, rackRise
  });

  const matBody = makeMat('mat_toaster_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12
  });
  const matChrome = makeMat('mat_toaster_chrome', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92,
    clearcoat: 0.45,
    clearcoatRoughness: 0.14
  });
  const matBakelite = makeMat('mat_toaster_bakelite', 'secondary_trim', {
    color: pal.bakelite,
    roughness: 0.40,
    metalness: 0.06,
    clearcoat: 0.35,
    clearcoatRoughness: 0.26
  });
  const matRubber = makeMat('mat_toaster_rubber', 'secondary_trim', {
    color: '#202328',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matInterior = makeMat('mat_toaster_interior', 'metal_hardware', {
    color: '#2A2D33',
    roughness: 0.64,
    metalness: 0.36
  });
  const matCoil = makeMat('mat_toaster_coil', 'emissive_core', {
    color: coilActive ? pal.coil : '#5A3A32',
    roughness: 0.38,
    metalness: 0.42,
    emissive: pal.coil,
    emissiveIntensity: coilActive ? (nightMode ? 1.55 : 0.95) : 0.06,
    dayEmissive: pal.coil,
    dayEmissiveIntensity: leverDown >= 0.4 ? 0.95 : 0.06,
    nightEmissive: pal.coil,
    nightEmissiveIntensity: 1.55
  });
  const matLed = makeMat('mat_toaster_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : (leverDown >= 0.4 ? 0.85 : 0.22),
    dayEmissive: ledHex,
    dayEmissiveIntensity: leverDown >= 0.4 ? 0.85 : 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCrust = makeMat('mat_toast_crust', 'wood_natural', {
    color: '#A96B32',
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matCrumb = makeMat('mat_toast_crumb', 'organic_skin', {
    color: '#E6B87A',
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_chrome;
    const lHex = rHex(applied.accentColor, p.led);
    const active = Number(applied.leverDown || 0) >= 0.4;
    if (matByName.mat_toaster_body) {
      matByName.mat_toaster_body.color.set(p.body);
      setBasePbr(matByName.mat_toaster_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
    }
    if (matByName.mat_toaster_chrome) matByName.mat_toaster_chrome.color.set(p.trim);
    if (matByName.mat_toaster_bakelite) matByName.mat_toaster_bakelite.color.set(p.bakelite);
    if (matByName.mat_toaster_coil) {
      matByName.mat_toaster_coil.color.set(applied.nightMode || active ? p.coil : '#5A3A32');
      setDayEmissive(matByName.mat_toaster_coil, p.coil, active ? 0.95 : 0.06);
      setNightEmissive(matByName.mat_toaster_coil, p.coil, 1.55);
    }
    if (matByName.mat_toaster_led) {
      matByName.mat_toaster_led.color.set(lHex);
      setDayEmissive(matByName.mat_toaster_led, lHex, active ? 0.85 : 0.22);
      setNightEmissive(matByName.mat_toaster_led, lHex, 1.45);
    }
  });

  // 1. Feet & Stepped Bakelite Plinth Base
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.25],
    [L.rFoot * 0.86, L.footH],
    [0, L.footH]
  ], 14);
  for (const [fxIdx, sx] of [-1, 1].entries()) {
    for (const [fzIdx, sz] of [-1, 1].entries()) {
      const foot = makeMesh(`toaster_foot_${fxIdx}_${fzIdx}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.036), 0, sz * (L.bodyD * 0.5 - 0.036));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.022, L.plinthH, L.bodyD + 0.020, 0.012,
    { segments: 2, smoothness: 2.5, taper: 0.96, taperAnchor: 'bottom' }
  ));
  const plinthMesh = markNamedPart(makeMesh('toaster_plinth', plinthGeo, matBakelite));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const waistBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.010, 0.014, L.bodyD + 0.010, 0.006,
    { segments: 2, smoothness: 2.4 }
  ));
  const waistBand = makeMesh('toaster_waist_trim', waistBandGeo, matChrome);
  waistBand.position.set(0, L.bodyBaseY + 0.004, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  // 2. Main Arched Chrome Housing
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW, L.bodyH, L.bodyD, 0.038,
    { segments: 3, smoothness: roleProfile.smoothness || 2.35, taper: 0.92, taperAnchor: 'bottom' }
  ));
  const bodyMesh = markNamedPart(makeMesh('toaster_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Side Deco Speed-Ribs (+Z front and -Z back)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.0075, 0.009, 0.003, { segments: 1, smoothness: 2.6 }));
  for (const [sideIdx, sz] of [-1, 1].entries()) {
    for (const [rIdx, ryOff] of [0.22, 0.30, 0.38].entries()) {
      const rib = makeMesh(`toaster_rib_${sideIdx}_${rIdx}`, ribGeo, matChrome);
      const zSurf = sz * (L.bodyD * 0.5 * (1.0 - 0.075 * ryOff) + 0.002);
      rib.position.set(0, L.bodyBaseY + L.bodyH * ryOff, zSurf);
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Back-side lower vent louvers (-Z face)
  const louverGeo = makeRoundedBox(0.038, 0.006, 0.008, 0.002, 1, 2.6);
  for (const [lxIdx, lx] of [-0.072, 0, 0.072].entries()) {
    const louver = makeMesh(`toaster_back_louver_${lxIdx}`, louverGeo, matBakelite);
    louver.position.set(lx, L.bodyBaseY + L.bodyH * 0.14, -(L.bodyD * 0.5 + 0.001));
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 3. Top Chrome Slot Bezel & Twin Recessed Toast Slots + Glowing Coils
  const topBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 0.82, L.bezelH, L.bodyD * 0.72, 0.010,
    { segments: 2, smoothness: 2.4 }
  ));
  const topBezel = markNamedPart(makeMesh('toaster_top_bezel', topBezelGeo, matChrome));
  topBezel.position.set(0, L.topDeckY + L.bezelH * 0.28, 0);
  animGroup.add(topBezel);
  topBezelGeo.dispose();

  const slotBayGeo = makeRecessedPanel(L.slotW, L.slotRecessH, L.slotD, 0.008, L.slotRecessH * 0.80, 0.003, { upAxis: '+y' });
  const coilPts = [
    [-L.slotW * 0.40, 0, 0],
    [-L.slotW * 0.24, 0.007, 0],
    [-L.slotW * 0.08, -0.007, 0],
    [L.slotW * 0.08, 0.007, 0],
    [L.slotW * 0.24, -0.007, 0],
    [L.slotW * 0.40, 0, 0]
  ];
  const coilGeo = makeTaperedTube(coilPts, 0.0026, { tubularSeg: 18, radialSeg: 6, capEnds: true });

  for (const [sIdx, szSign] of [-1, 1].entries()) {
    const slotZ = szSign * L.slotOffsetZ;
    const slotBay = markNamedPart(makeMesh(`toaster_slot_${sIdx + 1}`, slotBayGeo, matInterior));
    slotBay.position.set(0, L.topDeckY + L.bezelH * 0.78 - L.slotRecessH * 0.5, slotZ);
    animGroup.add(slotBay);

    for (const [cSide, czOff] of [-1, 1].entries()) {
      const coil = makeMesh(`toaster_coil_${sIdx + 1}_${cSide}`, coilGeo, matCoil, false);
      coil.position.set(0, L.topDeckY - 0.022, slotZ + czOff * (L.slotD * 0.30));
      animGroup.add(coil);
    }
  }
  slotBayGeo.dispose();
  coilGeo.dispose();

  // 4. Right Control Panel Escutcheon (+X face)
  const ctrlPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, L.bodyH * 0.76, L.bodyD * 0.68, 0.008, { segments: 2, smoothness: 2.5 }));
  const ctrlPlate = markNamedPart(makeMesh('toaster_control_plate', ctrlPlateGeo, matBakelite));
  ctrlPlate.position.set(L.bodyW * 0.5 - 0.004, L.bodyBaseY + L.bodyH * 0.48, 0);
  animGroup.add(ctrlPlate);
  ctrlPlateGeo.dispose();

  // Vertical recessed lever slot channel on +X face
  const leverSlotGeo = makeRecessedPanel(0.018, L.leverSlotH, 0.024, 0.004, 0.012, 0.002, { upAxis: '+x' });
  const leverSlot = makeMesh('toaster_lever_channel', leverSlotGeo, matInterior);
  leverSlot.position.set(L.bodyW * 0.5 + 0.002, L.leverRestY - L.leverStroke * 0.5, -0.026);
  animGroup.add(leverSlot);
  leverSlotGeo.dispose();

  // Control plate corner rivets
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [ryIdx, ry] of [L.bodyBaseY + L.bodyH * 0.16, L.bodyBaseY + L.bodyH * 0.80].entries()) {
    for (const [rzIdx, rz] of [-L.bodyD * 0.28, L.bodyD * 0.28].entries()) {
      const rv = makeMesh(`toaster_ctrl_rivet_${ryIdx}_${rzIdx}`, rivetGeo, matChrome);
      rv.position.set(L.bodyW * 0.5 + 0.004, ry, rz);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Cancel & Bagel Tactile Buttons + LED Halo Rings
  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn, 0],
    [L.rBtn * 0.94, 0.010],
    [L.rBtn * 0.78, 0.013],
    [0, 0.013]
  ], 14);
  const ledRingGeo = new THREE.TorusGeometry(L.rBtn * 1.18, 0.0024, 8, 18);
  for (const [bIdx, bz] of [-0.048, -0.014].entries()) {
    const btn = makeMesh(`toaster_btn_${bIdx === 0 ? 'cancel' : 'bagel'}`, btnCapGeo, matChrome);
    btn.rotation.z = -Math.PI * 0.5;
    btn.position.set(L.bodyW * 0.5 + 0.003, L.btnY, bz);
    animGroup.add(btn);

    const ring = makeMesh(`toaster_btn_led_${bIdx === 0 ? 'cancel' : 'bagel'}`, ledRingGeo, matLed, false);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(L.bodyW * 0.5 + 0.006, L.btnY, bz);
    animGroup.add(ring);
  }
  btnCapGeo.dispose();
  ledRingGeo.dispose();

  // 5. Rotary Browning Control Dial (dial_pivot) + Circular Gauge Decal
  const dialBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.32, 0],
    [L.rDial * 1.28, 0.006],
    [0, 0.006]
  ], 20);
  const dialBezel = makeMesh('toaster_dial_bezel', dialBezelGeo, matChrome);
  dialBezel.rotation.z = -Math.PI * 0.5;
  dialBezel.position.set(L.bodyW * 0.5 + 0.003, L.dialY, L.dialZ);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_toaster_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D6DEE6';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF3F7';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 1; i <= 6; i++) {
      const ang = (-135 + (i - 1) * 54) * (Math.PI / 180) - Math.PI * 0.5;
      const tx = cx + Math.cos(ang) * (w * 0.33);
      const ty = cy + Math.sin(ang) * (h * 0.33);
      ctx2d.fillText(String(i), tx, ty, 32);
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.15 });
  mountSurfaceDecal('toaster_dial_scale', dialBezel, matDialDecal, [L.rDial * 2.30, L.rDial * 2.30], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.bodyW * 0.5 + 0.009, L.dialY, L.dialZ], {
    role: 'browning_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-135, 135] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_offset', { rot: [0.42, 0, 0] });
  const dialKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 0.84, 0],
    [L.rDial * 0.88, 0.012],
    [L.rDial * 0.72, 0.020],
    [0, 0.021]
  ], 18);
  const dialKnob = makeMesh('toaster_dial_knob', dialKnobGeo, matBakelite);
  dialKnob.rotation.z = -Math.PI * 0.5;
  dialOffset.add(dialKnob);
  dialKnobGeo.dispose();

  const dialPointerGeo = makeRoundedBox(0.016, 0.005, 0.015, 0.0018, 1, 2.5);
  const dialPointer = makeMesh('toaster_dial_pointer', dialPointerGeo, matChrome);
  dialPointer.position.set(0.014, 0.008, 0);
  dialOffset.add(dialPointer);
  dialPointerGeo.dispose();

  // 6. Push-Down Carriage Lever (lever_pivot) + Optional Toast Slices
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5, L.leverRestY, -0.026], {
    role: 'carriage_lever',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.leverStroke, 0] },
    defaultOpenRatio: leverDown
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -leverDown * L.leverStroke, 0]
  });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.010, 0.014, 0.003, 1, 2.6));
  const leverArm = makeMesh('toaster_lever_arm', leverArmGeo, matChrome);
  leverArm.position.set(0.014, 0, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.020, 0.052, 0.007, { segments: 2, smoothness: 2.3 }));
  const leverHandle = markNamedPart(makeMesh('toaster_lever_handle', leverHandleGeo, matBakelite));
  leverHandle.position.set(0.036, 0, 0);
  leverOffset.add(leverHandle);
  leverHandleGeo.dispose();

  const leverCapGeo = makeRoundedBox(0.012, 0.014, 0.042, 0.004, 1, 2.5);
  const leverCap = makeMesh('toaster_lever_cap', leverCapGeo, matChrome);
  leverCap.position.set(0.045, 0, 0);
  leverOffset.add(leverCap);
  leverCapGeo.dispose();

  if (hasToastSlices) {
    const sliceW = L.slotW * 0.78;
    const sliceH = 0.132;
    const sliceD = 0.022;
    const hw = sliceW * 0.5;
    const hh = sliceH * 0.5;
    const breadPts = [
      [-hw * 0.90, -hh],
      [hw * 0.90, -hh],
      [hw * 0.92, hh * 0.34],
      [hw * 1.00, hh * 0.62],
      [hw * 0.84, hh * 0.92],
      [0, hh * 1.02],
      [-hw * 0.84, hh * 0.92],
      [-hw * 1.00, hh * 0.62],
      [-hw * 0.92, hh * 0.34]
    ];
    const crustGeo = makeBeveledExtrude(breadPts, sliceD, 0.004, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 });
    const innerPts = breadPts.map(([px, py]) => [px * 0.86, py * 0.86]);
    const crumbGeo = makeBeveledExtrude(innerPts, sliceD + 0.004, 0.002, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 });

    const toastYInLever = (L.topDeckY + 0.024) - L.leverRestY;
    for (const [tIdx, szSign] of [-1, 1].entries()) {
      const tzLocal = szSign * L.slotOffsetZ + 0.026;
      const crustMesh = markNamedPart(makeMesh(`toast_slice_${tIdx + 1}_crust`, crustGeo, matCrust));
      crustMesh.position.set(-L.bodyW * 0.5, toastYInLever, tzLocal);
      leverOffset.add(crustMesh);

      const crumbMesh = makeMesh(`toast_slice_${tIdx + 1}_crumb`, crumbGeo, matCrumb);
      crumbMesh.position.set(-L.bodyW * 0.5, toastYInLever, tzLocal);
      leverOffset.add(crumbMesh);
    }
    crustGeo.dispose();
    crumbGeo.dispose();
  }

  // 7. Rear-Left Crumb Tray (drawer_crumb_pivot) & Power Cord + Plug (-X face)
  const crumbPivot = markNamedPart(mountPivotAtLocal('drawer_crumb_pivot', animGroup, [-L.bodyW * 0.5, L.footH + L.plinthH * 0.55, 0], {
    role: 'crumb_tray_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    slideAxis: [-1, 0, 0],
    limitsMeters: { x: [-0.085, 0] },
    defaultOpenRatio: 0
  }));
  const crumbOffset = makeOffsetGroup(crumbPivot, 'crumb_tray_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.018, L.bodyD * 0.62, 0.005, 1, 2.5));
  const trayLip = makeMesh('toaster_crumb_tray_lip', trayLipGeo, matChrome);
  trayLip.position.set(-0.008, 0, 0);
  crumbOffset.add(trayLip);
  trayLipGeo.dispose();

  const trayPullGeo = makeRoundedBox(0.014, 0.011, 0.054, 0.004, 1, 2.4);
  const trayPull = makeMesh('toaster_crumb_tray_pull', trayPullGeo, matBakelite);
  trayPull.position.set(-0.018, 0, 0);
  crumbOffset.add(trayPull);
  trayPullGeo.dispose();

  // Molded strain-relief grommet + coiled cord stub + 3-prong plug on -X rear
  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.013, 0],
    [0.011, 0.012],
    [0.008, 0.022],
    [0, 0.022]
  ], 12);
  const grommet = makeMesh('toaster_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.z = Math.PI * 0.5;
  grommet.position.set(-L.bodyW * 0.5 - 0.004, L.footH + L.plinthH * 0.72, -L.bodyD * 0.28);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [-L.bodyW * 0.5 - 0.018, L.footH + L.plinthH * 0.72, -L.bodyD * 0.28],
    [-L.bodyW * 0.5 - 0.056, L.footH + 0.012, -L.bodyD * 0.32],
    [-L.bodyW * 0.5 - 0.088, L.rCord + 0.004, -L.bodyD * 0.14],
    [-L.bodyW * 0.5 - 0.072, L.rCord + 0.008, 0.012]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, { tubularSeg: 18, radialSeg: 8, capEnds: true });
  const cordMesh = markNamedPart(makeMesh('toaster_power_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugGeo = makeRoundedBox(0.026, 0.020, 0.032, 0.005, 1, 2.4);
  const plugMesh = makeMesh('toaster_power_plug', plugGeo, matBakelite);
  plugMesh.position.set(-L.bodyW * 0.5 - 0.068, 0.013, 0.026);
  animGroup.add(plugMesh);
  plugGeo.dispose();

  const prongGeo = makeRoundedBox(0.003, 0.005, 0.014, 0.001, 1, 2.6);
  for (const [pIdx, px] of [-0.006, 0.006].entries()) {
    const prong = makeMesh(`toaster_plug_prong_${pIdx}`, prongGeo, matChrome);
    prong.position.set(-L.bodyW * 0.5 - 0.068 + px, 0.013, 0.044);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // 8. Optional Chrome Bun-Warming Rack (hasWarmingRack)
  if (hasWarmingRack) {
    const rackHalfW = L.bodyW * 0.36;
    const rackHalfD = L.bodyD * 0.30;
    const rackTopY = L.topDeckY + L.bezelH * 0.72 + L.rackRise;
    const rackBaseY = L.topDeckY + L.bezelH * 0.50;

    for (const [rIdx, rzSign] of [-1, 1].entries()) {
      const archPts = [
        [-rackHalfW, rackBaseY, rzSign * rackHalfD],
        [-rackHalfW * 0.86, rackTopY, rzSign * rackHalfD * 0.78],
        [0, rackTopY + 0.004, rzSign * rackHalfD * 0.76],
        [rackHalfW * 0.86, rackTopY, rzSign * rackHalfD * 0.78],
        [rackHalfW, rackBaseY, rzSign * rackHalfD]
      ];
      const archGeo = makeTaperedTube(archPts, L.rWire, { tubularSeg: 18, radialSeg: 8, capEnds: true });
      const archMesh = markNamedPart(makeMesh(`toaster_rack_rail_${rIdx + 1}`, archGeo, matChrome));
      animGroup.add(archMesh);
      archGeo.dispose();
    }

    const barGeo = makeRoundedBox(L.rWire * 2.0, L.rWire * 2.0, rackHalfD * 1.56, L.rWire * 0.6, 1, 2.4);
    for (const [bIdx, bx] of [-rackHalfW * 0.55, 0, rackHalfW * 0.55].entries()) {
      const bar = makeMesh(`toaster_rack_bar_${bIdx + 1}`, barGeo, matChrome);
      bar.position.set(bx, rackTopY + 0.002, 0);
      animGroup.add(bar);
    }
    barGeo.dispose();

    const rackFootGeo = makeRoundedBox(0.018, 0.012, 0.018, 0.004, 1, 2.4);
    for (const [fxIdx, sx] of [-1, 1].entries()) {
      for (const [fzIdx, sz] of [-1, 1].entries()) {
        const rf = makeMesh(`toaster_rack_foot_${fxIdx}_${fzIdx}`, rackFootGeo, matBakelite);
        rf.position.set(sx * rackHalfW, rackBaseY + 0.003, sz * rackHalfD);
        animGroup.add(rf);
      }
    }
    rackFootGeo.dispose();
  }

  // 9. Front Brand Badge (+Z) & Back Spec Plate (-Z) Decals
  const matBrandDecal = makeCanvasDecal('mat_toaster_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6EDF3';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6FAFD';
    ctx2d.font = 'italic bold 36px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUNGLOW', w * 0.5, h * 0.44, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('AUTOMATIC 2-SLICE', w * 0.5, h * 0.76, w - 48);
  }, { width: 256, height: 96, roughness: 0.24, metalness: 0.35 });
  mountSurfaceDecal('toaster_front_badge', bodyMesh, matBrandDecal, [0.105, 0.040], {
    face: '+z',
    offsetUV: [0, 0.036],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matSpecDecal = makeCanvasDecal('mat_toaster_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE3EA';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL SG-54', w * 0.5, h * 0.34, w - 36);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('240V ~ 950W', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('toaster_back_spec', bodyMesh, matSpecDecal, [0.092, 0.035], {
    face: '-z',
    offsetUV: [0, 0.036],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 10. Sockets & Analytical Collider
  const slotSocketY = (L.topDeckY + 0.015) - L.leverRestY;
  addSocket('slot_1', leverOffset, [-L.bodyW * 0.5, slotSocketY, L.slotOffsetZ + 0.026], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', leverOffset, [-L.bodyW * 0.5, slotSocketY, -L.slotOffsetZ + 0.026], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY + L.bezelH + (hasWarmingRack ? L.rackRise + 0.008 : 0.004), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_toaster_body',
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