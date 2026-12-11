// Asset: scale_bathroom_digital | Pack: interior | OpenPoly3D V1.0 Recipe
// Modern smart digital bathroom scale with tempered glass deck, backlit LCD readout, and optional ITO bio-impedance electrodes.
// Rig: static_diorama | Pivot: bottom-center | Align: auto-bottom

export const meta = {
  id: 'scale_bathroom_digital',
  name: 'Digital Bathroom Scale',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'digital_readout', 'customizable_colorway'],
  sceneTags: ['bathroom', 'scale', 'digital', 'smart_home', 'interior', 'wellness'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the weighing platform for stepping or placing small bathroom props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_pearl',
      options: ['nordic_pearl', 'obsidian_pro', 'spa_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    platformWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.40,
      step: 0.02
    },
    hasBioElectrodes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerBumpers: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Smart Scale',
      values: { colorway: 'nordic_pearl', accentColor: '', platformWidth: 0.34, hasBioElectrodes: true, hasCornerBumpers: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Scale',
      values: { colorway: 'spa_sage', accentColor: '', platformWidth: 0.28, hasBioElectrodes: false, hasCornerBumpers: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Gym Body Analyzer',
      values: { colorway: 'obsidian_pro', accentColor: '', platformWidth: 0.40, hasBioElectrodes: true, hasCornerBumpers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Backlit Night Smart Scale',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', platformWidth: 0.36, hasBioElectrodes: true, hasCornerBumpers: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Protected Spa Scale',
      values: { colorway: 'spa_sage', accentColor: '#FF9E2C', platformWidth: 0.32, hasBioElectrodes: false, hasCornerBumpers: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bathroom_vanity_mirror',
    'ceramic_soap_dispenser',
    'folded_spa_towel_stack',
    'woven_laundry_hamper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_pearl', 'obsidian_pro', 'spa_sage'], 'nordic_pearl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const platformWidth = clamp(options.platformWidth, 0.28, 0.40, 0.34);
  const hasBioElectrodes = options.hasBioElectrodes !== undefined ? Boolean(options.hasBioElectrodes) : true;
  const hasCornerBumpers = Boolean(options.hasCornerBumpers);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, platformWidth, hasBioElectrodes, hasCornerBumpers, nightMode, scale: scaleVal
  });

  const PALETTES = {
    nordic_pearl: { deck: '#EEF3F7', chassis: '#D4DCE4', metal: '#B8C4D0', rubber: '#3A414A', bezel: '#1D222A', glow: '#00E5FF' },
    obsidian_pro: { deck: '#242932', chassis: '#343B46', metal: '#C6CED8', rubber: '#1C2026', bezel: '#12151B', glow: '#00E5FF' },
    spa_sage:     { deck: '#DDE7DF', chassis: '#B9C8BD', metal: '#D4A24C', rubber: '#444F48', bezel: '#222A25', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_pearl;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const bodyW = platformWidth * S;
  const bodyD = platformWidth * 0.96 * S;
  const footH = 0.012 * S;
  const chassisH = 0.018 * S;
  const trimH = 0.007 * S;
  const deckH = 0.013 * S;
  const deckW = bodyW * 0.985;
  const deckD = bodyD * 0.985;
  const chassisY = footH + chassisH * 0.5;
  const trimY = footH + chassisH + trimH * 0.35;
  const deckY = footH + chassisH + trimH * 0.65 + deckH * 0.5;
  const deckTopY = deckY + deckH * 0.5;
  const dispW = bodyW * 0.38;
  const dispH = 0.008 * S;
  const dispD = bodyD * 0.19;
  const dispZ = bodyD * 0.31;
  const rFootBot = 0.022 * S;
  const rFootTop = 0.018 * S;
  const rEmblem = 0.024 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, chassisH, trimH, deckH, deckW, deckD,
    chassisY, trimY, deckY, deckTopY, dispW, dispH, dispD, dispZ,
    rFootBot, rFootTop, rEmblem
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.35, 2.65, 2.55);

  const matDeck = makeMat('mat_scale_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
  });
  const matChassis = makeMat('mat_scale_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.62, metalness: 0.04, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_scale_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_scale_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBezel = makeMat('mat_scale_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.42, metalness: 0.08
  });
  const matGlow = makeMat('mat_scale_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_scale_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('BT · AUTO', 28, 44, 180);
    ctx2d.fillText('BAT 94%', w - 148, 44, 120);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 112px monospace';
    ctx2d.fillText('64.8', 36, 162, 310);

    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('kg', 376, 158, 96);

    ctx2d.fillStyle = '#1E2A3A';
    ctx2d.fillRect(28, 196, w - 56, 34);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(34, 202, (w - 68) * 0.56, 22);
    ctx2d.fillStyle = '#D8E6F2';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('BMI 21.4   FAT 18.2%', 44, 220, w - 88);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.04, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matRearDecal = makeCanvasDecal('mat_scale_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FA0B2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SMART SCALE · MAX 180KG', 18, 28, w - 36);
    ctx2d.fillStyle = '#9BAAB8';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('USB-C 5V · IPX4 · UNIT', 18, 50, w - 36);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.18, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_pearl;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scale_deck) matByName.mat_scale_deck.color.set(p.deck);
    if (matByName.mat_scale_chassis) matByName.mat_scale_chassis.color.set(p.chassis);
    if (matByName.mat_scale_metal) matByName.mat_scale_metal.color.set(p.metal);
    if (matByName.mat_scale_rubber) matByName.mat_scale_rubber.color.set(p.rubber);
    if (matByName.mat_scale_bezel) matByName.mat_scale_bezel.color.set(p.bezel);
    if (matByName.mat_scale_glow) {
      matByName.mat_scale_glow.color.set(g);
      setDayEmissive(matByName.mat_scale_glow, g, 0.24);
      setNightEmissive(matByName.mat_scale_glow, g, 1.45);
    }
    if (matByName.mat_scale_display_decal) {
      setDayEmissive(matByName.mat_scale_display_decal, g, 0.30);
      setNightEmissive(matByName.mat_scale_display_decal, g, 1.40);
    }
  });

  // Primary Massing: Lower chassis, brushed perimeter collar, tempered glass deck, underside structural pan
  const chassisGeo = makeRoundedBox(L.bodyW * 0.94, L.chassisH, L.bodyD * 0.94, 0.022 * S, {
    segments: 3, smoothness: smoothVal, taper: 1.05
  });
  const chassisMesh = markNamedPart(makeMesh('scale_chassis_base', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.chassisY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const trimCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.trimH, L.bodyD, 0.024 * S, 3, smoothVal));
  const trimCollar = markNamedPart(makeMesh('scale_mid_collar', trimCollarGeo, matMetal));
  trimCollar.position.set(0, L.trimY, 0);
  animGroup.add(trimCollar);
  trimCollarGeo.dispose();

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.026 * S, 3, 2.60);
  const deckMesh = markNamedPart(makeMesh('scale_glass_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const underPanGeo = makeRecessedPanel(L.bodyW * 0.76, 0.008 * S, L.bodyD * 0.76, 0.020 * S, 0.004 * S, 0.003 * S, { upAxis: '-y' });
  const underPan = makeMesh('scale_under_plinth', underPanGeo, matBezel);
  underPan.position.set(0, L.footH + 0.002 * S, 0);
  animGroup.add(underPan);
  underPanGeo.dispose();

  // Secondary Massing: 4 sculpted rubber load-cell feet + metallic load-cell collars
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFootBot * 0.88, 0],
    [L.rFootBot, 0.003 * S],
    [L.rFootBot * 0.92, L.footH * 0.65],
    [L.rFootTop, L.footH + 0.005 * S],
    [0, L.footH + 0.005 * S]
  ], 14);
  const footRingGeo = makeLatheProfile([
    [0, L.footH * 0.45],
    [L.rFootTop * 1.14, L.footH * 0.45],
    [L.rFootTop * 1.14, L.footH + 0.002 * S],
    [0, L.footH + 0.002 * S]
  ], 14);

  const footOffX = L.bodyW * 0.34;
  const footOffZ = L.bodyD * 0.34;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = markNamedPart(makeMesh(`scale_foot_${tag}`, footGeo, matRubber));
      foot.position.set(sx * footOffX, 0, sz * footOffZ);
      const ring = makeMesh(`scale_foot_ring_${tag}`, footRingGeo, matMetal);
      ring.position.set(sx * footOffX, 0, sz * footOffZ);
      animGroup.add(foot, ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // Recessed Digital Display Bezel & Backlit LCD Readout (+Y top-front)
  const bezelGeo = makeRecessedPanel(L.dispW, L.dispH, L.dispD, 0.011 * S, 0.004 * S, 0.003 * S, { upAxis: '+y' });
  const bezelMesh = markNamedPart(makeMesh('scale_display_bezel', bezelGeo, matBezel));
  bezelMesh.position.set(0, L.deckTopY - 0.001 * S, L.dispZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenGeo = makeRoundedBox(L.dispW - 0.020 * S, 0.004 * S, L.dispD - 0.020 * S, 0.002 * S, 1, 2.5);
  const screenMesh = markNamedPart(makeMesh('scale_display_screen', screenGeo, matBezel));
  screenMesh.position.set(0, L.deckTopY + 0.0005 * S, L.dispZ);
  animGroup.add(screenMesh);
  screenGeo.dispose();

  mountSurfaceDecal('scale_display_readout', screenMesh, matDisplayDecal, [L.dispW - 0.024 * S, L.dispD - 0.024 * S], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // Front Status LED Bar & Side Alignment Chevrons
  const statusBarGeo = makeRoundedBox(L.bodyW * 0.24, 0.004 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  const statusBar = markNamedPart(makeMesh('scale_front_status_bar', statusBarGeo, matGlow, false));
  statusBar.position.set(0, L.trimY, L.bodyD * 0.5 + 0.001 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  const chevronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.004 * S, L.bodyD * 0.16, 0.002 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const chevron = makeMesh(`scale_align_bar_${sx > 0 ? 'l' : 'r'}`, chevronGeo, matMetal);
    chevron.position.set(sx * (L.deckW * 0.43), L.deckTopY + 0.0008 * S, 0);
    animGroup.add(chevron);
  }
  chevronGeo.dispose();

  // Rear Service Edge (-Z face): Unit toggle button, USB-C port, charge LED, spec badge
  const rearZ = -L.bodyD * 0.5;
  const unitBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.008 * S, 0.012 * S, 0.003 * S, 2, 2.5));
  const unitBtn = markNamedPart(makeMesh('scale_rear_unit_btn', unitBtnGeo, matMetal));
  unitBtn.position.set(L.bodyW * 0.24, L.chassisY + 0.002 * S, rearZ + 0.005 * S);
  animGroup.add(unitBtn);
  unitBtnGeo.dispose();

  const usbBezelGeo = makeRecessedPanel(0.026 * S, 0.010 * S, 0.010 * S, 0.003 * S, 0.005 * S, 0.002 * S, { face: '-z' });
  const usbBezel = markNamedPart(makeMesh('scale_rear_usb_port', usbBezelGeo, matBezel));
  usbBezel.position.set(-L.bodyW * 0.22, L.chassisY + 0.002 * S, rearZ + 0.007 * S);
  animGroup.add(usbBezel);
  usbBezelGeo.dispose();

  const usbTongueGeo = makeRoundedBox(0.012 * S, 0.0025 * S, 0.006 * S, 0.001 * S, 1, 2.4);
  const usbTongue = makeMesh('scale_rear_usb_tongue', usbTongueGeo, matMetal);
  usbTongue.position.set(-L.bodyW * 0.22, L.chassisY + 0.002 * S, rearZ + 0.006 * S);
  animGroup.add(usbTongue);
  usbTongueGeo.dispose();

  const rearLedGeo = makeRoundedBox(0.008 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const rearLed = makeMesh('scale_rear_led_pip', rearLedGeo, matGlow, false);
  rearLed.position.set(-L.bodyW * 0.14, L.chassisY + 0.002 * S, rearZ + 0.006 * S);
  animGroup.add(rearLed);
  rearLedGeo.dispose();

  const specPlateGeo = makeRoundedBox(L.bodyW * 0.30, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const specPlate = markNamedPart(makeMesh('scale_rear_spec_plate', specPlateGeo, matBezel));
  specPlate.position.set(0.01 * S, L.chassisY + 0.002 * S, rearZ + 0.007 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('scale_rear_spec_decal', specPlate, matRearDecal, [L.bodyW * 0.27, 0.009 * S], {
    face: '-z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // Optional Structure 1: ITO Bio-Impedance Electrodes + Conductive Traces + Center Sensor Emblem
  if (hasBioElectrodes) {
    const elecW = L.deckW * 0.28;
    const elecD = L.deckD * 0.24;
    const elecGeo = bakeConvexEdgeHighlight(makeRoundedBox(elecW, 0.005 * S, elecD, 0.012 * S, 2, 2.55));
    const traceGeo = makeRoundedBox(L.deckW * 0.10, 0.004 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    const elecOffX = L.deckW * 0.25;
    const elecOffZF = L.deckD * 0.05;
    const elecOffZB = -L.deckD * 0.25;

    for (const sx of [-1, 1]) {
      for (const [zTag, ez] of [['f', elecOffZF], ['b', elecOffZB]]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${zTag}`;
        const pad = markNamedPart(makeMesh(`scale_electrode_${tag}`, elecGeo, matMetal));
        pad.position.set(sx * elecOffX, L.deckTopY + 0.0008 * S, ez);
        animGroup.add(pad);

        const trace = makeMesh(`scale_trace_${tag}`, traceGeo, matMetal);
        trace.position.set(sx * (elecOffX * 0.48), L.deckTopY + 0.0005 * S, (ez - L.deckD * 0.10) * 0.5);
        trace.rotation.y = sx * (zTag === 'f' ? 0.42 : -0.42);
        animGroup.add(trace);
      }
    }
    elecGeo.dispose();
    traceGeo.dispose();

    const emblemGeo = makeLatheProfile([
      [0, 0],
      [L.rEmblem, 0],
      [L.rEmblem * 0.92, 0.004 * S],
      [0, 0.0045 * S]
    ], 16);
    const emblem = markNamedPart(makeMesh('scale_center_emblem', emblemGeo, matMetal));
    emblem.position.set(0, L.deckTopY - 0.001 * S, -L.deckD * 0.10);
    animGroup.add(emblem);
    emblemGeo.dispose();
  }

  // Optional Structure 2: Soft-Touch Protective Corner Bumpers
  if (hasCornerBumpers) {
    const bumperGeo = makeRoundedBox(0.052 * S, L.chassisH + L.trimH + L.deckH * 0.72, 0.052 * S, 0.016 * S, 2, 2.55);
    const bOffX = L.bodyW * 0.5 - 0.016 * S;
    const bOffZ = L.bodyD * 0.5 - 0.016 * S;
    const bY = L.footH + (L.chassisH + L.trimH + L.deckH * 0.72) * 0.5;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bumper = markNamedPart(makeMesh(`scale_bumper_${tag}`, bumperGeo, matRubber));
        bumper.position.set(sx * bOffX, bY, sz * bOffZ);
        animGroup.add(bumper);
      }
    }
    bumperGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_scale_body',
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