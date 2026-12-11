// Asset: police_lightbar_siren | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Dual-rotor emergency police lightbar with central acoustic siren horn, rear traffic advisor, and roof-clamp mounts.

export const meta = {
  id: 'police_lightbar_siren',
  name: 'Police Lightbar Siren',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'luminaire_signage', 'rotary_beacon', 'customizable_colorway'],
  sceneTags: ['police', 'lightbar', 'siren', 'emergency', 'beacon', 'lamp', 'patrol'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left beacon dome VFX emitter anchor for red/primary strobe flare',
    slot_2: 'Right beacon dome VFX emitter anchor for blue/secondary strobe flare',
    top_stack: 'Top center mount point above siren housing for antenna or status signifier'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_red_blue',
      options: ['metro_red_blue', 'highway_amber', 'tactical_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.92,
      max: 1.48,
      step: 0.04
    },
    hasCenterSpeaker: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrushGuard: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Patrol Lightbar',
      values: { colorway: 'metro_red_blue', accentColor: '', barWidth: 1.22, hasCenterSpeaker: true, hasBrushGuard: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slicktop Bar',
      values: { colorway: 'tactical_stealth', accentColor: '', barWidth: 0.92, hasCenterSpeaker: false, hasBrushGuard: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Interceptor Bar',
      values: { colorway: 'metro_red_blue', accentColor: '', barWidth: 1.48, hasCenterSpeaker: true, hasBrushGuard: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Code-3 Pursuit',
      values: { colorway: 'metro_red_blue', accentColor: '#00E5FF', barWidth: 1.26, hasCenterSpeaker: true, hasBrushGuard: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Highway Hazard Guard',
      values: { colorway: 'highway_amber', accentColor: '#FF9E2C', barWidth: 1.16, hasCenterSpeaker: false, hasBrushGuard: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'patrol_cruiser_sedan',
    'handheld_police_radio',
    'portable_traffic_cone',
    'emergency_road_flare'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_red_blue', 'highway_amber', 'tactical_stealth'], 'metro_red_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barWidth = clamp(options.barWidth, 0.92, 1.48, 1.22);
  const hasCenterSpeaker = options.hasCenterSpeaker !== undefined ? Boolean(options.hasCenterSpeaker) : true;
  const hasBrushGuard = options.hasBrushGuard !== undefined ? Boolean(options.hasBrushGuard) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barWidth, hasCenterSpeaker, hasBrushGuard, nightMode, scale: scaleVal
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
    metro_red_blue:   { chassis: '#2D343E', deck: '#B8C4D0', domeL: '#E63946', domeR: '#2575FC', glowL: '#FF2A44', glowR: '#00B8FF', alley: '#F5FAFF', amber: '#FF9E2C', badge: 'INTERCEPTOR' },
    highway_amber:    { chassis: '#353A42', deck: '#C8CFD8', domeL: '#FF9F1C', domeR: '#FF9F1C', glowL: '#FFB703', glowR: '#FF8800', alley: '#FFF6E5', amber: '#FF9E2C', badge: 'HIGHWAY OPS' },
    tactical_stealth: { chassis: '#1E232A', deck: '#485260', domeL: '#4B7BF5', domeR: '#D93848', glowL: '#00E5FF', glowR: '#FF3B6B', alley: '#DCEEFF', amber: '#FFAA22', badge: 'TACTICAL 09' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_red_blue;
  const glowRHex = resolveHex(accentColor, pal.glowR);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);
  const totalW = barWidth * S;
  const totalD = 0.34 * S;
  const footPadH = 0.022 * S;
  const riserH = 0.056 * S;
  const trayH = 0.046 * S;
  const deckPlateH = 0.014 * S;
  const trayBotY = footPadH + riserH;
  const deckTopY = trayBotY + trayH + deckPlateH;
  const centerW = (hasCenterSpeaker ? 0.28 : 0.22) * S;
  const domeGap = 0.016 * S;
  const domeW = Math.max(0.24 * S, (totalW - centerW - 0.08 * S) * 0.5);
  const domeD = totalD - 0.032 * S;
  const domeH = 0.145 * S;
  const beaconX = centerW * 0.5 + domeGap + domeW * 0.5;
  const speakerH = (hasCenterSpeaker ? 0.158 : 0.072) * S;
  const topMountY = deckTopY + speakerH;
  const footX = Math.min(totalW * 0.36, beaconX);
  const rSpindle = 0.036 * S;
  const rBulb = 0.024 * S;
  const rTube = 0.011 * S;
  const rBolt = 0.009 * S;
  const rCable = 0.010 * S;

  const L = strictLayout({
    S, smooth, totalW, totalD, footPadH, riserH, trayH, deckPlateH,
    trayBotY, deckTopY, centerW, domeGap, domeW, domeD, domeH,
    beaconX, speakerH, topMountY, footX, rSpindle, rBulb, rTube, rBolt, rCable
  });

  const matChassis = makeMat('mat_siren_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matDeck = makeMat('mat_siren_deck', 'metal_hardware', {
    color: pal.deck, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_siren_chrome', 'metal_hardware', {
    color: '#DDE6F0', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matChromeRotor = makeMat('mat_siren_rotor_chrome', 'metal_hardware', {
    color: '#E6EEF7', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.95, aoAxis: 'radial_y'
  });
  const matRubber = makeMat('mat_siren_rubber', 'secondary_trim', {
    color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGrillMesh = makeMat('mat_siren_grill_mesh', 'secondary_trim', {
    color: '#191D23', roughness: 0.72, metalness: 0.12, microKind: 'knurled_grip'
  });
  const matDomeL = makeMat('mat_siren_dome_l', 'glass_clear', {
    color: pal.domeL, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
  });
  const matDomeR = makeMat('mat_siren_dome_r', 'glass_clear', {
    color: pal.domeR, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
  });
  const matBeaconCoreL = makeMat('mat_siren_core_l', 'emissive_core', {
    color: pal.glowL, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
    emissive: pal.glowL, emissiveIntensity: nightMode ? 1.85 : 0.36,
    dayEmissive: pal.glowL, dayEmissiveIntensity: 0.36,
    nightEmissive: pal.glowL, nightEmissiveIntensity: 1.85
  });
  const matBeaconCoreR = makeMat('mat_siren_core_r', 'emissive_core', {
    color: glowRHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
    emissive: glowRHex, emissiveIntensity: nightMode ? 1.85 : 0.36,
    dayEmissive: glowRHex, dayEmissiveIntensity: 0.36,
    nightEmissive: glowRHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matAlleyLed = makeMat('mat_siren_alley_led', 'emissive_core', {
    color: pal.alley, roughness: 0.12, metalness: 0.06,
    emissive: pal.alley, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: pal.alley, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.alley, nightEmissiveIntensity: 1.40
  });
  const matAmberBar = makeMat('mat_siren_amber_bar', 'emissive_core', {
    color: pal.amber, roughness: 0.14, metalness: 0.06,
    emissive: pal.amber, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: pal.amber, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.amber, nightEmissiveIntensity: 1.35
  });

  const matTopBadge = makeCanvasDecal('mat_siren_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E63946';
    ctx2d.fillRect(16, 16, 36, 14);
    ctx2d.fillStyle = '#2575FC';
    ctx2d.fillRect(w - 52, 16, 36, 14);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.badge, w * 0.5, h * 0.54, w - 36);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('SERIES MK-IV // 12V DC', w * 0.5, h * 0.80, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.24 });

  const matFrontTag = makeCanvasDecal('mat_siren_front_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT 09', w * 0.5, h * 0.52, w - 20);
  }, { width: 128, height: 48, roughness: 0.32, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_red_blue;
    const gR = rHex(applied.accentColor, p.glowR);
    if (matByName.mat_siren_chassis) matByName.mat_siren_chassis.color.set(p.chassis);
    if (matByName.mat_siren_deck) matByName.mat_siren_deck.color.set(p.deck);
    if (matByName.mat_siren_dome_l) matByName.mat_siren_dome_l.color.set(p.domeL);
    if (matByName.mat_siren_dome_r) matByName.mat_siren_dome_r.color.set(p.domeR);
    if (matByName.mat_siren_core_l) {
      matByName.mat_siren_core_l.color.set(p.glowL);
      setDayEmissive(matByName.mat_siren_core_l, p.glowL, 0.36);
      setNightEmissive(matByName.mat_siren_core_l, p.glowL, 1.85);
    }
    if (matByName.mat_siren_core_r) {
      matByName.mat_siren_core_r.color.set(gR);
      setDayEmissive(matByName.mat_siren_core_r, gR, 0.36);
      setNightEmissive(matByName.mat_siren_core_r, gR, 1.85);
    }
    if (matByName.mat_siren_alley_led) {
      matByName.mat_siren_alley_led.color.set(p.alley);
      setDayEmissive(matByName.mat_siren_alley_led, p.alley, 0.22);
      setNightEmissive(matByName.mat_siren_alley_led, p.alley, 1.40);
    }
    if (matByName.mat_siren_amber_bar) {
      matByName.mat_siren_amber_bar.color.set(p.amber);
      setDayEmissive(matByName.mat_siren_amber_bar, p.amber, 0.20);
      setNightEmissive(matByName.mat_siren_amber_bar, p.amber, 1.35);
    }
  });

  // 1. Roof-Clamp Mounting Feet & Rubber Pads
  const footPadGeo = makeRoundedBox(0.15 * S, L.footPadH, L.totalD * 0.86, 0.008 * S, 2, L.smooth);
  const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.riserH + 0.012 * S, L.totalD * 0.68, 0.012 * S, 2, L.smooth, 0.88));
  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0.026 * S], [0.022 * S, 0.026 * S], [0.022 * S, -0.028 * S],
    [0.044 * S, -0.044 * S], [0.018 * S, -0.056 * S], [-0.016 * S, -0.032 * S], [-0.036 * S, -0.006 * S]
  ], 0.064 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.009 * S], [L.rBolt * 0.72, 0.014 * S], [0, 0.014 * S]
  ], 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pad = markNamedPart(makeMesh(`siren_rubber_pad_${tag}`, footPadGeo, matRubber));
    pad.position.set(sgn * L.footX, L.footPadH * 0.5, 0);
    animGroup.add(pad);

    const riser = markNamedPart(makeMesh(`siren_mount_riser_${tag}`, riserGeo, matChassis));
    riser.position.set(sgn * L.footX, L.footPadH + L.riserH * 0.5, 0);
    animGroup.add(riser);

    for (const sz of [-1, 1]) {
      const clampBracket = makeMesh(`siren_gutter_clamp_${tag}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matDeck);
      clampBracket.position.set(sgn * (L.footX + 0.055 * S), L.footPadH + 0.028 * S, sz * (L.totalD * 0.24));
      if (sgn < 0) clampBracket.rotation.y = Math.PI;
      animGroup.add(clampBracket);

      const clampBolt = makeMesh(`siren_clamp_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      clampBolt.rotation.z = -sgn * Math.PI * 0.5;
      clampBolt.position.set(sgn * (L.footX + 0.068 * S), L.footPadH + 0.038 * S, sz * (L.totalD * 0.24));
      animGroup.add(clampBolt);
    }
  }
  footPadGeo.dispose(); riserGeo.dispose(); clampGeo.dispose();

  // 2. Main Extruded Chassis Tray, Deck Plate & End Caps
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, L.trayH, L.totalD, 0.016 * S, 2, L.smooth));
  const trayMesh = markNamedPart(makeMesh('siren_chassis_tray', trayGeo, matChassis));
  trayMesh.position.set(0, L.trayBotY + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.024 * S, L.deckPlateH + 0.008 * S, L.totalD - 0.024 * S, 0.006 * S, 2, L.smooth));
  const deckMesh = markNamedPart(makeMesh('siren_upper_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.trayBotY + L.trayH + L.deckPlateH * 0.5 - 0.002 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.014 * S, L.totalD + 0.012 * S, 0.012 * S, 2, L.smooth));
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`siren_end_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matRubber);
    cap.position.set(sgn * (L.totalW * 0.5 - 0.010 * S), L.trayBotY + L.trayH * 0.5 + 0.002 * S, 0);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // Front Recessed Alley / Takedown LED Modules & Rear Traffic Advisor Bar
  const alleyBayGeo = makeRecessedPanel(0.14 * S, 0.034 * S, 0.026 * S, 0.008 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const alleyLensGeo = makeRoundedBox(0.114 * S, 0.018 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bay = makeMesh(`siren_alley_bay_${tag}`, alleyBayGeo, matChassis);
    bay.position.set(sgn * (L.beaconX), L.trayBotY + L.trayH * 0.5, L.totalD * 0.5 + 0.006 * S);
    animGroup.add(bay);

    const lens = makeMesh(`siren_alley_led_${tag}`, alleyLensGeo, matAlleyLed, false);
    lens.position.set(sgn * (L.beaconX), L.trayBotY + L.trayH * 0.5, L.totalD * 0.5 + 0.010 * S);
    animGroup.add(lens);
  }
  alleyBayGeo.dispose(); alleyLensGeo.dispose();

  mountSurfaceDecal('siren_front_unit_tag', trayMesh, matFrontTag, [0.11 * S, 0.032 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const advisorW = L.totalW * 0.62;
  const advisorHousingGeo = makeRecessedPanel(advisorW, 0.034 * S, 0.026 * S, 0.008 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' });
  const advisorHousing = markNamedPart(makeMesh('siren_rear_advisor_bar', advisorHousingGeo, matChassis));
  advisorHousing.position.set(0, L.trayBotY + L.trayH * 0.5, -L.totalD * 0.5 - 0.006 * S);
  animGroup.add(advisorHousing);
  advisorHousingGeo.dispose();

  const amberSegW = (advisorW - 0.06 * S) / 6;
  const amberLensGeo = makeRoundedBox(amberSegW * 0.80, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 6; i++) {
    const ax = -advisorW * 0.5 + 0.03 * S + amberSegW * (i + 0.5);
    const seg = makeMesh(`siren_advisor_led_${i + 1}`, amberLensGeo, matAmberBar, false);
    seg.position.set(ax, L.trayBotY + L.trayH * 0.5, -L.totalD * 0.5 - 0.010 * S);
    animGroup.add(seg);
  }
  amberLensGeo.dispose();

  // Asymmetric Rear Power Umbilical Cable (+X, -Z)
  const grommetGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.015 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const grommet = makeMesh('siren_cable_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(L.footX * 0.68, L.trayBotY + 0.016 * S, -L.totalD * 0.48);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cablePts = [
    [L.footX * 0.68, L.trayBotY + 0.016 * S, -L.totalD * 0.48],
    [L.footX * 0.72, L.trayBotY - 0.012 * S, -L.totalD * 0.56],
    [L.footX * 0.84, L.footPadH + 0.022 * S, -L.totalD * 0.52],
    [L.footX * 0.94, L.footPadH + 0.012 * S, -L.totalD * 0.32],
    [L.footX * 0.96, L.footPadH + 0.012 * S, -L.totalD * 0.16]
  ];
  const cableGeo = makeTaperedTube(cablePts, L.rCable, 14, 8, { capEnds: true });
  const cableMesh = markNamedPart(makeMesh('siren_power_cable', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 3. Dual Translucent Beacon Domes + Spinning Parabolic Reflector Rotors
  const domeBaseRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.domeW + 0.012 * S, 0.020 * S, L.domeD + 0.012 * S, 0.008 * S, 2, L.smooth));
  const domeGeo = makeRoundedBox(L.domeW, L.domeH, L.domeD, 0.044 * S, 3, 2.25, 0.90);
  const domeCapGeo = makeRoundedBox(L.domeW * 0.58, 0.012 * S, L.domeD * 0.52, 0.005 * S, 2, 2.35);
  const spindleGeo = makeLatheProfile([
    [0, 0], [L.rSpindle * 1.18, 0], [L.rSpindle * 1.18, 0.016 * S],
    [L.rSpindle * 0.82, 0.022 * S], [L.rSpindle * 0.72, 0.046 * S],
    [L.rSpindle * 1.05, 0.052 * S], [L.rSpindle * 1.05, 0.062 * S], [0, 0.062 * S]
  ], 14);
  const reflectorCupGeo = makeCurvedPatch(0.082 * S, 0.072 * S, 0.009 * S, 10.5 / S, 3.2 / S, { segX: 8, segY: 6, oval: 0.55 });
  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 12, 10);

  const rotorPivots = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bx = sgn * L.beaconX;
    const domeMat = sgn > 0 ? matDomeL : matDomeR;
    const coreMat = sgn > 0 ? matBeaconCoreL : matBeaconCoreR;

    const ring = makeMesh(`siren_dome_collar_${tag}`, domeBaseRingGeo, matChassis);
    ring.position.set(bx, L.deckTopY + 0.008 * S, 0);
    animGroup.add(ring);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const fastener = makeMesh(`siren_dome_bolt_${tag}_${sx > 0 ? 'o' : 'i'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
        fastener.position.set(bx + sx * (L.domeW * 0.44), L.deckTopY + 0.016 * S, sz * (L.domeD * 0.44));
        animGroup.add(fastener);
      }
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal(`rotor_${tag}_pivot`, animGroup, [bx, L.deckTopY + 0.014 * S, 0], {
      role: 'beacon_rotor',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: sgn > 0 ? 120 : -120, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    rotorPivots[tag] = rotorPivot;

    const rotorOffset = makeOffsetGroup(rotorPivot, `rotor_${tag}_phase_offset`, {
      rot: [0, sgn > 0 ? 0.35 : -0.95, 0]
    });

    const spindle = makeMesh(`siren_rotor_spindle_${tag}`, spindleGeo, matChromeRotor);
    rotorOffset.add(spindle);

    const reflector = makeMesh(`siren_rotor_reflector_${tag}`, reflectorCupGeo, matChromeRotor);
    reflector.position.set(0, 0.072 * S, -0.022 * S);
    rotorOffset.add(reflector);

    const bulb = markNamedPart(makeMesh(`siren_beacon_bulb_${tag}`, bulbGeo, coreMat, false));
    bulb.position.set(0, 0.074 * S, 0.008 * S);
    rotorOffset.add(bulb);

    const dome = markNamedPart(makeMesh(`siren_beacon_dome_${tag}`, domeGeo, domeMat, false));
    dome.position.set(bx, L.deckTopY + 0.012 * S + L.domeH * 0.5, 0);
    animGroup.add(dome);

    const topCap = makeMesh(`siren_dome_cap_${tag}`, domeCapGeo, matChrome);
    topCap.position.set(bx, L.deckTopY + 0.012 * S + L.domeH + 0.004 * S, 0);
    animGroup.add(topCap);
  }
  domeBaseRingGeo.dispose(); domeGeo.dispose(); domeCapGeo.dispose();
  spindleGeo.dispose(); reflectorCupGeo.dispose(); bulbGeo.dispose();

  // 4. Central Acoustic Siren Speaker Horn OR Low-Profile Center Bridge (Structure Knob)
  let centerHostMesh;
  if (hasCenterSpeaker) {
    const spkD = L.totalD - 0.014 * S;
    const spkGeo = makeRecessedPanel(L.centerW, L.speakerH, spkD, 0.022 * S, 0.042 * S, 0.014 * S, { upAxis: '+z' });
    centerHostMesh = markNamedPart(makeMesh('siren_speaker_housing', spkGeo, matDeck));
    centerHostMesh.position.set(0, L.deckTopY + L.speakerH * 0.5 - 0.006 * S, 0);
    animGroup.add(centerHostMesh);
    spkGeo.dispose();

    const meshBackGeo = makeRoundedBox(L.centerW - 0.048 * S, L.speakerH - 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.2);
    const meshBack = makeMesh('siren_speaker_mesh', meshBackGeo, matGrillMesh);
    meshBack.position.set(0, L.deckTopY + L.speakerH * 0.5 - 0.006 * S, spkD * 0.5 - 0.030 * S);
    animGroup.add(meshBack);
    meshBackGeo.dispose();

    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerW - 0.046 * S, 0.012 * S, 0.024 * S, 0.003 * S, 1, 2.4));
    for (let lv = 0; lv < 4; lv++) {
      const ly = L.deckTopY + 0.032 * S + lv * 0.028 * S;
      const louver = makeMesh(`siren_speaker_louver_${lv + 1}`, louverGeo, matChassis);
      louver.position.set(0, ly, spkD * 0.5 - 0.012 * S);
      louver.rotation.x = 0.28;
      animGroup.add(louver);
    }
    louverGeo.dispose();

    const finGeo = makeRoundedBox(0.012 * S, L.speakerH - 0.036 * S, 0.028 * S, 0.003 * S, 1, 2.4);
    for (let fi = 0; fi < 5; fi++) {
      const fx = (-2 + fi) * 0.036 * S;
      const fin = makeMesh(`siren_amp_heatsink_${fi + 1}`, finGeo, matChassis);
      fin.position.set(fx, L.deckTopY + L.speakerH * 0.5 - 0.006 * S, -spkD * 0.5 - 0.008 * S);
      animGroup.add(fin);
    }
    finGeo.dispose();

    mountSurfaceDecal('siren_top_badge', centerHostMesh, matTopBadge, [L.centerW * 0.78, spkD * 0.54], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    const bridgeD = L.domeD * 0.92;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerW, L.speakerH, bridgeD, 0.016 * S, 2, L.smooth));
    centerHostMesh = markNamedPart(makeMesh('siren_lowprofile_bridge', bridgeGeo, matChassis));
    centerHostMesh.position.set(0, L.deckTopY + L.speakerH * 0.5 - 0.006 * S, 0);
    animGroup.add(centerHostMesh);
    bridgeGeo.dispose();

    const centerStrobeGeo = makeRoundedBox(L.centerW * 0.62, 0.020 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    const centerStrobe = makeMesh('siren_center_strobe', centerStrobeGeo, matAlleyLed, false);
    centerStrobe.position.set(0, L.deckTopY + L.speakerH * 0.5 - 0.004 * S, bridgeD * 0.5 + 0.004 * S);
    animGroup.add(centerStrobe);
    centerStrobeGeo.dispose();

    mountSurfaceDecal('siren_top_badge', centerHostMesh, matTopBadge, [L.centerW * 0.78, bridgeD * 0.54], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 5. Optional Heavy-Duty Tubular Brush Guard Cages (Structure Knob)
  if (hasBrushGuard) {
    const guardTabGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4);
    const hoopTopY = L.deckTopY + L.domeH + 0.040 * S;
    const hoopHalfZ = L.domeD * 0.5 + 0.018 * S;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const innerX = sgn * (L.centerW * 0.5 + L.domeGap * 0.65);
      const outerX = sgn * (L.totalW * 0.5 - 0.026 * S);
      const midX = (innerX + outerX) * 0.5;

      for (const sz of [-1, 1]) {
        const fTag = sz > 0 ? 'f' : 'b';
        const zPos = sz * hoopHalfZ;
        const archPts = [
          [innerX, L.deckTopY - 0.004 * S, zPos * 0.86],
          [innerX, hoopTopY * 0.96, zPos * 0.82],
          [midX, hoopTopY, zPos * 0.72],
          [outerX, hoopTopY * 0.96, zPos * 0.82],
          [outerX, L.deckTopY - 0.004 * S, zPos * 0.86]
        ];
        const archGeo = makeTaperedTube(archPts, L.rTube, 16, 8, { capEnds: true });
        animGroup.add(makeMesh(`siren_brush_guard_${tag}_${fTag}`, archGeo, matChassis));
        archGeo.dispose();
      }

      const crossPts = [
        [midX, hoopTopY, hoopHalfZ * 0.72],
        [midX, hoopTopY + 0.006 * S, 0],
        [midX, hoopTopY, -hoopHalfZ * 0.72]
      ];
      const crossGeo = makeTaperedTube(crossPts, L.rTube * 0.92, 8, 8, { capEnds: true });
      animGroup.add(makeMesh(`siren_guard_crossbar_${tag}`, crossGeo, matChassis));
      crossGeo.dispose();

      for (const gx of [innerX, outerX]) {
        const tab = makeMesh(`siren_guard_tab_${tag}_${gx === outerX ? 'o' : 'i'}`, guardTabGeo, matDeck);
        tab.position.set(gx, L.deckTopY + 0.005 * S, 0);
        animGroup.add(tab);
      }
    }
    guardTabGeo.dispose();
  }
  boltGeo.dispose();

  // 6. Standard Sockets & Physics Collider
  addSocket('slot_1', rotorPivots.l, [0, 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
  addSocket('slot_2', rotorPivots.r, [0, 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
  addSocket('top_stack', animGroup, [0, L.topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(animGroup, {
    name: 'col_lightbar_body',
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