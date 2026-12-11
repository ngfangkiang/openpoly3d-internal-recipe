// Asset: tactical_radio_antenna | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Deployable tactical field radio mast with ruggedized transceiver, 360° azimuth yoke & tilting parabolic dish.

export const meta = {
  id: 'tactical_radio_antenna',
  name: 'Tactical Radio Antenna',
  pack: 'military_tactics',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'comms_relay', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['military', 'tactical', 'radio', 'antenna', 'radar', 'comms', 'dish', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left armored transceiver power/coax conduit port',
    port_b: 'Right armored transceiver data/relay conduit port',
    vfx_emitter: 'Parabolic dish feed-horn RF signal emitter tip'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'arctic_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.55,
      max: 2.25,
      step: 0.05
    },
    hasWhipArray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideRelayPack: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Drab Field Relay',
      values: { colorway: 'olive_drab', accentColor: '', mastHeight: 1.85, hasWhipArray: true, hasSideRelayPack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Recon Dish',
      values: { colorway: 'desert_tan', accentColor: '', mastHeight: 1.55, hasWhipArray: false, hasSideRelayPack: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'High-Mast Command Array',
      values: { colorway: 'arctic_ops', accentColor: '', mastHeight: 2.25, hasWhipArray: true, hasSideRelayPack: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Ops Active Relay',
      values: { colorway: 'olive_drab', accentColor: '#00E5FF', mastHeight: 1.95, hasWhipArray: true, hasSideRelayPack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desert Whip Comms Post',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', mastHeight: 1.70, hasWhipArray: true, hasSideRelayPack: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'field_generator_unit',
    'tactical_comms_case',
    'armored_radar_trailer',
    'portable_solar_battery_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_ops'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 1.55, 2.25, 1.85);
  const hasWhipArray = options.hasWhipArray !== undefined ? Boolean(options.hasWhipArray) : true;
  const hasSideRelayPack = options.hasSideRelayPack !== undefined ? Boolean(options.hasSideRelayPack) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, mastHeight, hasWhipArray, hasSideRelayPack, nightMode, scale: S });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    subArchetype: meta.subArchetype, rigClass: meta.rigClass,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    olive_drab: { armor: '#4E5D46', frame: '#343B42', rotary: '#8E99A6', brass: '#D4A24C', rubber: '#262A30', glow: '#3FB950' },
    desert_tan: { armor: '#B89E74', frame: '#453F38', rotary: '#A69D8E', brass: '#D8A84E', rubber: '#2D2924', glow: '#FF9E2C' },
    arctic_ops: { armor: '#C8D3DC', frame: '#3B4450', rotary: '#9EAAB6', brass: '#C9A452', rubber: '#252B33', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    mastH: mastHeight * S,
    footH: 0.048 * S,
    rFootSpread: 0.56 * S,
    hubY: 0.42 * S,
    rHub: 0.155 * S,
    rMastBase: 0.072 * S,
    rMastMid: 0.056 * S,
    rMastTop: 0.044 * S,
    radioW: 0.38 * S,
    radioH: 0.30 * S,
    radioD: 0.24 * S,
    radioY: 0.64 * S,
    radioZ: 0.145 * S,
    turretY: (mastHeight - 0.32) * S,
    trunnionOffY: 0.16 * S,
    rDish: 0.36 * S,
    dishDepth: 0.125 * S,
    rDial: 0.046 * S,
    hasWhipArray: hasWhipArray ? 1 : 0,
    hasSideRelayPack: hasSideRelayPack ? 1 : 0
  });

  const smooth = roleProfile ? roleProfile.smoothness : 2.5;
  const matArmor = makeMat('mat_radio_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.36, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_radio_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRotary = makeMat('mat_radio_rotary', 'metal_hardware', {
    color: pal.rotary, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_radio_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_radio_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_radio_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_radio_armor) matByName.mat_radio_armor.color.set(p.armor);
    if (matByName.mat_radio_frame) matByName.mat_radio_frame.color.set(p.frame);
    if (matByName.mat_radio_rotary) matByName.mat_radio_rotary.color.set(p.rotary);
    if (matByName.mat_radio_brass) matByName.mat_radio_brass.color.set(p.brass);
    if (matByName.mat_radio_rubber) matByName.mat_radio_rubber.color.set(p.rubber);
    if (matByName.mat_radio_beacon) {
      matByName.mat_radio_beacon.color.set(g);
      setDayEmissive(matByName.mat_radio_beacon, g, 0.28);
      setNightEmissive(matByName.mat_radio_beacon, g, 1.55);
    }
    if (matByName.mat_radio_screen) {
      setDayEmissive(matByName.mat_radio_screen, g, 0.22);
      setNightEmissive(matByName.mat_radio_screen, g, 1.15);
    }
  });

  // 1. Central Tripod Hub & 3 Splayed Outrigger Legs
  const hubGeo = makeLatheProfile([
    [0, -0.08 * S], [L.rHub * 0.78, -0.08 * S], [L.rHub, -0.04 * S],
    [L.rHub, 0.05 * S], [L.rHub * 0.82, 0.09 * S], [0, 0.09 * S]
  ], 12);
  const hubMesh = markNamedPart(makeMesh('tripod_central_hub', hubGeo, matFrame));
  hubMesh.position.set(0, L.hubY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const lowerCollarGeo = makeLatheProfile([
    [0, 0], [L.rMastBase * 1.38, 0], [L.rMastBase * 1.44, 0.025 * S],
    [L.rMastBase * 1.44, 0.075 * S], [L.rMastBase * 1.25, 0.095 * S], [0, 0.095 * S]
  ], 12);
  const lowerCollar = makeMesh('mast_lower_collar', lowerCollarGeo, matFrame);
  lowerCollar.position.set(0, 0.14 * S, 0);
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.footH, 0.18 * S, 0.014 * S, 2, smooth));
  const stakeGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.045 * S], [0.028 * S, 0.052 * S], [0, 0.060 * S]], 8);
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.078 * S, 0.010 * S, 1, 2.8));
  const legAngles = [Math.PI / 3, -Math.PI / 3, Math.PI];

  for (let i = 0; i < legAngles.length; i++) {
    const a = legAngles[i];
    const sa = Math.sin(a);
    const ca = Math.cos(a);
    const fx = sa * L.rFootSpread;
    const fz = ca * L.rFootSpread;

    const pad = markNamedPart(makeMesh(`tripod_foot_pad_${i + 1}`, footPadGeo, matRubber));
    pad.position.set(fx, L.footH * 0.5, fz);
    pad.rotation.y = a;
    animGroup.add(pad);

    const stake = makeMesh(`tripod_anchor_bolt_${i + 1}`, stakeGeo, matBrass);
    stake.position.set(fx + sa * 0.042 * S, L.footH * 0.85, fz + ca * 0.042 * S);
    animGroup.add(stake);

    const knuckle = makeMesh(`tripod_leg_knuckle_${i + 1}`, knuckleGeo, matArmor);
    knuckle.position.set(sa * (L.rHub * 0.94), L.hubY, ca * (L.rHub * 0.94));
    knuckle.rotation.y = a;
    animGroup.add(knuckle);

    makeStrutBetween(
      `tripod_main_leg_${i + 1}`,
      [sa * (L.rHub * 0.88), L.hubY - 0.01 * S, ca * (L.rHub * 0.88)],
      [fx, L.footH * 0.65, fz],
      [0.028 * S, 0.024 * S],
      matArmor,
      { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );

    const midFrac = 0.62;
    const midX = sa * (L.rHub * 0.88 + (L.rFootSpread - L.rHub * 0.88) * midFrac);
    const midZ = ca * (L.rHub * 0.88 + (L.rFootSpread - L.rHub * 0.88) * midFrac);
    const midY = L.hubY - 0.01 * S + (L.footH * 0.65 - (L.hubY - 0.01 * S)) * midFrac;
    makeStrutBetween(
      `tripod_tie_brace_${i + 1}`,
      [sa * (L.rMastBase * 1.15), 0.185 * S, ca * (L.rMastBase * 1.15)],
      [midX, midY, midZ],
      0.016 * S,
      matFrame,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footPadGeo.dispose(); stakeGeo.dispose(); knuckleGeo.dispose();

  // 2. Stepped Telescoping Mast & Quick-Release Locking Collars
  const mastSpan = L.turretY - 0.14 * S;
  const stage1Top = 0.14 * S + mastSpan * 0.44;
  const stage2Top = 0.14 * S + mastSpan * 0.78;
  const mastGeo = makeLatheProfile([
    [0, 0.13 * S], [L.rMastBase, 0.13 * S], [L.rMastBase, stage1Top],
    [L.rMastMid, stage1Top + 0.018 * S], [L.rMastMid, stage2Top],
    [L.rMastTop, stage2Top + 0.018 * S], [L.rMastTop, L.turretY + 0.02 * S],
    [0, L.turretY + 0.02 * S]
  ], 14);
  const mastMesh = markNamedPart(makeMesh('telescoping_mast_column', mastGeo, matFrame));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const clampSpecs = [
    { name: 'mast_lock_collar_1', y: stage1Top, r: L.rMastBase * 1.24 },
    { name: 'mast_lock_collar_2', y: stage2Top, r: L.rMastMid * 1.28 }
  ];
  for (const cs of clampSpecs) {
    const cGeo = makeLatheProfile([
      [0, -0.026 * S], [cs.r, -0.026 * S], [cs.r * 1.06, -0.012 * S],
      [cs.r * 1.06, 0.014 * S], [cs.r, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const cMesh = makeMesh(cs.name, cGeo, matBrass);
    cMesh.position.set(0, cs.y, 0);
    animGroup.add(cMesh);
    cGeo.dispose();

    const lever = makeMesh(`${cs.name}_lever`, makeRoundedBox(0.052 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.8), matRubber);
    lever.position.set(cs.r + 0.016 * S, cs.y, 0);
    animGroup.add(lever);
  }

  // 3. Ruggedized Field Transceiver Housing (Below Turret Sweep Envelope)
  const radioHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.radioW, L.radioH, L.radioD, 0.024 * S, 2, smooth));
  const radioHousing = markNamedPart(makeMesh('radio_transceiver_box', radioHousingGeo, matArmor));
  radioHousing.position.set(0, L.radioY, L.radioZ);
  animGroup.add(radioHousing);
  radioHousingGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(0.20 * S, 0.14 * S, 0.032 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('radio_screen_bezel', screenBezelGeo, matFrame));
  screenBezel.position.set(-0.062 * S, L.radioY + 0.035 * S, L.radioZ + L.radioD * 0.5 + 0.006 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const matScreen = makeCanvasDecal('mat_radio_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1714';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A2F';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 12); ctx2d.lineTo(gx, h - 12); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(12, gy); ctx2d.lineTo(w - 12, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let px = 18; px <= w - 18; px += 8) {
      const t = (px - 18) / (w - 36);
      const py = h * 0.56 - Math.sin(t * Math.PI * 6) * (h * 0.18) * Math.sin(t * Math.PI);
      if (px === 18) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6F4EA';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('148.625 MHz', 18, 42, w - 36);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TX LOCK · 98%', 18, h - 20, w - 36);
  }, {
    width: 256, height: 192, transparent: false, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('radio_telemetry_screen', screenBezel, matScreen, [0.158 * S, 0.098 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Circular SWR Analog Dial Gauge on Right of Front Panel
  const dialHousingGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.12, 0], [L.rDial * 1.12, 0.018 * S], [L.rDial, 0.022 * S], [0, 0.022 * S]
  ], 16);
  dialHousingGeo.rotateX(Math.PI * 0.5);
  const dialHousing = makeMesh('radio_swr_dial_bezel', dialHousingGeo, matBrass);
  dialHousing.position.set(0.112 * S, L.radioY + 0.056 * S, L.radioZ + L.radioD * 0.5 - 0.004 * S);
  animGroup.add(dialHousing);
  dialHousingGeo.dispose();

  const matDial = makeCanvasDecal('mat_radio_swr_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14181E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.8, Math.PI * 2.2); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5533';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.30); ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SWR', w * 0.5, h * 0.78, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.12 });
  mountSurfaceDecal('radio_swr_dial_face', dialHousing, matDial, [L.rDial * 1.80, L.rDial * 1.80], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Tactile Tuning Knobs & Status LED
  const knobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  knobGeo.rotateX(Math.PI * 0.5);
  for (const [ki, kx] of [[1, 0.075], [2, 0.132]]) {
    const kn = makeMesh(`radio_tuning_knob_${ki}`, knobGeo, matRubber);
    kn.position.set(kx * S, L.radioY - 0.055 * S, L.radioZ + L.radioD * 0.5 - 0.002 * S);
    animGroup.add(kn);
  }
  knobGeo.dispose();

  const panelLed = makeMesh('radio_status_led', new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
  panelLed.position.set(0.112 * S, L.radioY - 0.008 * S, L.radioZ + L.radioD * 0.5 + 0.006 * S);
  animGroup.add(panelLed);

  // Protective Roll-Cage Handles & Rear Cooling Heatsink Fins
  for (const sgn of [-1, 1]) {
    const handlePts = [
      [sgn * (L.radioW * 0.48), L.radioY + 0.095 * S, L.radioZ + L.radioD * 0.42],
      [sgn * (L.radioW * 0.48), L.radioY + 0.095 * S, L.radioZ + L.radioD * 0.64],
      [sgn * (L.radioW * 0.48), L.radioY - 0.095 * S, L.radioZ + L.radioD * 0.64],
      [sgn * (L.radioW * 0.48), L.radioY - 0.095 * S, L.radioZ + L.radioD * 0.42]
    ];
    const hGeo = makeTaperedTube(handlePts, 0.011 * S, 12, 8);
    animGroup.add(makeMesh(`radio_guard_handle_${sgn > 0 ? 'l' : 'r'}`, hGeo, matFrame));
    hGeo.dispose();
  }

  const finGeo = makeRoundedBox(0.28 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.6);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`radio_heatsink_fin_${f + 1}`, finGeo, matFrame);
    fin.position.set(0, L.radioY - 0.085 * S + f * 0.056 * S, L.radioZ - L.radioD * 0.5 - 0.012 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Optional Asymmetric Side Auxiliary Battery / Signal Amplifier Pack (Structure Knob)
  if (hasSideRelayPack) {
    const packW = 0.14 * S;
    const packH = 0.24 * S;
    const packD = 0.18 * S;
    const packX = -L.radioW * 0.5 - packW * 0.5 - 0.025 * S;
    const relayPack = markNamedPart(makeMesh(
      'side_aux_relay_pack',
      bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.018 * S, 2, smooth)),
      matArmor
    ));
    relayPack.position.set(packX, L.radioY - 0.02 * S, L.radioZ - 0.01 * S);
    animGroup.add(relayPack);

    const strapGeo = makeRoundedBox(packW + 0.014 * S, 0.026 * S, packD + 0.014 * S, 0.006 * S, 1, 2.6);
    for (const sy of [-0.055 * S, 0.055 * S]) {
      const st = makeMesh(`aux_pack_strap_${sy > 0 ? 'top' : 'bot'}`, strapGeo, matRubber);
      st.position.set(packX, L.radioY - 0.02 * S + sy, L.radioZ - 0.01 * S);
      animGroup.add(st);
    }
    strapGeo.dispose();

    makeStrutBetween(
      'aux_pack_bracket',
      [-L.radioW * 0.46, L.radioY - 0.02 * S, L.radioZ - 0.01 * S],
      [packX + packW * 0.44, L.radioY - 0.02 * S, L.radioZ - 0.01 * S],
      0.020 * S,
      matFrame,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const cableGeo = makeTaperedTube([
      [packX, L.radioY + packH * 0.46, L.radioZ - 0.02 * S],
      [packX - 0.03 * S, L.radioY + packH * 0.72, L.radioZ - 0.06 * S],
      [-0.08 * S, L.radioY + 0.18 * S, 0.02 * S],
      [-L.rMastBase * 0.85, L.radioY + 0.24 * S, 0]
    ], 0.012 * S, 14, 8);
    animGroup.add(makeMesh('aux_pack_coax_cable', cableGeo, matRubber));
    cableGeo.dispose();
  }

  // 4. 360° Rotating Azimuth Turret Yoke (turret_yaw_pivot)
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const slewDrumGeo = makeLatheProfile([
    [0, -0.02 * S], [0.095 * S, -0.02 * S], [0.105 * S, 0.02 * S],
    [0.105 * S, 0.075 * S], [0.088 * S, 0.095 * S], [0, 0.095 * S]
  ], 16);
  const slewDrum = markNamedPart(makeMesh('turret_slew_drum', slewDrumGeo, matRotary));
  turretYawPivot.add(slewDrum);
  slewDrumGeo.dispose();

  const yokeBase = makeMesh(
    'turret_yoke_base',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.065 * S, 0.16 * S, 0.014 * S, 2, smooth)),
    matFrame
  );
  yokeBase.position.set(0, 0.095 * S, 0);
  turretYawPivot.add(yokeBase);

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.15 * S, 0.12 * S, 0.012 * S, 2, smooth));
  const pinGeo = makeLatheProfile([[0, -0.016 * S], [0.028 * S, -0.016 * S], [0.028 * S, 0.016 * S], [0, 0.016 * S]], 12);
  pinGeo.rotateZ(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor);
    cheek.position.set(sgn * 0.102 * S, 0.145 * S, 0);
    turretYawPivot.add(cheek);

    const pin = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
    pin.position.set(sgn * 0.128 * S, L.trunnionOffY, 0);
    turretYawPivot.add(pin);
  }
  cheekGeo.dispose(); pinGeo.dispose();

  // 5. Tilting Parabolic Dish & Feed Horn Assembly (antenna_pitch_pivot)
  const antennaPitchPivot = markNamedPart(mountPivotAtLocal('antenna_pitch_pivot', turretYawPivot, [0, L.trunnionOffY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 25] }
  }));
  const antennaOffset = makeOffsetGroup(antennaPitchPivot, 'antenna_elev_offset', { rot: [-0.22, 0, 0] });

  const cradleBox = markNamedPart(makeMesh(
    'antenna_elevation_cradle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.13 * S, 0.18 * S, 0.016 * S, 2, smooth)),
    matFrame
  ));
  cradleBox.position.set(0, 0, -0.02 * S);
  antennaOffset.add(cradleBox);

  // Rear Counterweight & Signal Junction Box (Back-3/4 Detail)
  const counterW = makeMesh(
    'antenna_rear_counterweight',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.10 * S, 0.014 * S, 2, smooth)),
    matArmor
  );
  counterW.position.set(0, -0.01 * S, -0.14 * S);
  antennaOffset.add(counterW);

  const strobeBase = makeMesh(
    'antenna_strobe_pedestal',
    makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 10),
    matFrame
  );
  strobeBase.position.set(0, 0.062 * S, -0.14 * S);
  const strobeBulb = markNamedPart(makeMesh('antenna_obstruction_strobe', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false));
  strobeBulb.position.set(0, 0.106 * S, -0.14 * S);
  antennaOffset.add(strobeBase, strobeBulb);

  // Watertight Parabolic Reflector Dish (Faces +Z)
  const wallT = 0.024 * S;
  const dishGeo = makeLatheProfile([
    [0, -wallT],
    [L.rDish * 0.26, -wallT],
    [L.rDish * 0.54, L.dishDepth * 0.22 - wallT],
    [L.rDish * 0.80, L.dishDepth * 0.58 - wallT],
    [L.rDish * 0.96, L.dishDepth * 0.90 - wallT * 0.5],
    [L.rDish * 1.02, L.dishDepth],
    [L.rDish * 1.00, L.dishDepth + 0.016 * S],
    [L.rDish * 0.92, L.dishDepth + 0.014 * S],
    [L.rDish * 0.72, L.dishDepth * 0.52],
    [L.rDish * 0.42, L.dishDepth * 0.16],
    [L.rDish * 0.16, 0.010 * S],
    [0, 0.008 * S]
  ], 24);
  dishGeo.rotateX(Math.PI * 0.5);
  const dishMesh = markNamedPart(makeMesh('parabolic_reflector_dish', dishGeo, matArmor));
  dishMesh.position.set(0, 0, 0.075 * S);
  antennaOffset.add(dishMesh);
  dishGeo.dispose();

  // Rear Dish Structural Stiffening Ribs (4 Radial Ribs)
  for (let r = 0; r < 4; r++) {
    const ra = r * Math.PI * 0.5 + Math.PI * 0.25;
    makeStrutBetween(
      `dish_rear_rib_${r + 1}`,
      [Math.cos(ra) * 0.055 * S, Math.sin(ra) * 0.055 * S, 0.045 * S],
      [Math.cos(ra) * (L.rDish * 0.82), Math.sin(ra) * (L.rDish * 0.82), 0.075 * S + L.dishDepth * 0.54],
      0.014 * S,
      matFrame,
      { embed: 0.016 * S, radialSeg: 8, parent: antennaOffset }
    );
  }

  // Central RF Feed Horn & 3 Support Struts
  const feedZ = 0.075 * S + L.dishDepth + 0.16 * S;
  const feedGeo = makeLatheProfile([
    [0, -0.055 * S], [0.032 * S, -0.055 * S], [0.046 * S, -0.015 * S],
    [0.046 * S, 0.025 * S], [0.030 * S, 0.048 * S], [0, 0.048 * S]
  ], 14);
  feedGeo.rotateX(Math.PI * 0.5);
  const feedHorn = markNamedPart(makeMesh('dish_rf_feed_horn', feedGeo, matBrass));
  feedHorn.position.set(0, 0, feedZ);
  antennaOffset.add(feedHorn);
  feedGeo.dispose();

  const feedTip = makeMesh('dish_rf_emitter_tip', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
  feedTip.position.set(0, 0, feedZ + 0.048 * S);
  antennaOffset.add(feedTip);

  for (let s = 0; s < 3; s++) {
    const sa = s * (Math.PI * 2 / 3) + Math.PI / 6;
    makeStrutBetween(
      `dish_feed_strut_${s + 1}`,
      [Math.cos(sa) * (L.rDish * 0.72), Math.sin(sa) * (L.rDish * 0.72), 0.075 * S + L.dishDepth * 0.55],
      [Math.cos(sa) * 0.026 * S, Math.sin(sa) * 0.026 * S, feedZ - 0.015 * S],
      0.010 * S,
      matFrame,
      { embed: 0.016 * S, radialSeg: 8, parent: antennaOffset }
    );
  }

  // Optional Flanking VHF/UHF Whip Antenna Array (Structure Knob)
  if (hasWhipArray) {
    const springGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.028 * S, 0.018 * S], [0.022 * S, 0.036 * S],
      [0.028 * S, 0.054 * S], [0.020 * S, 0.072 * S], [0, 0.072 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
      const mountX = sgn * 0.14 * S;
      makeStrutBetween(
        `whip_mount_arm_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * 0.07 * S, 0.035 * S, -0.02 * S],
        [mountX, 0.055 * S, -0.02 * S],
        0.014 * S,
        matFrame,
        { embed: 0.016 * S, radialSeg: 8, parent: antennaOffset }
      );

      const spring = makeMesh(`whip_spring_base_${sgn > 0 ? 'l' : 'r'}`, springGeo, matBrass);
      spring.position.set(mountX, 0.052 * S, -0.02 * S);
      antennaOffset.add(spring);

      const whipPts = [
        [mountX, 0.11 * S, -0.02 * S],
        [mountX + sgn * 0.025 * S, 0.34 * S, -0.03 * S],
        [mountX + sgn * 0.065 * S, 0.56 * S, -0.05 * S]
      ];
      const whipGeo = makeTaperedTube(whipPts, [0.012 * S, 0.008 * S, 0.005 * S], 10, 6);
      antennaOffset.add(markNamedPart(makeMesh(`tactical_whip_mast_${sgn > 0 ? 'l' : 'r'}`, whipGeo, matRubber)));
      whipGeo.dispose();

      const tipCap = makeMesh(`whip_tip_cap_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.011 * S, 8, 6), matBrass);
      tipCap.position.set(mountX + sgn * 0.065 * S, 0.56 * S, -0.05 * S);
      antennaOffset.add(tipCap);
    }
    springGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.radioW * 0.5 - 0.01 * S, L.radioY - 0.02 * S, L.radioZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.radioW * 0.5 + 0.01 * S, L.radioY - 0.02 * S, L.radioZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_emitter', antennaOffset, [0, 0, feedZ + 0.055 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });

  addAutoCollider([hubMesh, mastMesh, radioHousing], {
    name: 'col_antenna_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([slewDrum, dishMesh, feedHorn], {
    name: 'col_antenna_head',
    type: 'box',
    parentNode: turretYawPivot,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}