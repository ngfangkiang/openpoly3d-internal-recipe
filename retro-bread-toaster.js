// Asset: retro_bread_toaster | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_bread_toaster',
  name: 'Retro Bread Toaster',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_appliance', 'toast_carriage_lever', 'customizable_colorway'],
  sceneTags: ['retro', 'kitchen', 'appliance', 'toaster', 'bread', 'breakfast', 'prop', 'countertop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front bread slot carriage anchor for toast slices or breakfast pickups',
    slot_2: 'Rear bread slot carriage anchor for toast slices or breakfast pickups',
    top_stack: 'Top chrome deck center for stacking small kitchen props or warming racks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_chrome',
      options: ['mint_chrome', 'cherry_diner', 'buttercream_brass']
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
    hasBreadSlices: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Retro 2-Slice',
      values: { colorway: 'mint_chrome', accentColor: '', slotCount: '2_slot', hasBreadSlices: true, leverDown: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Diner',
      values: { colorway: 'cherry_diner', accentColor: '', slotCount: '2_slot', hasBreadSlices: false, leverDown: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Family 4-Slice Feast',
      values: { colorway: 'buttercream_brass', accentColor: '', slotCount: '4_slot', hasBreadSlices: true, leverDown: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Toasting',
      values: { colorway: 'cherry_diner', accentColor: '#FF6B2B', slotCount: '2_slot', hasBreadSlices: true, leverDown: 0.9, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide 4-Slice Empty',
      values: { colorway: 'mint_chrome', accentColor: '#00E5FF', slotCount: '4_slot', hasBreadSlices: false, leverDown: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_electric_kettle',
    'butter_dish_and_knife',
    'vintage_coffee_maker',
    'ceramic_breakfast_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_chrome', 'cherry_diner', 'buttercream_brass'], 'mint_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slotCount = pick(options.slotCount, ['2_slot', '4_slot'], '2_slot');
  const hasBreadSlices = options.hasBreadSlices !== undefined ? Boolean(options.hasBreadSlices) : true;
  const leverDown = clamp(options.leverDown, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, slotCount, hasBreadSlices, leverDown, nightMode, scale: scaleVal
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
    mint_chrome:       { enamel: '#7FD1B9', chrome: '#D6DFE8', base: '#2D343E', led: '#00E5FF', crust: '#A6632E', crumb: '#E8BC74', butter: '#FFE27A' },
    cherry_diner:      { enamel: '#C93B4B', chrome: '#DCE4EC', base: '#2B2F38', led: '#FF9E2C', crust: '#9E5824', crumb: '#E5B268', butter: '#FFE584' },
    buttercream_brass: { enamel: '#F3E5C8', chrome: '#D8B162', base: '#3B342E', led: '#FF6B2B', crust: '#A86630', crumb: '#ECC480', butter: '#FFDF6E' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_chrome;
  const ledHex = resolveHex(accentColor, pal.led);
  const isToasting = leverDown > 0.25;

  const S = scaleVal;
  const isFourSlot = slotCount === '4_slot';
  const bodyW = (isFourSlot ? 0.56 : 0.38) * S;
  const bodyH = 0.23 * S;
  const bodyD = 0.24 * S;
  const footH = 0.020 * S;
  const plinthH = 0.028 * S;
  const bodyBaseY = footH + plinthH;
  const topDeckY = bodyBaseY + bodyH;
  const slotWellH = 0.145 * S;
  const slotW = (isFourSlot ? 0.195 : 0.245) * S;
  const slotD = 0.048 * S;
  const slotZOff = 0.046 * S;
  const slotXOff = isFourSlot ? 0.122 * S : 0;
  const leverPivotY = bodyBaseY + bodyH * 0.68;
  const leverTravel = 0.058 * S;
  const crumbTravel = 0.12 * S;
  const rFoot = 0.024 * S;
  const rDial = 0.032 * S;
  const rKnob = 0.020 * S;
  const rBtn = 0.013 * S;
  const rLed = 0.008 * S;
  const rCord = 0.007 * S;

  const L = strictLayout({
    S, isFourSlot, bodyW, bodyH, bodyD, footH, plinthH, bodyBaseY, topDeckY,
    slotWellH, slotW, slotD, slotZOff, slotXOff, leverPivotY, leverTravel, crumbTravel,
    rFoot, rDial, rKnob, rBtn, rLed, rCord
  });

  const matEnamel = makeMat('mat_toaster_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.36,
    metalness: 0.06,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18
  });
  const matChrome = makeMat('mat_toaster_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBase = makeMat('mat_toaster_base', 'secondary_trim', {
    color: pal.base,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCrust = makeMat('mat_bread_crust', 'wood_natural', {
    color: pal.crust,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cork'
  });
  const matCrumb = makeMat('mat_bread_crumb', 'organic_skin', {
    color: pal.crumb,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matButter = makeMat('mat_butter_pat', 'cloth_accent', {
    color: pal.butter,
    roughness: 0.32,
    metalness: 0.02
  });
  const matLed = makeMat('mat_toaster_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.65 : (isToasting ? 0.95 : 0.22),
    dayEmissive: ledHex,
    dayEmissiveIntensity: isToasting ? 0.95 : 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matCoil = makeMat('mat_toaster_coil', 'emissive_core', {
    color: '#FF5A1F',
    roughness: 0.24,
    metalness: 0.32,
    emissive: '#FF5A1F',
    emissiveIntensity: nightMode ? (isToasting ? 2.1 : 0.55) : (isToasting ? 1.45 : 0.08),
    dayEmissive: '#FF5A1F',
    dayEmissiveIntensity: isToasting ? 1.45 : 0.08,
    nightEmissive: '#FF6B2B',
    nightEmissiveIntensity: isToasting ? 2.1 : 0.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_chrome;
    const activeToast = Number(applied.leverDown || 0) > 0.25;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_toaster_enamel) matByName.mat_toaster_enamel.color.set(p.enamel);
    if (matByName.mat_toaster_chrome) matByName.mat_toaster_chrome.color.set(p.chrome);
    if (matByName.mat_toaster_base) matByName.mat_toaster_base.color.set(p.base);
    if (matByName.mat_bread_crust) matByName.mat_bread_crust.color.set(p.crust);
    if (matByName.mat_bread_crumb) matByName.mat_bread_crumb.color.set(p.crumb);
    if (matByName.mat_butter_pat) matByName.mat_butter_pat.color.set(p.butter);
    if (matByName.mat_toaster_led) {
      matByName.mat_toaster_led.color.set(lHex);
      setDayEmissive(matByName.mat_toaster_led, lHex, activeToast ? 0.95 : 0.22);
      setNightEmissive(matByName.mat_toaster_led, lHex, 1.65);
    }
    if (matByName.mat_toaster_coil) {
      setDayEmissive(matByName.mat_toaster_coil, '#FF5A1F', activeToast ? 1.45 : 0.08);
      setNightEmissive(matByName.mat_toaster_coil, '#FF6B2B', activeToast ? 2.1 : 0.55);
    }
  });

  // 1. Primary Massing: Rounded Enamel Housing, Chrome Plinth Skirt & 4 Watertight Feet
  const bodyGeo = makeRoundedBox(
    L.bodyW, L.bodyH, L.bodyD, 0.044 * S,
    { segments: 3, smoothness: roleProfile.smoothness || 2.35, taper: 0.93, taperAnchor: 'bottom' }
  );
  const bodyMesh = markNamedPart(makeMesh('toaster_body', bodyGeo, matEnamel));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.018 * S, L.plinthH, L.bodyD + 0.018 * S, 0.014 * S, 2, 2.5
  ));
  const plinthMesh = markNamedPart(makeMesh('toaster_plinth', plinthGeo, matChrome));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH * 0.85],
    [L.rFoot * 0.72, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`toaster_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBase);
      foot.position.set(
        sx * (L.bodyW * 0.5 - 0.052 * S),
        0,
        sz * (L.bodyD * 0.5 - 0.048 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Secondary Trim: Front/Rear Chrome Speed-Stripes, Top Deck Plate & Recessed Bread Slots
  const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.86, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  for (const [sTag, sz] of [['front', 1], ['rear', -1]]) {
    for (const [bIdx, yFrac] of [[1, 0.24], [2, 0.34]]) {
      const stripe = makeMesh(`chrome_stripe_${sTag}_${bIdx}`, stripeGeo, matChrome);
      stripe.position.set(0, L.bodyBaseY + L.bodyH * yFrac, sz * (L.bodyD * 0.5 + 0.002 * S));
      animGroup.add(stripe);
    }
  }
  stripeGeo.dispose();

  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 0.86, 0.018 * S, L.bodyD * 0.82, 0.012 * S, 2, 2.5
  ));
  const topDeck = markNamedPart(makeMesh('toaster_top_deck', topDeckGeo, matChrome));
  topDeck.position.set(0, L.topDeckY + 0.004 * S, 0);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  const slotXList = L.isFourSlot ? [-L.slotXOff, L.slotXOff] : [0];
  const slotZList = [L.slotZOff, -L.slotZOff];
  const slotWellGeo = makeRecessedPanel(L.slotW, L.slotWellH, L.slotD, 0.009 * S, L.slotWellH * 0.84, 0.004 * S, { upAxis: '+y' });
  const coilGeo = makeRoundedBox(L.slotW * 0.78, 0.010 * S, 0.005 * S, 0.002 * S, 1, 2.2);

  let slotIdx = 0;
  for (const sxPos of slotXList) {
    for (const szPos of slotZList) {
      slotIdx += 1;
      const well = makeMesh(`bread_slot_well_${slotIdx}`, slotWellGeo, matBase);
      well.position.set(sxPos, L.topDeckY + 0.015 * S - L.slotWellH * 0.5, szPos);
      animGroup.add(well);

      for (const [cSide, cz] of [['f', 1], ['b', -1]]) {
        const coil = makeMesh(`heating_coil_${slotIdx}_${cSide}`, coilGeo, matCoil, false);
        coil.position.set(sxPos, L.topDeckY - 0.030 * S, szPos + cz * (L.slotD * 0.34));
        animGroup.add(coil);
      }
    }
  }
  slotWellGeo.dispose();
  coilGeo.dispose();

  // 3. Interactive Mechanism 1: Toast Carriage Lever & Bread Slices (prismatic_slide on Y)
  const trackGeo = makeRecessedPanel(0.022 * S, 0.125 * S, 0.044 * S, 0.008 * S, 0.014 * S, 0.004 * S, { upAxis: '+x' });
  const leverTrack = markNamedPart(makeMesh('lever_track_plate', trackGeo, matChrome));
  leverTrack.position.set(L.bodyW * 0.5 + 0.002 * S, L.bodyBaseY + L.bodyH * 0.56, 0);
  animGroup.add(leverTrack);
  trackGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5, L.leverPivotY, 0], {
    role: 'lever_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.leverTravel, 0] },
    defaultOpenRatio: leverDown
  }));
  const leverSlideOffset = makeOffsetGroup(leverPivot, 'lever_slide_offset', { pos: [0, -leverDown * L.leverTravel, 0] });

  const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const leverStem = makeMesh('lever_stem', stemGeo, matChrome);
  leverStem.position.set(0.018 * S, 0, 0);
  leverSlideOffset.add(leverStem);
  stemGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.55, 0],
    [L.rKnob * 0.96, L.rKnob * 0.38],
    [L.rKnob, L.rKnob * 0.92],
    [L.rKnob * 0.72, L.rKnob * 1.48],
    [0, L.rKnob * 1.62]
  ], 14);
  const leverKnob = markNamedPart(makeMesh('lever_knob', knobGeo, matChrome));
  leverKnob.rotation.z = -Math.PI * 0.5;
  leverKnob.position.set(0.036 * S, 0, 0);
  leverSlideOffset.add(leverKnob);
  knobGeo.dispose();

  if (hasBreadSlices) {
    const bw = L.slotW * 0.78;
    const bh = 0.132 * S;
    const breadPts = [
      [-bw * 0.44, -bh * 0.50],
      [bw * 0.44, -bh * 0.50],
      [bw * 0.46, bh * 0.16],
      [bw * 0.52, bh * 0.32],
      [bw * 0.36, bh * 0.48],
      [0, bh * 0.52],
      [-bw * 0.36, bh * 0.48],
      [-bw * 0.52, bh * 0.32],
      [-bw * 0.46, bh * 0.16]
    ];
    const crustGeo = makeBeveledExtrude(breadPts, 0.022 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    });
    const crumbPts = breadPts.map(([px, py]) => [px * 0.84, py * 0.84]);
    const crumbGeo = makeBeveledExtrude(crumbPts, 0.028 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    });

    const breadWorldY = L.topDeckY + 0.014 * S;
    let bIdx = 0;
    for (const sxPos of slotXList) {
      for (const szPos of slotZList) {
        bIdx += 1;
        const localX = sxPos - L.bodyW * 0.5;
        const localY = breadWorldY - L.leverPivotY;

        const crustMesh = markNamedPart(makeMesh(`toast_crust_${bIdx}`, crustGeo, matCrust));
        crustMesh.position.set(localX, localY, szPos);
        leverSlideOffset.add(crustMesh);

        const crumbMesh = makeMesh(`toast_crumb_${bIdx}`, crumbGeo, matCrumb);
        crumbMesh.position.set(localX, localY, szPos);
        leverSlideOffset.add(crumbMesh);

        // Hero Asymmetry: Melting Butter Pat on Front-Left Toast Slice
        if (bIdx === 1) {
          const butterGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.034 * S, 0.004 * S, 2, 2.4);
          const butterMesh = markNamedPart(makeMesh('toast_butter_pat', butterGeo, matButter));
          butterMesh.position.set(localX + 0.012 * S, localY + bh * 0.24, szPos + 0.016 * S);
          butterMesh.rotation.set(0.18, 0.28, -0.14);
          leverSlideOffset.add(butterMesh);
          butterGeo.dispose();
        }
      }
    }
    crustGeo.dispose();
    crumbGeo.dispose();
  }

  // 4. Interactive Mechanism 2: Browning Control Dial, Buttons & Glowing LED (+X End)
  const dialPosY = L.bodyBaseY + L.bodyH * 0.28;
  const dialPosZ = L.bodyD * 0.23;

  const dialBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.16, 0],
    [L.rDial * 1.12, 0.010 * S],
    [L.rDial * 0.98, 0.012 * S],
    [0, 0.012 * S]
  ], 18);
  const dialBezel = markNamedPart(makeMesh('browning_dial_plate', dialBezelGeo, matChrome));
  dialBezel.rotation.z = -Math.PI * 0.5;
  dialBezel.position.set(L.bodyW * 0.5 - 0.002 * S, dialPosY, dialPosZ);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_toaster_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#333A45';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let n = 1; n <= 6; n++) {
      const ang = (-135 + (n - 1) * 54) * (Math.PI / 180) - Math.PI * 0.5;
      const rx = w * 0.5 + Math.cos(ang) * w * 0.32;
      const ry = h * 0.5 + Math.sin(ang) * h * 0.32;
      ctx2d.fillText(String(n), rx, ry, 28);
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.05 });
  mountSurfaceDecal('dial_scale_decal', dialBezel, matDialDecal, [L.rDial * 1.92, L.rDial * 1.92], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.bodyW * 0.5 + 0.011 * S, dialPosY, dialPosZ], {
    role: 'control_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-135, 135] }
  }));
  const dialKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 0.56, 0],
    [L.rDial * 0.52, 0.016 * S],
    [L.rDial * 0.42, 0.020 * S],
    [0, 0.020 * S]
  ], 16);
  const dialKnob = makeMesh('browning_dial_knob', dialKnobGeo, matChrome);
  dialKnob.rotation.z = -Math.PI * 0.5;
  dialPivot.add(dialKnob);
  dialKnobGeo.dispose();

  const dialFinGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.007 * S, 0.002 * S, 1, 2.2);
  const dialFin = makeMesh('browning_dial_pointer', dialFinGeo, matBase);
  dialFin.position.set(0.012 * S, 0.006 * S, 0);
  dialPivot.add(dialFin);
  dialFinGeo.dispose();

  // Tactile Buttons & Status LED (-Z side of +X Control End)
  const btnGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn, 0],
    [L.rBtn * 0.94, 0.012 * S],
    [L.rBtn * 0.78, 0.015 * S],
    [0, 0.015 * S]
  ], 14);
  for (const [bName, byOff] of [['btn_cancel', 0.022 * S], ['btn_defrost', -0.020 * S]]) {
    const btn = makeMesh(bName, btnGeo, matChrome);
    btn.rotation.z = -Math.PI * 0.5;
    btn.position.set(L.bodyW * 0.5 - 0.002 * S, dialPosY + byOff, -L.bodyD * 0.24);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledGeo = makeLatheProfile([
    [0, 0],
    [L.rLed, 0],
    [L.rLed * 0.92, 0.008 * S],
    [0, 0.011 * S]
  ], 12);
  const ledMesh = markNamedPart(makeMesh('status_led_indicator', ledGeo, matLed, false));
  ledMesh.rotation.z = -Math.PI * 0.5;
  ledMesh.position.set(L.bodyW * 0.5 - 0.001 * S, L.bodyBaseY + L.bodyH * 0.62, -L.bodyD * 0.24);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 5. Interactive Mechanism 3: Slide-Out Crumb Tray (-X End)
  const crumbPivot = markNamedPart(mountPivotAtLocal('drawer_crumb_pivot', animGroup, [-L.bodyW * 0.5, L.bodyBaseY + 0.018 * S, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.crumbTravel, 0] },
    defaultOpenRatio: 0
  }));
  const crumbFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, L.bodyD * 0.68, 0.005 * S, 1, 2.4));
  const crumbFace = makeMesh('crumb_tray_face', crumbFaceGeo, matChrome);
  crumbFace.position.set(-0.004 * S, 0, 0);
  crumbPivot.add(crumbFace);
  crumbFaceGeo.dispose();

  const crumbPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.010 * S, 0.056 * S, 0.003 * S, 1, 2.4));
  const crumbPull = makeMesh('crumb_tray_pull', crumbPullGeo, matBase);
  crumbPull.position.set(-0.014 * S, 0, 0);
  crumbPivot.add(crumbPull);
  crumbPullGeo.dispose();

  // 6. Back-3/4 Polish: Rear Louvers, Power Cord Grommet & Front/Rear Brand Decals
  const louverGeo = makeRoundedBox(L.bodyW * 0.56, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matBase);
    louver.position.set(0, L.bodyBaseY + L.bodyH * (0.58 + li * 0.09), -L.bodyD * 0.5 + 0.002 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.bodyW * 0.28, L.bodyBaseY + 0.028 * S, -L.bodyD * 0.46],
    [-L.bodyW * 0.28, L.bodyBaseY + 0.022 * S, -L.bodyD * 0.58],
    [-L.bodyW * 0.16, L.footH * 0.65, -L.bodyD * 0.66],
    [-L.bodyW * 0.02, L.footH * 0.55, -L.bodyD * 0.62]
  ], L.rCord, 14, 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('power_cord_stub', cordGeo, matBase));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const matLogoDecal = makeCanvasDecal('mat_toaster_logo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7F3EA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOAST-O-MATIC', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 80, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('toaster_front_logo', bodyMesh, matLogoDecal, [0.16 * S, 0.046 * S], {
    face: '+z',
    offsetUV: [0, 0.036 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearSpec = makeCanvasDecal('mat_toaster_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D6DFE8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2D343E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2D343E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RT-58 · 240V', w * 0.5, h * 0.36, w - 24);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('950W RETRO', w * 0.5, h * 0.68, w - 24);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('toaster_rear_spec', bodyMesh, matRearSpec, [0.11 * S, 0.044 * S], {
    face: '-z',
    offsetUV: [0.06 * S, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Standard Sockets & Analytical Collider
  addSocket('slot_1', leverSlideOffset, [slotXList[0] - L.bodyW * 0.5, L.topDeckY - L.leverPivotY + 0.015 * S, L.slotZOff], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', leverSlideOffset, [slotXList[0] - L.bodyW * 0.5, L.topDeckY - L.leverPivotY + 0.015 * S, -L.slotZOff], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY + 0.014 * S, 0], [0, 0, 0], {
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