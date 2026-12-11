// Asset: retro_popup_toaster | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mid-century enameled pop-up toaster with prismatic lever carriage, rotary browning dial, and slide-out crumb tray.
export const meta = {
  id: 'retro_popup_toaster',
  name: 'Retro Pop-Up Toaster',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_lever', 'customizable_colorway', 'night_glow'],
  sceneTags: ['retro', 'kitchen', 'toaster', 'appliance', 'prop', 'diner', 'countertop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck center above toast slots for steam VFX or small props',
    interior_socket: 'Internal heating chamber anchor for glow or heat shimmer VFX',
    slot_1: 'Primary front toast carriage slot moving with the lever mechanism',
    slot_2: 'Secondary rear toast carriage slot moving with the lever mechanism'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_chrome',
      options: ['mint_chrome', 'cherry_diner', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slotCount: {
      type: 'select',
      group: 'structure',
      default: '2_slot',
      options: ['2_slot', '4_slot']
    },
    hasToastSlices: {
      type: 'boolean',
      group: 'structure',
      default: true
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Chrome 2-Slice',
      values: { colorway: 'mint_chrome', accentColor: '', slotCount: '2_slot', hasToastSlices: true, leverDown: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Empty',
      values: { colorway: 'matte_obsidian', accentColor: '', slotCount: '2_slot', hasToastSlices: false, leverDown: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Diner 4-Slice',
      values: { colorway: 'cherry_diner', accentColor: '', slotCount: '4_slot', hasToastSlices: true, leverDown: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Toasting Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#FF6B2B', slotCount: '2_slot', hasToastSlices: true, leverDown: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Diner 4-Slice Empty',
      values: { colorway: 'cherry_diner', accentColor: '#00E5FF', slotCount: '4_slot', hasToastSlices: false, leverDown: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_drip_coffee_maker',
    'butter_dish_and_knife',
    'ceramic_breakfast_mug',
    'vintage_kitchen_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_chrome', 'cherry_diner', 'matte_obsidian'], 'mint_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slotCount = pick(options.slotCount, ['2_slot', '4_slot'], '2_slot');
  const hasToastSlices = options.hasToastSlices !== undefined ? Boolean(options.hasToastSlices) : true;
  const leverDown = clamp(options.leverDown, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, slotCount, hasToastSlices, leverDown, nightMode, scale: scaleVal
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
    mint_chrome:    { body: '#89C9B8', chrome: '#CFD8E2', dark: '#2E343D', led: '#00E5FF', coil: '#FF6B2B', badgeBg: '#233B37' },
    cherry_diner:   { body: '#C93B4B', chrome: '#D5DEE8', dark: '#2A2628', led: '#FF9E2C', coil: '#FF5A1F', badgeBg: '#4A1820' },
    matte_obsidian: { body: '#363D47', chrome: '#B8C4D0', dark: '#1F2329', led: '#FF6B2B', coil: '#FF7A2F', badgeBg: '#1D2229' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_chrome;
  const ledHex = resolveHex(accentColor, pal.led);
  const coilHex = pal.coil;
  const activeHeating = leverDown >= 0.35;

  const S = scaleVal;
  const isFourSlot = slotCount === '4_slot';
  const numRows = isFourSlot ? 4 : 2;
  const bodyW = (isFourSlot ? 0.42 : 0.38) * S;
  const bodyD = (isFourSlot ? 0.36 : 0.25) * S;
  const bodyH = 0.215 * S;
  const footH = 0.024 * S;
  const plinthH = 0.032 * S;
  const baseY = footH + plinthH;
  const bodyCenterY = baseY + bodyH * 0.5;
  const bodyTopY = baseY + bodyH;
  const topDeckH = 0.018 * S;
  const topDeckY = bodyTopY + topDeckH * 0.5;
  const slotRimH = 0.022 * S;
  const slotLen = bodyW * 0.66;
  const slotOuterD = (isFourSlot ? 0.056 : 0.068) * S;
  const slotPitchZ = (isFourSlot ? 0.072 : 0.096) * S;
  const leverTravel = 0.062 * S;
  const controlX = bodyW * 0.5;
  const rDial = 0.028 * S;
  const rFoot = 0.022 * S;
  const rBtn = 0.011 * S;
  const rCord = 0.0085 * S;

  const L = strictLayout({
    S, numRows, bodyW, bodyD, bodyH, footH, plinthH, baseY, bodyCenterY, bodyTopY,
    topDeckH, topDeckY, slotRimH, slotLen, slotOuterD, slotPitchZ, leverTravel,
    controlX, rDial, rFoot, rBtn, rCord
  });

  const matBody = makeMat('mat_toaster_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'matte_obsidian' ? 0.46 : 0.26,
    metalness: colorway === 'matte_obsidian' ? 0.14 : 0.08,
    clearcoat: colorway === 'matte_obsidian' ? 0.15 : 0.62,
    clearcoatRoughness: 0.14,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_toaster_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_toaster_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.82,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matSlotDark = makeMat('mat_toaster_slot_dark', 'secondary_trim', {
    color: '#1A1D22',
    roughness: 0.90,
    metalness: 0.06
  });
  const matToastCrumb = makeMat('mat_toast_crumb', 'organic_skin', {
    color: '#DFB172',
    roughness: 0.86,
    metalness: 0.01,
    microKind: 'cork'
  });
  const matToastCrust = makeMat('mat_toast_crust', 'wood_natural', {
    color: '#8E5327',
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cork'
  });
  const matButter = makeMat('mat_toast_butter', 'organic_skin', {
    color: '#FFE066',
    roughness: 0.34,
    metalness: 0.02
  });

  const coilDayInt = activeHeating ? 1.15 : 0.10;
  const matCoil = makeMat('mat_toaster_coil', 'emissive_core', {
    color: activeHeating || nightMode ? coilHex : '#635B57',
    roughness: 0.32,
    metalness: 0.42,
    emissive: coilHex,
    emissiveIntensity: nightMode ? 1.45 : coilDayInt,
    dayEmissive: coilHex,
    dayEmissiveIntensity: coilDayInt,
    nightEmissive: coilHex,
    nightEmissiveIntensity: 1.45
  });

  const ledDayInt = activeHeating ? 0.65 : 0.22;
  const matLed = makeMat('mat_toaster_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : ledDayInt,
    dayEmissive: ledHex,
    dayEmissiveIntensity: ledDayInt,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_chrome;
    const lHex = rHex(applied.accentColor, p.led);
    const heating = Number(applied.leverDown || 0) >= 0.35;
    if (matByName.mat_toaster_body) {
      matByName.mat_toaster_body.color.set(p.body);
      matByName.mat_toaster_body.roughness = applied.colorway === 'matte_obsidian' ? 0.46 : 0.26;
    }
    if (matByName.mat_toaster_chrome) matByName.mat_toaster_chrome.color.set(p.chrome);
    if (matByName.mat_toaster_dark) matByName.mat_toaster_dark.color.set(p.dark);
    if (matByName.mat_toaster_coil) {
      matByName.mat_toaster_coil.color.set(heating || applied.nightMode ? p.coil : '#635B57');
      setDayEmissive(matByName.mat_toaster_coil, p.coil, heating ? 1.15 : 0.10);
      setNightEmissive(matByName.mat_toaster_coil, p.coil, 1.45);
    }
    if (matByName.mat_toaster_led) {
      matByName.mat_toaster_led.color.set(lHex);
      setDayEmissive(matByName.mat_toaster_led, lHex, heating ? 0.65 : 0.22);
      setNightEmissive(matByName.mat_toaster_led, lHex, 1.55);
    }
  });

  // 1. Stepped Chrome Base Plinth & 4 Rubber-Tipped Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.024 * S, L.plinthH + 0.008 * S, L.bodyD + 0.024 * S, 0.014 * S,
    { segments: 2, smoothness: 2.35, taper: 0.96, taperAnchor: 'bottom' }
  ));
  const plinthMesh = markNamedPart(makeMesh('toaster_plinth', plinthGeo, matChrome));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.88, L.footH * 0.72],
    [L.rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  for (const [fxIdx, sx] of [-1, 1].entries()) {
    for (const [fzIdx, sz] of [-1, 1].entries()) {
      const foot = makeMesh(`toaster_foot_${fxIdx}_${fzIdx}`, footGeo, matDark);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.044 * S), 0, sz * (L.bodyD * 0.5 - 0.038 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main Sculpted Retro Enamel Body Shell
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.042 * S, {
    segments: 3, smoothness: 2.35, taper: 0.92, taperAnchor: 'bottom'
  });
  const bodyMesh = markNamedPart(makeMesh('toaster_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Sculpted Horizontal Chrome Racing Trim Stripes (Front +Z and Rear -Z)
  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.82, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const trimSubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.68, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  for (const [szIdx, sz] of [1, -1].entries()) {
    const tag = sz > 0 ? 'f' : 'b';
    const beltY = L.baseY + L.bodyH * 0.36;
    const beltZ = sz * (L.bodyD * 0.5 - 0.003 * S);
    const stripA = makeMesh(`toaster_trim_${tag}_main`, trimStripGeo, matChrome);
    stripA.position.set(0, beltY, beltZ);
    animGroup.add(stripA);

    const stripB = makeMesh(`toaster_trim_${tag}_sub`, trimSubGeo, matChrome);
    stripB.position.set(0, beltY - 0.020 * S, beltZ + sz * 0.002 * S);
    animGroup.add(stripB);
  }
  trimStripGeo.dispose();
  trimSubGeo.dispose();

  // Front Retro Chrome Emblem Plaque + Brand Decal
  const badgeW = 0.125 * S;
  const badgeH = 0.048 * S;
  const badgePlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.014 * S, 0.006 * S, 1, 2.6));
  const badgePlaque = markNamedPart(makeMesh('toaster_badge_plaque', badgePlaqueGeo, matChrome));
  badgePlaque.position.set(0, L.baseY + L.bodyH * 0.68, L.bodyD * 0.486);
  animGroup.add(badgePlaque);
  badgePlaqueGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_toaster_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6EEF5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUNCRISP', w * 0.5, h * 0.46, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('DELUXE 1958', w * 0.5, h * 0.78, w - 40);
  }, { width: 256, height: 100, roughness: 0.28, metalness: 0.24 });
  mountSurfaceDecal('toaster_front_badge', badgePlaque, matBadgeDecal, [badgeW * 0.88, badgeH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Top Brushed-Chrome Deck & Recessed Hollow Toast Slots
  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 0.82, L.topDeckH, L.bodyD * 0.80, 0.010 * S,
    { segments: 2, smoothness: 2.4, taper: 0.96, taperAnchor: 'bottom' }
  ));
  const topDeck = markNamedPart(makeMesh('toaster_top_deck', topDeckGeo, matChrome));
  topDeck.position.set(0, L.bodyTopY + L.topDeckH * 0.22, 0);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  const slotRimTopY = L.bodyTopY + L.topDeckH * 0.72 + L.slotRimH;
  const slotFloorY = L.bodyTopY + L.topDeckH * 0.72 + 0.004 * S;
  const slotZPositions = [];
  for (let i = 0; i < L.numRows; i++) {
    slotZPositions.push((i - (L.numRows - 1) * 0.5) * L.slotPitchZ);
  }

  const slotRimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.slotLen + 0.020 * S, L.slotRimH, L.slotOuterD, 0.009 * S, L.slotRimH * 0.82, 0.003 * S, { upAxis: '+y' }
  ));
  const slotFloorGeo = makeRoundedBox(L.slotLen - 0.002 * S, 0.005 * S, L.slotOuterD - 0.018 * S, 0.001 * S, 1, 2.8);

  for (let i = 0; i < L.numRows; i++) {
    const sz = slotZPositions[i];
    const slotRim = markNamedPart(makeMesh(`toaster_slot_rim_${i + 1}`, slotRimGeo, matChrome));
    slotRim.position.set(0, slotFloorY + L.slotRimH * 0.5, sz);
    animGroup.add(slotRim);

    const slotFloor = makeMesh(`toaster_slot_floor_${i + 1}`, slotFloorGeo, matSlotDark, false);
    slotFloor.position.set(0, slotFloorY + 0.0035 * S, sz);
    animGroup.add(slotFloor);

    // Twin Internal Nichrome Heating Wire Coils inside each slot
    for (const [cIdx, dz] of [-1, 1].entries()) {
      const coilZ = sz + dz * (L.slotOuterD * 0.5 - 0.013 * S);
      makeStrutBetween(
        `toaster_coil_${i + 1}_${cIdx + 1}`,
        [-L.slotLen * 0.44, slotFloorY + 0.011 * S, coilZ],
        [L.slotLen * 0.44, slotFloorY + 0.011 * S, coilZ],
        0.0024 * S,
        matCoil,
        { radialSeg: 6, shadow: false, parent: animGroup }
      );
    }
  }
  slotRimGeo.dispose();
  slotFloorGeo.dispose();

  // 4. Right-End (+X) Recessed Chrome Control Bezel, Prismatic Lever, Rotary Dial & Tactile Buttons
  const bezelH = L.bodyH * 0.78;
  const bezelD = L.bodyD * 0.74;
  const bezelW = 0.024 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    bezelW, bezelH, bezelD, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+x' }
  ));
  const controlBezel = markNamedPart(makeMesh('toaster_control_bezel', bezelGeo, matChrome));
  controlBezel.position.set(L.controlX - 0.004 * S, L.bodyCenterY, 0);
  animGroup.add(controlBezel);
  bezelGeo.dispose();

  // Vertical Lever Track Slot on Control Panel (+X, rear-of-center Z)
  const leverZ = -bezelD * 0.22;
  const trackH = L.leverTravel + 0.036 * S;
  const trackGeo = makeRoundedBox(0.010 * S, trackH, 0.018 * S, 0.003 * S, 1, 2.6);
  const leverTrack = makeMesh('toaster_lever_track', trackGeo, matSlotDark, false);
  leverTrack.position.set(L.controlX + 0.003 * S, L.baseY + L.bodyH * 0.56, leverZ);
  animGroup.add(leverTrack);
  trackGeo.dispose();

  // Prismatic Sliding Lever & Toast Carriage Pivot (Zeroed Rest Pose)
  const leverRestY = L.baseY + L.bodyH * 0.72;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, leverRestY, 0], {
    role: 'lever_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.leverTravel, 0] },
    defaultOpenRatio: leverDown
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -leverDown * L.leverTravel, 0]
  });

  // Chrome Lever Arm + Sculpted Bakelite Grip Knob
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const leverArm = markNamedPart(makeMesh('toaster_lever_arm', leverArmGeo, matChrome));
  leverArm.position.set(L.controlX + 0.016 * S, 0, leverZ);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.056 * S, 0.009 * S, 2, 2.4));
  const leverKnob = markNamedPart(makeMesh('toaster_lever_knob', leverKnobGeo, matDark));
  leverKnob.position.set(L.controlX + 0.044 * S, 0, leverZ);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const leverCapGeo = makeRoundedBox(0.008 * S, 0.014 * S, 0.042 * S, 0.003 * S, 1, 2.5);
  const leverCap = makeMesh('toaster_lever_cap', leverCapGeo, matChrome);
  leverCap.position.set(L.controlX + 0.060 * S, 0, leverZ);
  leverOffset.add(leverCap);
  leverCapGeo.dispose();

  // Optional Sculpted Pop-Up Toast Slices mounted on leverOffset
  if (hasToastSlices) {
    const toastW = L.slotLen * 0.84;
    const toastH = 0.125 * S;
    const toastD = Math.min(0.022 * S, L.slotOuterD - 0.028 * S);
    const hw = toastW * 0.5;
    const toastProfile = [
      [-hw * 0.88, 0],
      [hw * 0.88, 0],
      [hw * 0.92, toastH * 0.62],
      [hw, toastH * 0.78],
      [hw * 0.82, toastH * 0.96],
      [hw * 0.35, toastH],
      [0, toastH * 0.95],
      [-hw * 0.35, toastH],
      [-hw * 0.82, toastH * 0.96],
      [-hw, toastH * 0.78],
      [-hw * 0.92, toastH * 0.62]
    ];
    const crustGeo = makeBeveledExtrude(toastProfile, toastD, 0.004 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    });
    const crumbProfile = toastProfile.map(([px, py]) => [px * 0.86, py * 0.88 + toastH * 0.06]);
    const crumbGeo = makeBeveledExtrude(crumbProfile, toastD + 0.005 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    });
    const butterGeo = makeRoundedBox(0.032 * S, 0.030 * S, 0.009 * S, 0.004 * S, 1, 2.3);

    const toastBaseLocalY = (slotRimTopY - 0.048 * S) - leverRestY;
    for (let i = 0; i < L.numRows; i++) {
      const sz = slotZPositions[i];
      const tiltZ = (i % 2 === 0 ? 1 : -1) * 0.022;
      const crust = markNamedPart(makeMesh(`toaster_toast_crust_${i + 1}`, crustGeo, matToastCrust));
      crust.position.set(0, toastBaseLocalY, sz);
      crust.rotation.z = tiltZ;
      leverOffset.add(crust);

      const crumb = makeMesh(`toaster_toast_crumb_${i + 1}`, crumbGeo, matToastCrumb);
      crumb.position.set(0, toastBaseLocalY, sz);
      crumb.rotation.z = tiltZ;
      leverOffset.add(crumb);

      const butter = makeMesh(`toaster_butter_pat_${i + 1}`, butterGeo, matButter);
      butter.position.set((i % 2 === 0 ? -0.012 : 0.014) * S, toastBaseLocalY + toastH * 0.68, sz + toastD * 0.5 + 0.003 * S);
      butter.rotation.z = 0.25 * (i % 2 === 0 ? 1 : -1);
      leverOffset.add(butter);
    }
    crustGeo.dispose();
    crumbGeo.dispose();
    butterGeo.dispose();
  }

  // Rotary Browning Control Dial (+X, front-of-center Z)
  const dialZ = bezelD * 0.21;
  const dialY = L.baseY + L.bodyH * 0.64;
  const dialBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.18, 0],
    [L.rDial * 1.12, 0.008 * S],
    [L.rDial * 0.96, 0.012 * S],
    [0, 0.012 * S]
  ], 18);
  const dialBase = makeMesh('toaster_dial_base', dialBaseGeo, matChrome);
  dialBase.rotation.z = -Math.PI * 0.5;
  dialBase.position.set(L.controlX + 0.004 * S, dialY, dialZ);
  animGroup.add(dialBase);
  dialBaseGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.controlX + 0.015 * S, dialY, dialZ], {
    role: 'browning_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-150, 150] }
  }));
  const dialKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 0.92, 0],
    [L.rDial, 0.006 * S],
    [L.rDial * 0.95, 0.020 * S],
    [L.rDial * 0.84, 0.024 * S],
    [0, 0.024 * S]
  ], 18);
  const dialKnob = markNamedPart(makeMesh('toaster_dial_knob', dialKnobGeo, matDark));
  dialKnob.rotation.z = -Math.PI * 0.5;
  dialPivot.add(dialKnob);
  dialKnobGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_toaster_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#242932';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#CFD8E2';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let n = 1; n <= 6; n++) {
      const ang = (-135 + (n - 1) * 54) * (Math.PI / 180) - Math.PI * 0.5;
      const nx = cx + Math.cos(ang) * (r * 0.68);
      const ny = cy + Math.sin(ang) * (r * 0.68);
      ctx2d.fillText(String(n), nx, ny, 28);
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - r * 0.34, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.18 });
  mountSurfaceDecal('toaster_dial_decal', dialKnob, matDialDecal, [L.rDial * 1.56, L.rDial * 1.56], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: dialPivot
  });

  // 3 Illuminated Function Push Buttons (Cancel / Reheat / Defrost) below dial
  const btnGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn, 0],
    [L.rBtn * 0.92, 0.011 * S],
    [0, 0.013 * S]
  ], 12);
  const ledRingGeo = new THREE.TorusGeometry(L.rBtn * 1.12, 0.0026 * S, 8, 16);
  const btnY = L.baseY + L.bodyH * 0.28;
  for (const [bIdx, dz] of [-0.030 * S, 0, 0.030 * S].entries()) {
    const bz = dialZ + dz;
    const btn = makeMesh(`toaster_btn_${bIdx + 1}`, btnGeo, matChrome);
    btn.rotation.z = -Math.PI * 0.5;
    btn.position.set(L.controlX + 0.005 * S, btnY, bz);
    animGroup.add(btn);

    const led = makeMesh(`toaster_led_${bIdx + 1}`, ledRingGeo, matLed, false);
    led.rotation.y = Math.PI * 0.5;
    led.position.set(L.controlX + 0.009 * S, btnY, bz);
    animGroup.add(led);
  }
  btnGeo.dispose();
  ledRingGeo.dispose();

  // 5. Left-End (-X) Slide-Out Crumb Tray (Prismatic Slide)
  const crumbY = L.footH + L.plinthH * 0.52;
  const drawerCrumbPivot = markNamedPart(mountPivotAtLocal('drawer_crumb_pivot', animGroup, [-L.bodyW * 0.5, crumbY, 0], {
    role: 'crumb_tray_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    slideAxis: [-1, 0, 0],
    limitsMeters: { x: [-0.11 * S, 0] },
    defaultOpenRatio: 0.0
  }));
  const trayPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.plinthH * 0.68, L.bodyD * 0.62, 0.004 * S, 1, 2.5));
  const trayPlate = markNamedPart(makeMesh('toaster_crumb_tray', trayPlateGeo, matChrome));
  trayPlate.position.set(-0.010 * S, 0, 0);
  drawerCrumbPivot.add(trayPlate);
  trayPlateGeo.dispose();

  const trayHandleGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.058 * S, 0.004 * S, 1, 2.4);
  const trayHandle = makeMesh('toaster_crumb_handle', trayHandleGeo, matDark);
  trayHandle.position.set(-0.022 * S, 0, 0);
  drawerCrumbPivot.add(trayHandle);
  trayHandleGeo.dispose();

  // 6. Back-3/4 Detail: Rear Cooling Louvers & Coiled Power Cord Strain Relief (-Z)
  const ventGeo = makeRoundedBox(L.bodyW * 0.42, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (let v = 0; v < 3; v++) {
    const vent = makeMesh(`toaster_rear_vent_${v + 1}`, ventGeo, matSlotDark, false);
    vent.position.set(0, L.baseY + L.bodyH * (0.58 + v * 0.11), -L.bodyD * 0.486);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const bushingGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.014 * S, 0.012 * S],
    [0.010 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  const cordBushing = makeMesh('toaster_cord_bushing', bushingGeo, matDark);
  cordBushing.rotation.x = -Math.PI * 0.5;
  cordBushing.position.set(-L.bodyW * 0.28, L.baseY + 0.024 * S, -L.bodyD * 0.49);
  animGroup.add(cordBushing);
  bushingGeo.dispose();

  const cordPts = [
    [-L.bodyW * 0.28, L.baseY + 0.024 * S, -L.bodyD * 0.50],
    [-L.bodyW * 0.30, L.baseY + 0.014 * S, -L.bodyD * 0.50 - 0.048 * S],
    [-L.bodyW * 0.18, L.rCord + 0.002 * S, -L.bodyD * 0.50 - 0.072 * S],
    [-L.bodyW * 0.04, L.rCord + 0.002 * S, -L.bodyD * 0.50 - 0.056 * S],
    [L.bodyW * 0.06, L.rCord + 0.002 * S, -L.bodyD * 0.50 - 0.088 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 18, 8, { profile: 'round' });
  const powerCord = markNamedPart(makeMesh('toaster_power_cord', cordGeo, matDark));
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 7. Standard Hardware Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, slotRimTopY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, slotFloorY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  for (let i = 0; i < L.numRows; i++) {
    addSocket(`slot_${i + 1}`, leverOffset, [0, slotRimTopY - leverRestY, slotZPositions[i]], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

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