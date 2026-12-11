// Asset: toaster_two_slice | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Two-slice retro-modern toaster with sliding toast lever/carriage, rotary browning dial,
// pull-out crumb tray, glowing nichrome coils, optional toast slices, and bun-warming rack.

export const meta = {
  id: 'toaster_two_slice',
  name: 'Retro Two-Slice Toaster',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_lever', 'rotary_dial', 'removable_tray', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'toaster', 'retro', 'breakfast', 'prop', 'tabletop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front toast slot carriage anchor for bread slices or steam VFX',
    slot_2: 'Rear toast slot carriage anchor for bread slices or steam VFX',
    top_stack: 'Top crown center for stacking plates, buns, or small kitchen props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_retro',
      options: ['cream_retro', 'mint_pastel', 'cherry_red', 'brushed_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.40,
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
    leverDepressed: {
      type: 'number',
      group: 'state',
      default: 0.20,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Cream Retro Toaster',
      values: {
        colorway: 'cream_retro',
        accentColor: '',
        bodyWidth: 0.32,
        hasToastSlices: true,
        hasWarmingRack: false,
        leverDepressed: 0.20,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Empty Mint',
      values: {
        colorway: 'mint_pastel',
        accentColor: '',
        bodyWidth: 0.26,
        hasToastSlices: false,
        hasWarmingRack: false,
        leverDepressed: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Wide Cherry Artisan',
      values: {
        colorway: 'cherry_red',
        accentColor: '',
        bodyWidth: 0.40,
        hasToastSlices: true,
        hasWarmingRack: true,
        leverDepressed: 0.10,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Active Toasting Glow',
      values: {
        colorway: 'brushed_steel',
        accentColor: '#FF6A1A',
        bodyWidth: 0.34,
        hasToastSlices: true,
        hasWarmingRack: false,
        leverDepressed: 1.0,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Mint Bun-Warmer Mode',
      values: {
        colorway: 'mint_pastel',
        accentColor: '#00E5FF',
        bodyWidth: 0.36,
        hasToastSlices: false,
        hasWarmingRack: true,
        leverDepressed: 0.0,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'retro_electric_kettle',
    'ceramic_coffee_mug_set',
    'wooden_butter_dish',
    'artisan_bread_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_retro', 'mint_pastel', 'cherry_red', 'brushed_steel'], 'cream_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.26, 0.40, 0.32);
  const hasToastSlices = options.hasToastSlices !== undefined ? Boolean(options.hasToastSlices) : true;
  const hasWarmingRack = options.hasWarmingRack !== undefined ? Boolean(options.hasWarmingRack) : false;
  const leverDepressed = clamp(options.leverDepressed, 0.0, 1.0, 0.20);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasToastSlices, hasWarmingRack, leverDepressed, nightMode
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
    cream_retro:   { body: '#F4E8D1', chrome: '#CFD7E0', dark: '#2E333B', led: '#FF9E2C', coil: '#FF5E1A', rough: 0.34, metal: 0.06, hdrM: 0.14 },
    mint_pastel:   { body: '#89C9B8', chrome: '#D4DCE4', dark: '#2D353C', led: '#00E5FF', coil: '#FF6A1A', rough: 0.34, metal: 0.06, hdrM: 0.14 },
    cherry_red:    { body: '#C93B4B', chrome: '#D2DAE2', dark: '#2A2D34', led: '#FF9E2C', coil: '#FF5514', rough: 0.30, metal: 0.08, hdrM: 0.18 },
    brushed_steel: { body: '#B8C4D0', chrome: '#DCE4EC', dark: '#282E36', led: '#00E5FF', coil: '#FF6A1A', rough: 0.26, metal: 0.54, hdrM: 0.88 }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_retro;
  const ledHex = resolveHex(accentColor, pal.led);
  const coilHex = resolveHex(accentColor, pal.coil);

  const S = 1.0;
  const taper = 0.94;
  const smoothness = clamp(roleProfile.smoothness, 2.25, 2.55, 2.38);
  const footH = 0.014 * S;
  const skirtH = 0.022 * S;
  const bodyW = bodyWidth * S;
  const bodyH = 0.195 * S;
  const bodyD = 0.195 * S;
  const bodyBotY = footH + skirtH - 0.006 * S;
  const bodyMidY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const topW = bodyW * taper;
  const topD = bodyD * taper;
  const crownH = 0.014 * S;
  const crownTopY = bodyTopY + 0.010 * S;
  const slotW = topW * 0.66;
  const slotD = 0.036 * S;
  const slotSpacingZ = 0.064 * S;
  const slotWellH = 0.022 * S;
  const slotRimTopY = crownTopY + slotWellH - 0.002 * S;
  const leverTravel = 0.044 * S;
  const ctrlWallX = bodyW * 0.5 * (1 - (1 - taper) * 0.5) - 0.004 * S;
  const rFoot = 0.018 * S;
  const rDial = 0.022 * S;
  const rBtn = 0.010 * S;
  const rWire = 0.0032 * S;
  const rCord = 0.0048 * S;
  const crumbSlide = 0.085 * S;

  const L = strictLayout({
    S, taper, smoothness, footH, skirtH, bodyW, bodyH, bodyD,
    bodyBotY, bodyMidY, bodyTopY, topW, topD, crownH, crownTopY,
    slotW, slotD, slotSpacingZ, slotWellH, slotRimTopY,
    leverTravel, ctrlWallX, rFoot, rDial, rBtn, rWire, rCord, crumbSlide
  });

  const matEnamel = makeMat('mat_toaster_enamel', 'primary_surface', {
    color: pal.body,
    roughness: pal.rough,
    metalness: pal.metal,
    hdrMetalness: pal.hdrM,
    clearcoat: 0.42,
    clearcoatRoughness: 0.20,
    weathering: 'none'
  });
  const matChrome = makeMat('mat_toaster_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92,
    weathering: 'none'
  });
  const matDark = makeMat('mat_toaster_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.72,
    metalness: 0.30,
    hdrMetalness: 0.50
  });
  const matRubber = makeMat('mat_toaster_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCrust = makeMat('mat_toast_crust', 'wood_natural', {
    color: '#8E5428',
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matCrumb = makeMat('mat_toast_crumb', 'cloth_accent', {
    color: '#E0AA64',
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matCoil = makeMat('mat_toaster_coil', 'emissive_core', {
    color: '#5A3424',
    roughness: 0.36,
    metalness: 0.48,
    emissive: coilHex,
    emissiveIntensity: nightMode ? 1.85 : (leverDepressed > 0.6 ? 0.55 : 0.10),
    dayEmissive: coilHex,
    dayEmissiveIntensity: leverDepressed > 0.6 ? 0.55 : 0.10,
    nightEmissive: coilHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_toaster_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_retro;
    const lHex = rHex(applied.accentColor, p.led);
    const cHex = rHex(applied.accentColor, p.coil);
    const depressed = clamp(applied.leverDepressed, 0.0, 1.0, 0.20);
    if (matByName.mat_toaster_enamel) {
      matByName.mat_toaster_enamel.color.set(p.body);
      setBasePbr(matByName.mat_toaster_enamel, { roughness: p.rough, metalness: p.metal, hdrMetalness: p.hdrM });
    }
    if (matByName.mat_toaster_chrome) matByName.mat_toaster_chrome.color.set(p.chrome);
    if (matByName.mat_toaster_dark) matByName.mat_toaster_dark.color.set(p.dark);
    if (matByName.mat_toaster_coil) {
      setDayEmissive(matByName.mat_toaster_coil, cHex, depressed > 0.6 ? 0.55 : 0.10);
      setNightEmissive(matByName.mat_toaster_coil, cHex, 1.85);
    }
    if (matByName.mat_toaster_led) {
      matByName.mat_toaster_led.color.set(lHex);
      setDayEmissive(matByName.mat_toaster_led, lHex, 0.26);
      setNightEmissive(matByName.mat_toaster_led, lHex, 1.45);
    }
  });

  // 1. Feet & Base Chrome Skirt
  const footGeo = makeLatheProfile(
    [[0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.35], [L.rFoot * 0.92, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]],
    14
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`toaster_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.036 * S), 0, sz * (L.bodyD * 0.5 - 0.034 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, L.skirtH, L.bodyD + 0.012 * S, 0.010 * S, 2, 2.5));
  const skirtMesh = markNamedPart(makeMesh('toaster_base_skirt', skirtGeo, matChrome));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 2. Main Sculpted Retro-Rounded Enamel Body & Waist Trim
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.038 * S, 3, L.smoothness, L.taper);
  const bodyMesh = markNamedPart(makeMesh('toaster_body', bodyGeo, matEnamel));
  bodyMesh.position.set(0, L.bodyMidY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const waistTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.008 * S, 0.010 * S, L.bodyD + 0.008 * S, 0.005 * S, 2, 2.4));
  const waistTrim = makeMesh('toaster_waist_trim', waistTrimGeo, matChrome);
  waistTrim.position.set(0, L.bodyBotY + 0.022 * S, 0);
  animGroup.add(waistTrim);
  waistTrimGeo.dispose();

  // 3. Top Chrome Crown Plate, Twin Recessed Slot Wells & Heating Coils
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW * 0.86, L.crownH, L.topD * 0.82, 0.006 * S, 2, 2.4));
  const crownMesh = markNamedPart(makeMesh('top_crown_plate', crownGeo, matChrome));
  crownMesh.position.set(0, L.crownTopY - L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const slotWellGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.slotW + 0.020 * S, L.slotWellH, L.slotD + 0.016 * S,
    0.010 * S, L.slotWellH * 0.72, 0.003 * S,
    { upAxis: '+y' }
  ));
  const slotFloorGeo = makeRoundedBox(L.slotW - 0.004 * S, 0.003 * S, L.slotD - 0.004 * S, 0.001 * S, 1, 2.0);
  const coilGeo = makeTaperedTube(
    [[-L.slotW * 0.44, 0, 0], [0, 0, 0], [L.slotW * 0.44, 0, 0]],
    0.0022 * S, 8, 6, { capEnds: true }
  );

  for (const [idx, sz] of [-1, 1].entries()) {
    const slotZ = sz * L.slotSpacingZ * 0.5;
    const well = markNamedPart(makeMesh(`slot_well_${idx + 1}`, slotWellGeo, matChrome));
    well.position.set(0, L.crownTopY + L.slotWellH * 0.5 - 0.002 * S, slotZ);
    animGroup.add(well);

    const floor = makeMesh(`slot_interior_${idx + 1}`, slotFloorGeo, matDark, false);
    floor.position.set(0, L.crownTopY + 0.0055 * S, slotZ);
    animGroup.add(floor);

    for (const cz of [-1, 1]) {
      const coil = makeMesh(`heating_coil_${idx + 1}_${cz > 0 ? 'f' : 'b'}`, coilGeo, matCoil, false);
      coil.position.set(0, L.crownTopY + 0.012 * S, slotZ + cz * (L.slotD * 0.36));
      animGroup.add(coil);
    }
  }
  slotWellGeo.dispose();
  slotFloorGeo.dispose();
  coilGeo.dispose();

  // 4. Front Broadside (+Z) Chrome Emblem Badge & Vintage Logo Decal
  const badgeW = Math.min(L.bodyW * 0.42, 0.135 * S);
  const badgeH = 0.036 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.012 * S, 0.005 * S, 2, 2.4));
  const badgeMesh = markNamedPart(makeMesh('front_badge_plate', badgeGeo, matChrome));
  badgeMesh.position.set(0, L.bodyMidY + 0.010 * S, L.bodyD * 0.5 * (1 - (1 - L.taper) * 0.55) + 0.001 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matLogoDecal = makeCanvasDecal('mat_toaster_logo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DUO·MATIC', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.28, metalness: 0.22 });
  mountSurfaceDecal('front_logo_decal', badgeMesh, matLogoDecal, [badgeW * 0.86, badgeH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 5. Right End (+X) Control Panel, Sliding Lever Pivot, Toast Carriage, Rotary Dial & LEDs
  const ctrlH = L.bodyH * 0.72;
  const ctrlD = L.bodyD * 0.64;
  const ctrlBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.020 * S, ctrlH, ctrlD, 0.010 * S, 0.008 * S, 0.004 * S,
    { upAxis: '+x' }
  ));
  const ctrlBezel = markNamedPart(makeMesh('control_panel_bezel', ctrlBezelGeo, matChrome));
  ctrlBezel.position.set(L.ctrlWallX + 0.004 * S, L.bodyMidY, 0);
  animGroup.add(ctrlBezel);
  ctrlBezelGeo.dispose();

  const trackZ = ctrlD * 0.22;
  const trackGeo = makeRoundedBox(0.010 * S, ctrlH * 0.66, 0.016 * S, 0.004 * S, 1, 2.2);
  const trackMesh = makeMesh('lever_track_slot', trackGeo, matDark, false);
  trackMesh.position.set(L.ctrlWallX + 0.008 * S, L.bodyMidY + 0.004 * S, trackZ);
  animGroup.add(trackMesh);
  trackGeo.dispose();

  const leverRestY = L.bodyMidY + ctrlH * 0.24;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, leverRestY, 0], {
    role: 'lever_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.leverTravel, 0] },
    defaultOpenRatio: leverDepressed
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_slide_offset', { pos: [0, -leverDepressed * L.leverTravel, 0] });

  const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.2));
  const stemMesh = makeMesh('lever_stem', stemGeo, matChrome);
  stemMesh.position.set(L.ctrlWallX + 0.018 * S, 0, trackZ);
  leverOffset.add(stemMesh);
  stemGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.036 * S, 0.008 * S, 2, 2.4));
  const knobMesh = markNamedPart(makeMesh('lever_knob', knobGeo, matEnamel));
  knobMesh.position.set(L.ctrlWallX + 0.038 * S, 0, trackZ);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  const knobCapGeo = makeRoundedBox(0.006 * S, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.2);
  const knobCap = makeMesh('lever_knob_cap', knobCapGeo, matChrome);
  knobCap.position.set(L.ctrlWallX + 0.049 * S, 0, trackZ);
  leverOffset.add(knobCap);
  knobCapGeo.dispose();

  // Optional 2 Sculpted Toast Slices mounted inside leverOffset so they slide in lockstep
  const toastTopOffsetFromLever = (L.slotRimTopY + 0.052 * S) - leverRestY;
  const sliceH = 0.102 * S;
  const sliceW = L.slotW * 0.86;
  const sliceT = L.slotD * 0.54;
  if (hasToastSlices) {
    const hw = sliceW * 0.5;
    const hh = sliceH * 0.5;
    const crustPts = [
      [-hw * 0.86, -hh],
      [hw * 0.86, -hh],
      [hw * 0.88, hh * 0.18],
      [hw * 1.00, hh * 0.56],
      [hw * 0.72, hh * 0.94],
      [0, hh * 1.04],
      [-hw * 0.72, hh * 0.94],
      [-hw * 1.00, hh * 0.56],
      [-hw * 0.88, hh * 0.18]
    ];
    const crustGeo = makeBeveledExtrude(crustPts, sliceT, 0.0035 * S, {
      axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 3, bevelSegments: 2
    });
    const crumbPts = crustPts.map(([px, py]) => [px * 0.88, py * 0.88]);
    const crumbGeo = makeBeveledExtrude(crumbPts, sliceT + 0.004 * S, 0.002 * S, {
      axis: 'z', cornerRadius: 0.006 * S, cornerSegments: 3, bevelSegments: 1
    });

    for (const [sIdx, sz] of [-1, 1].entries()) {
      const slotZ = sz * L.slotSpacingZ * 0.5;
      const sliceY = toastTopOffsetFromLever - hh;
      const crust = markNamedPart(makeMesh(`toast_slice_crust_${sIdx + 1}`, crustGeo, matCrust));
      crust.position.set(0, sliceY, slotZ);
      leverOffset.add(crust);

      const crumb = makeMesh(`toast_slice_crumb_${sIdx + 1}`, crumbGeo, matCrumb);
      crumb.position.set(0, sliceY, slotZ);
      leverOffset.add(crumb);
    }
    crustGeo.dispose();
    crumbGeo.dispose();
  }

  // Rotary Browning Dial Pivot on +X Control Panel
  const dialZ = -ctrlD * 0.20;
  const dialY = L.bodyMidY - ctrlH * 0.18;
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.ctrlWallX + 0.011 * S, dialY, dialZ], {
    role: 'browning_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-120, 120] }
  }));

  const dialBodyGeo = makeLatheProfile(
    [[0, 0], [L.rDial, 0], [L.rDial, 0.012 * S], [L.rDial * 0.86, 0.018 * S], [0, 0.018 * S]],
    18
  );
  const dialBody = makeMesh('browning_dial_body', dialBodyGeo, matChrome);
  dialBody.rotation.z = -Math.PI * 0.5;
  dialPivot.add(dialBody);
  dialBodyGeo.dispose();

  const dialPtrGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, L.rDial * 0.72, 0.005 * S, 0.0018 * S, 1, 2.2));
  const dialPtr = makeMesh('browning_dial_pointer', dialPtrGeo, matDark);
  dialPtr.position.set(0.018 * S, L.rDial * 0.24, 0);
  dialPivot.add(dialPtr);
  dialPtrGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_browning_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#252B34';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4DCE4';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#F4E8D1';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 1; i <= 6; i++) {
      const ang = (-2.2 + (i - 1) * 0.88);
      const tx = cx + Math.cos(ang) * (r * 0.68);
      const ty = cy + Math.sin(ang) * (r * 0.68);
      ctx2d.fillText(String(i), tx, ty, 32);
    }
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.15 });
  mountSurfaceDecal('browning_dial_gauge', dialBody, matDialDecal, [L.rDial * 1.56, L.rDial * 1.56], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: dialPivot
  });

  // Backlit Tactile Buttons (Cancel & Bagel) above Dial
  const btnGeo = makeLatheProfile(
    [[0, 0], [L.rBtn, 0], [L.rBtn, 0.009 * S], [L.rBtn * 0.78, 0.012 * S], [0, 0.012 * S]],
    14
  );
  const ledRingGeo = new THREE.TorusGeometry(L.rBtn * 0.88, 0.0024 * S, 8, 16);
  for (const [bIdx, byOff] of [0.026 * S, 0.056 * S].entries()) {
    const btnY = dialY + L.rDial + byOff;
    const btn = makeMesh(`ctrl_button_${bIdx + 1}`, btnGeo, matChrome);
    btn.rotation.z = -Math.PI * 0.5;
    btn.position.set(L.ctrlWallX + 0.008 * S, btnY, dialZ);
    animGroup.add(btn);

    const led = makeMesh(`ctrl_led_ring_${bIdx + 1}`, ledRingGeo, matLed, false);
    led.rotation.y = Math.PI * 0.5;
    led.position.set(L.ctrlWallX + 0.016 * S, btnY, dialZ);
    animGroup.add(led);
  }
  btnGeo.dispose();
  ledRingGeo.dispose();

  // 6. Left End (-X) Pull-Out Crumb Tray Pivot & Back (-Z) Louvers + Rating Decal + Power Cord
  const crumbPivot = markNamedPart(mountPivotAtLocal('drawer_crumb_pivot', animGroup, [-L.bodyW * 0.5, L.footH + L.skirtH * 0.55, 0], {
    role: 'crumb_tray_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.crumbSlide, 0] },
    defaultOpenRatio: 0.0
  }));
  const crumbPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, L.bodyD * 0.68, 0.004 * S, 1, 2.2));
  const crumbPlate = makeMesh('crumb_tray_face', crumbPlateGeo, matChrome);
  crumbPlate.position.set(-0.006 * S, 0, 0);
  crumbPivot.add(crumbPlate);
  crumbPlateGeo.dispose();

  const crumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.006 * S, 0.044 * S, 0.002 * S, 1, 2.2));
  const crumbTab = makeMesh('crumb_tray_pull', crumbTabGeo, matDark);
  crumbTab.position.set(-0.015 * S, 0, 0);
  crumbPivot.add(crumbTab);
  crumbTabGeo.dispose();

  const backWallZ = -L.bodyD * 0.5 * (1 - (1 - L.taper) * 0.52);
  const ventPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW * 0.56, 0.056 * S, 0.014 * S, 0.008 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' }));
  const ventPanel = markNamedPart(makeMesh('rear_vent_panel', ventPanelGeo, matChrome));
  ventPanel.position.set(0, L.bodyMidY + 0.014 * S, backWallZ - 0.002 * S);
  animGroup.add(ventPanel);
  ventPanelGeo.dispose();

  const slatGeo = makeRoundedBox(L.bodyW * 0.46, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.0);
  for (const [vIdx, vy] of [-0.014 * S, 0, 0.014 * S].entries()) {
    const slat = makeMesh(`rear_vent_slat_${vIdx + 1}`, slatGeo, matDark, false);
    slat.position.set(0, L.bodyMidY + 0.014 * S + vy, backWallZ - 0.007 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('220-240V · 850W · 50Hz', w * 0.5, h * 0.36, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('MODEL DT-200 · SAFE', w * 0.5, h * 0.70, w - 24);
  }, { width: 256, height: 80, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('rear_spec_plate', bodyMesh, matSpecDecal, [0.095 * S, 0.032 * S], {
    face: '-z',
    offsetUV: [0, -0.044 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Braided Power Cord Grommet & Short Rear-Left Cord Stub
  const grommetGeo = makeLatheProfile(
    [[0, 0], [0.011 * S, 0], [0.010 * S, 0.008 * S], [0.0065 * S, 0.022 * S], [0, 0.022 * S]],
    12
  );
  const grommet = makeMesh('power_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(-L.bodyW * 0.30, L.footH + L.skirtH + 0.016 * S, backWallZ + 0.004 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [-L.bodyW * 0.30, L.footH + L.skirtH + 0.016 * S, backWallZ - 0.014 * S],
    [-L.bodyW * 0.30, L.footH + 0.012 * S, backWallZ - 0.042 * S],
    [-L.bodyW * 0.20, L.rCord, backWallZ - 0.056 * S],
    [-L.bodyW * 0.08, L.rCord, backWallZ - 0.044 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 14, 8, { capEnds: true });
  const cordMesh = makeMesh('power_cord_stub', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 7. Optional Chrome Bun-Warming Rack (Structure Knob)
  if (hasWarmingRack) {
    const rackW = L.topW * 0.78;
    const rackD = L.topD * 0.68;
    const rackY = L.slotRimTopY + 0.046 * S;
    const railGeo = makeTaperedTube(
      [[-rackW * 0.5, rackY, 0], [0, rackY, 0], [rackW * 0.5, rackY, 0]],
      L.rWire, 10, 8, { capEnds: true }
    );
    for (const [rIdx, rz] of [-rackD * 0.42, 0, rackD * 0.42].entries()) {
      const rail = makeMesh(`warming_rack_rail_${rIdx + 1}`, railGeo, matChrome);
      rail.position.set(0, 0, rz);
      animGroup.add(rail);
    }
    railGeo.dispose();

    const endLoopPts = [
      [0, L.crownTopY - 0.004 * S, -rackD * 0.42],
      [0, rackY, -rackD * 0.42],
      [0, rackY, 0],
      [0, rackY, rackD * 0.42],
      [0, L.crownTopY - 0.004 * S, rackD * 0.42]
    ];
    const endLoopGeo = makeTaperedTube(endLoopPts, L.rWire * 1.05, 16, 8, { capEnds: true });
    for (const sx of [-1, 1]) {
      const loop = markNamedPart(makeMesh(`warming_rack_leg_${sx > 0 ? 'r' : 'l'}`, endLoopGeo, matChrome));
      loop.position.set(sx * rackW * 0.46, 0, 0);
      animGroup.add(loop);
    }
    endLoopGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('slot_1', leverOffset, [0, toastTopOffsetFromLever - sliceH * 0.25, L.slotSpacingZ * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', leverOffset, [0, toastTopOffsetFromLever - sliceH * 0.25, -L.slotSpacingZ * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasWarmingRack ? (L.slotRimTopY + 0.048 * S) : L.slotRimTopY, 0], [0, 0, 0], {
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