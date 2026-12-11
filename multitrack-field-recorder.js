// Asset: multitrack_field_recorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'multitrack_field_recorder',
  name: 'Multitrack Field Recorder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'audio_recorder', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'audio', 'recorder', 'field_recorder', 'sound', 'broadcast', 'studio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top control deck anchor for wireless receiver or timecode sync module',
    top_stack: 'Top surface of closed protective cover for stacking small field gear',
    slot_1: 'Left XLR input bay connector port for boom microphone cable',
    slot_2: 'Right XLR output bay connector port for monitor headphones or camera hop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'field_slate',
      options: ['field_slate', 'nagra_silver', 'broadcast_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.64,
      max: 0.96,
      step: 0.04
    },
    channelCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasCarryCage: {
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
      label: 'Field Slate 6-Track Pro',
      values: { colorway: 'field_slate', accentColor: '', chassisWidth: 0.80, channelCount: 6, hasCarryCage: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 4-Track Bag Unit',
      values: { colorway: 'broadcast_amber', accentColor: '', chassisWidth: 0.64, channelCount: 4, hasCarryCage: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Broadcast 8-Track Rig',
      values: { colorway: 'field_slate', accentColor: '', chassisWidth: 0.96, channelCount: 8, hasCarryCage: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night Location Session',
      values: { colorway: 'field_slate', accentColor: '#00E5FF', chassisWidth: 0.84, channelCount: 6, hasCarryCage: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Nagra Silver 8-Track Deck',
      values: { colorway: 'nagra_silver', accentColor: '#FF9E2C', chassisWidth: 0.88, channelCount: 8, hasCarryCage: false, openAmount: 0.45, nightMode: false }
    }
  },
  relatedAssets: [
    'shotgun_boom_microphone',
    'studio_monitor_headphones',
    'vintage_reel_tape_case',
    'portable_timecode_slate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['field_slate', 'nagra_silver', 'broadcast_amber'], 'field_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.64, 0.96, 0.80);
  const rawChannels = clampInt(options.channelCount, 4, 8, 6);
  const channelCount = rawChannels <= 4 ? 4 : rawChannels >= 8 ? 8 : 6;
  const hasCarryCage = options.hasCarryCage !== undefined ? Boolean(options.hasCarryCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, channelCount, hasCarryCage, openAmount, nightMode
  });

  const PALETTES = {
    field_slate:     { chassis: '#3B424D', bumper: '#23272E', metal: '#B8C4D0', knob: '#4E5766', accent: '#00E5FF', screenBg: '#0E1722' },
    nagra_silver:    { chassis: '#9AA5B2', bumper: '#2B3038', metal: '#D4A24C', knob: '#363D47', accent: '#FF9E2C', screenBg: '#161C18' },
    broadcast_amber: { chassis: '#4A433C', bumper: '#24211E', metal: '#D4A24C', knob: '#5E4B3A', accent: '#3FB950', screenBg: '#141B16' }
  };
  const pal = PALETTES[colorway] || PALETTES.field_slate;
  const ledHex = resolveHex(accentColor, pal.accent);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = 1.0;
  const bodyW = chassisWidth * S;
  const bodyH = 0.24 * S;
  const bodyD = 0.52 * S;
  const footH = 0.032 * S;
  const recessD = 0.048 * S;
  const topY = footH + bodyH;
  const deckY = topY - recessD;
  const lidH = 0.068 * S;
  const lidW = bodyW - 0.036 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.018 * S;
  const lidSpanD = bodyD - 0.036 * S;
  const railThick = 0.038 * S;
  const screenW = Math.min(bodyW * 0.62, 0.48 * S);
  const screenD = 0.145 * S;
  const knobSpanW = bodyW - 0.18 * S;
  const rFoot = 0.034 * S;
  const rKnob = channelCount >= 8 ? 0.025 * S : 0.029 * S;
  const rXlr = 0.024 * S;
  const rRail = 0.013 * S;
  const rLed = 0.0075 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, recessD, topY, deckY,
    lidH, lidW, lidHingeZ, lidSpanD, railThick, screenW, screenD, knobSpanW,
    rFoot, rKnob, rXlr, rRail, rLed, channelCount, hasCarryCage
  });

  const matChassis = makeMat('mat_rec_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.80, microKind: 'panel_lines'
  });
  const matBumper = makeMat('mat_rec_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_rec_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_rec_dark_metal', 'metal_hardware', {
    color: '#2F353E', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
  });
  const matKnob = makeMat('mat_rec_knob', 'secondary_trim', {
    color: pal.knob, roughness: 0.48, metalness: 0.36, hdrMetalness: 0.70, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_rec_glass', 'glass_clear', {
    color: '#9AD8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_rec_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRecBtn = makeMat('mat_rec_crimson', 'emissive_core', {
    color: '#E03B48', roughness: 0.18, metalness: 0.08,
    emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.35
  });
  const matPlayBtn = makeMat('mat_rec_play', 'cloth_accent', {
    color: '#3B8C5A', roughness: 0.42, metalness: 0.06
  });

  const matScreenDecal = makeCanvasDecal('mat_rec_vu_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#E8F2FA';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('TC 01:24:18:09', 24, 48, 280);
    ctx2d.fillStyle = '#FF4D5A';
    ctx2d.beginPath();
    ctx2d.arc(w - 110, 36, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('REC 96k', w - 92, 44, 76);

    ctx2d.fillStyle = '#6E7F91';
    ctx2d.fillRect(24, 64, w - 48, 2);

    const bars = L.channelCount;
    const barGap = 10;
    const availH = h - 92;
    const barH = Math.max(12, Math.floor((availH - barGap * (bars - 1)) / bars));
    const levels = [0.76, 0.84, 0.62, 0.91, 0.54, 0.79, 0.68, 0.46];
    for (let i = 0; i < bars; i++) {
      const y0 = 76 + i * (barH + barGap);
      ctx2d.fillStyle = '#9BB0C4';
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText(`CH${i + 1}`, 22, y0 + barH - 2, 46);
      const trackX = 76;
      const trackW = w - 104;
      ctx2d.fillStyle = '#1B2532';
      ctx2d.fillRect(trackX, y0, trackW, barH);
      const segs = 22;
      const lit = Math.round(segs * levels[i % levels.length]);
      const segW = (trackW - (segs - 1) * 3) / segs;
      for (let s = 0; s < lit; s++) {
        ctx2d.fillStyle = s >= 19 ? '#FF3B4E' : s >= 15 ? '#FF9E2C' : '#3FB950';
        ctx2d.fillRect(trackX + s * (segW + 3), y0 + 2, segW, barH - 4);
      }
    }
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.08, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
  });

  const matBackPlate = makeCanvasDecal('mat_rec_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA5B2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('OP3D FIELD-PRO MT', 26, 52, w - 52);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText(`32-BIT FLOAT  |  ${L.channelCount}-CH XLR`, 26, 94, w - 52);
    ctx2d.fillStyle = '#8FA0B2';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('DC 10-18V HIROSE  ·  TC SYNC BNC', 26, 134, w - 52);
    ctx2d.fillText('SN: OP3D-FR-88042-MY', 26, 166, w - 52);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.22, transparent: false });

  const matFrontBadge = makeCanvasDecal('mat_rec_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1F26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText(`MULTITRACK F${L.channelCount}`, 22, 46, w - 44);
  }, { width: 320, height: 64, roughness: 0.30, metalness: 0.28, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.field_slate;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_rec_chassis) matByName.mat_rec_chassis.color.set(p.chassis);
    if (matByName.mat_rec_bumper) matByName.mat_rec_bumper.color.set(p.bumper);
    if (matByName.mat_rec_metal) matByName.mat_rec_metal.color.set(p.metal);
    if (matByName.mat_rec_knob) matByName.mat_rec_knob.color.set(p.knob);
    if (matByName.mat_rec_led) {
      matByName.mat_rec_led.color.set(gHex);
      setDayEmissive(matByName.mat_rec_led, gHex, 0.26);
      setNightEmissive(matByName.mat_rec_led, gHex, 1.45);
    }
    if (matByName.mat_rec_crimson) {
      setDayEmissive(matByName.mat_rec_crimson, '#FF3B4E', 0.24);
      setNightEmissive(matByName.mat_rec_crimson, '#FF3B4E', 1.35);
    }
    if (matByName.mat_rec_vu_screen) {
      setDayEmissive(matByName.mat_rec_vu_screen, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_rec_vu_screen, '#FFFFFF', 1.05);
    }
  });

  // 1. Primary Chassis with Top Control Deck Recess
  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.042 * S, L.recessD, 0.014 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('recorder_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // 2. Isolation Feet & Shock-Absorbing Corner Bumpers
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH], [0, L.footH]
  ], 14);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.bodyH + 0.014 * S, 0.064 * S, 0.016 * S, 2, roleProfile.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`recorder_foot_${tag}`, footGeo, matBumper);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.075 * S), 0, sz * (L.bodyD * 0.5 - 0.075 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`recorder_bumper_${tag}`, bumperGeo, matBumper);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.016 * S), L.footH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.016 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`recorder_bolt_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.footH + L.bodyH * 0.80, sz * (L.bodyD * 0.5 + 0.016 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 3. Top Recessed Control Deck: OLED VU Meter, Rotary Gain Knobs, Transport Bar
  const screenBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW, 0.022 * S, L.screenD, 0.006 * S, 2, 2.5));
  const screenBezel = markNamedPart(makeMesh('recorder_meter_bezel', screenBezelGeo, matDarkMetal));
  screenBezel.position.set(0, L.deckY + 0.007 * S, -0.095 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('recorder_vu_display', screenBezel, matScreenDecal, [L.screenW * 0.90, L.screenD * 0.84], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const knobCollarGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.18, 0], [L.rKnob * 1.18, 0.008 * S], [L.rKnob * 0.96, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const knobCapGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob * 0.96, 0.032 * S], [L.rKnob * 0.80, 0.038 * S], [0, 0.038 * S]
  ], 16);
  const ptrGeo = makeRoundedBox(0.006 * S, 0.005 * S, L.rKnob * 0.65, 0.002 * S, 1, 2.5);
  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);

  for (let i = 0; i < L.channelCount; i++) {
    const t = L.channelCount > 1 ? i / (L.channelCount - 1) : 0.5;
    const kx = -L.knobSpanW * 0.5 + t * L.knobSpanW;
    const kz = 0.048 * S;

    const collar = makeMesh(`channel_collar_${i + 1}`, knobCollarGeo, matMetal);
    collar.position.set(kx, L.deckY - 0.004 * S, kz);
    animGroup.add(collar);

    const knob = markNamedPart(makeMesh(`channel_gain_knob_${i + 1}`, knobCapGeo, matKnob));
    knob.position.set(kx, L.deckY + 0.004 * S, kz);
    animGroup.add(knob);

    const ptr = makeMesh(`channel_knob_ptr_${i + 1}`, ptrGeo, matMetal);
    const angle = -0.9 + (i % 4) * 0.55;
    ptr.rotation.y = angle;
    ptr.position.set(kx - Math.sin(angle) * L.rKnob * 0.25, L.deckY + 0.043 * S, kz - Math.cos(angle) * L.rKnob * 0.25);
    animGroup.add(ptr);

    const led = makeMesh(`channel_clip_led_${i + 1}`, ledGeo, matLed, false);
    led.position.set(kx, L.deckY + 0.004 * S, kz - L.rKnob * 1.45);
    animGroup.add(led);
  }
  knobCollarGeo.dispose();
  knobCapGeo.dispose();
  ptrGeo.dispose();

  // Transport buttons & Monitor Knob (front deck row)
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.022 * S, 0.034 * S, 0.006 * S, 2, 2.5));
  const btnZ = 0.148 * S;
  const btnSpec = [
    ['transport_rew', -0.11 * S, matDarkMetal],
    ['transport_play', -0.045 * S, matPlayBtn],
    ['transport_stop', 0.02 * S, matDarkMetal],
    ['transport_ff', 0.085 * S, matDarkMetal],
    ['transport_rec', 0.16 * S, matRecBtn]
  ];
  for (const [bName, bx, bMat] of btnSpec) {
    const btn = markNamedPart(makeMesh(bName, btnGeo, bMat, bMat !== matRecBtn));
    btn.position.set(bx, L.deckY + 0.007 * S, btnZ);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const hpKnobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, 0.028 * S], [0.015 * S, 0.034 * S], [0, 0.034 * S]
  ], 14);
  const hpKnob = markNamedPart(makeMesh('headphone_monitor_knob', hpKnobGeo, matMetal));
  hpKnob.position.set(-L.bodyW * 0.34, L.deckY - 0.002 * S, btnZ);
  animGroup.add(hpKnob);
  hpKnobGeo.dispose();

  // 4. Side Recessed XLR Input / Output Bays (+X & -X)
  const xlrPerSide = Math.floor(L.channelCount / 2);
  const xlrHousingGeo = makeLatheProfile([
    [0, 0], [L.rXlr, 0], [L.rXlr, 0.018 * S], [L.rXlr * 0.78, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const xlrPinGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.012 * S, 6);
  const sideSpanZ = L.bodyD * 0.56;

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const bayGeo = makeRecessedPanel(0.028 * S, L.bodyH * 0.56, L.bodyD * 0.68, 0.016 * S, 0.016 * S, 0.005 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const bayMesh = markNamedPart(makeMesh(`xlr_bay_${sideTag}`, bayGeo, matDarkMetal));
    bayMesh.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.bodyH * 0.48, 0);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    for (let j = 0; j < xlrPerSide; j++) {
      const tz = xlrPerSide > 1 ? j / (xlrPerSide - 1) : 0.5;
      const xz = -sideSpanZ * 0.5 + tz * sideSpanZ;
      const xlr = makeMesh(`xlr_jack_${sideTag}_${j + 1}`, xlrHousingGeo, matMetal);
      xlr.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      xlr.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.bodyH * 0.48, xz);
      animGroup.add(xlr);

      const pin = makeMesh(`xlr_pin_${sideTag}_${j + 1}`, xlrPinGeo, matDarkMetal);
      pin.rotation.z = Math.PI * 0.5;
      pin.position.set(sx * (L.bodyW * 0.5 + 0.024 * S), L.footH + L.bodyH * 0.48, xz);
      animGroup.add(pin);
    }

    // Optional Side Roll-Cage Guard Handle & Strap D-Ring
    if (L.hasCarryCage) {
      const barX = sx * (L.bodyW * 0.5 + 0.056 * S);
      const anchorX = sx * (L.bodyW * 0.5 - 0.006 * S);
      const barY = L.footH + L.bodyH * 0.50;
      const barZ = L.bodyD * 0.36;
      const railPts = [
        [anchorX, barY, -barZ],
        [barX, barY, -barZ],
        [barX, barY, barZ],
        [anchorX, barY, barZ]
      ];
      const railGeo = makeTaperedTube(railPts, L.rRail, 16, 10, { capEnds: true });
      const railMesh = markNamedPart(makeMesh(`carry_cage_rail_${sideTag}`, railGeo, matMetal));
      animGroup.add(railMesh);
      railGeo.dispose();

      const lugGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 12);
      const lug = makeMesh(`strap_dring_${sideTag}`, lugGeo, matMetal);
      lug.rotation.y = Math.PI * 0.5;
      lug.position.set(sx * (L.bodyW * 0.5 + 0.064 * S), barY + 0.018 * S, 0);
      animGroup.add(lug);
      lugGeo.dispose();
    }
  }
  xlrHousingGeo.dispose();
  xlrPinGeo.dispose();

  // 5. Front Face: Brand Nameplate, SD Door & Catch Latch
  const frontBezel = markNamedPart(makeMesh('front_brand_plate', makeRoundedBox(0.24 * S, 0.052 * S, 0.018 * S, 0.004 * S, 2, 2.5), matDarkMetal));
  frontBezel.position.set(-L.bodyW * 0.16, L.footH + L.bodyH * 0.46, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(frontBezel);
  mountSurfaceDecal('front_brand_decal', frontBezel, matFrontBadge, [0.21 * S, 0.042 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const sdDoor = markNamedPart(makeMesh('sd_card_door', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.068 * S, 0.020 * S, 0.006 * S, 2, 2.5)), matBumper));
  sdDoor.position.set(L.bodyW * 0.22, L.footH + L.bodyH * 0.46, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(sdDoor);

  const catchPlate = makeMesh('lid_catch_base', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.020 * S, 0.005 * S, 2, 2.5)), matMetal);
  catchPlate.position.set(0, L.topY - 0.028 * S, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(catchPlate);

  // 6. Back 3/4 Detail (-Z Face): NP-1 Battery Sled, Heatsink Fins & Serial Spec Plate
  const battW = L.bodyW * 0.34;
  const battH = L.bodyH * 0.66;
  const battD = 0.056 * S;
  const batteryPack = markNamedPart(makeMesh('rear_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(battW, battH, battD, 0.012 * S, 2, 2.5)), matBumper));
  batteryPack.position.set(-L.bodyW * 0.20, L.footH + L.bodyH * 0.50, -L.bodyD * 0.5 - battD * 0.42);
  animGroup.add(batteryPack);

  const battLatch = makeMesh('rear_battery_latch', makeRoundedBox(0.038 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.5), matMetal);
  battLatch.position.set(-L.bodyW * 0.20, L.footH + L.bodyH * 0.84, -L.bodyD * 0.5 - battD * 0.52);
  animGroup.add(battLatch);

  for (let b = 0; b < 3; b++) {
    const bLed = makeMesh(`rear_batt_led_${b + 1}`, ledGeo, matLed, false);
    bLed.position.set(-L.bodyW * 0.20 + (b - 1) * 0.022 * S, L.footH + L.bodyH * 0.52, -L.bodyD * 0.5 - battD * 0.92);
    animGroup.add(bLed);
  }
  ledGeo.dispose();

  const heatBay = markNamedPart(makeMesh('rear_heatsink_bay', makeRecessedPanel(L.bodyW * 0.34, L.bodyH * 0.56, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }), matDarkMetal));
  heatBay.position.set(L.bodyW * 0.19, L.footH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(heatBay);

  const finGeo = makeRoundedBox(0.010 * S, L.bodyH * 0.40, 0.016 * S, 0.002 * S, 1, 2.4);
  for (let f = 0; f < 5; f++) {
    const fin = makeMesh(`rear_heatsink_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(L.bodyW * 0.19 + (f - 2) * (L.bodyW * 0.052), L.footH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', batteryPack, matBackPlate, [battW * 0.84, battH * 0.44], {
    face: '-z', offsetUV: [0, -0.028 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Hinged Protective Smoked-Acrylic Cover Lid (Zeroed Rest Pose)
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.048 * S, 10);
  for (const hx of [-L.lidW * 0.32, L.lidW * 0.32]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${hx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.topY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.railThick, 0.010 * S, 2, roleProfile.smoothness));
  const rearRail = markNamedPart(makeMesh('lid_rail_rear', fbRailGeo, matChassis));
  rearRail.position.set(0, L.lidH * 0.5, L.railThick * 0.5);
  const frontRail = markNamedPart(makeMesh('lid_rail_front', fbRailGeo, matChassis));
  frontRail.position.set(0, L.lidH * 0.5, L.lidSpanD - L.railThick * 0.5);
  lidOffset.add(rearRail, frontRail);
  fbRailGeo.dispose();

  const sideRailLen = L.lidSpanD - L.railThick * 2;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.lidH - 0.004 * S, sideRailLen, 0.008 * S, 2, roleProfile.smoothness));
  for (const sx of [-1, 1]) {
    const sRail = makeMesh(`lid_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matChassis);
    sRail.position.set(sx * (L.lidW * 0.5 - L.railThick * 0.5), L.lidH * 0.5, L.lidSpanD * 0.5);
    lidOffset.add(sRail);
  }
  sideRailGeo.dispose();

  const glassW = L.lidW - L.railThick * 2 + 0.014 * S;
  const glassD = sideRailLen + 0.014 * S;
  const glassPane = markNamedPart(makeMesh('lid_acrylic_window', makeRoundedBox(glassW, 0.010 * S, glassD, 0.003 * S, 1, 2.5), matGlass, false));
  glassPane.position.set(0, L.lidH - 0.012 * S, L.lidSpanD * 0.5);
  lidOffset.add(glassPane);

  const lidLatch = markNamedPart(makeMesh('lid_front_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matMetal));
  lidLatch.position.set(0, L.lidH * 0.22, L.lidSpanD + 0.008 * S);
  lidOffset.add(lidLatch);

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.036 * S, -0.095 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.lidSpanD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.028 * S, L.footH + L.bodyH * 0.48, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('slot_2', animGroup, [-(L.bodyW * 0.5 + 0.028 * S), L.footH + L.bodyH * 0.48, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_recorder_body',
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