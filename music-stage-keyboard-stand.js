// Asset: music_stage_keyboard_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Heavy-duty double-braced X-frame stage keyboard stand with 61/88-key stage synth,
// sliding under-deck cable tray, sustain pedal, and articulated tiltable upper tier.

export const meta = {
  id: 'music_stage_keyboard_stand',
  name: 'Music Stage Keyboard Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.88,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'stage_instrument_stand', 'adjustable_tier', 'surface_placement'],
  sceneTags: ['music', 'stage', 'keyboard', 'synthesizer', 'stand', 'concert', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center top deck of main stage synthesizer for sheet music, tablet, or drum pad',
    interior_socket: 'Inside sliding under-deck cable and pick drawer',
    top_stack: 'Upper articulated tier or music rest surface for compact synth or lyric tablet'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stage_obsidian',
      options: ['stage_obsidian', 'nord_crimson', 'vintage_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.98,
      max: 1.42,
      step: 0.06
    },
    hasUpperTier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Dual-Tier Rig',
      values: { colorway: 'stage_obsidian', accentColor: '', widthSpan: 1.22, hasUpperTier: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Single-Tier',
      values: { colorway: 'vintage_chrome', accentColor: '', widthSpan: 0.98, hasUpperTier: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Crimson Concert Rig',
      values: { colorway: 'nord_crimson', accentColor: '', widthSpan: 1.42, hasUpperTier: true, openAmount: 0.80, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Neon Encore Stage Night',
      values: { colorway: 'stage_obsidian', accentColor: '#00E5FF', widthSpan: 1.28, hasUpperTier: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Crimson Stage Piano',
      values: { colorway: 'nord_crimson', accentColor: '#FF9E2C', widthSpan: 1.34, hasUpperTier: false, openAmount: 0.40, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_monitor_wedge',
    'concert_mic_stand',
    'guitar_amp_stack',
    'dj_mixer_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stage_obsidian', 'nord_crimson', 'vintage_chrome'], 'stage_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.98, 1.42, 1.22);
  const hasUpperTier = options.hasUpperTier !== undefined ? Boolean(options.hasUpperTier) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasUpperTier, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });
  const sm = roleProfile.smoothness || 2.45;

  const PALETTES = {
    stage_obsidian: { body: '#2B303A', frame: '#252A33', chrome: '#B8C4D0', wood: '#7D4E2A', rubber: '#1F2329', led: '#00E5FF', keyW: '#F7F3EA' },
    nord_crimson:   { body: '#C42E3B', frame: '#242830', chrome: '#C6D0DA', wood: '#5E361E', rubber: '#22262C', led: '#FF9E2C', keyW: '#FFF9F0' },
    vintage_chrome: { body: '#4A5564', frame: '#8A96A6', chrome: '#DCE4EC', wood: '#9C6B3F', rubber: '#2A2E35', led: '#FF3B6B', keyW: '#F5EFE2' }
  };
  const pal = PALETTES[colorway] || PALETTES.stage_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);

  const kbW = widthSpan * S;
  const kbH = 0.088 * S;
  const kbD = 0.36 * S;
  const railTopY = 0.72 * S;
  const kbTopY = railTopY + kbH;
  const legX = kbW * 0.35;
  const footD = 0.54 * S;
  const armD = 0.40 * S;
  const footH = 0.036 * S;
  const hubY = 0.38 * S;
  const drawerW = Math.min(0.46 * S, legX * 1.48);
  const drawerH = 0.068 * S;
  const drawerD = 0.28 * S;
  const drawerStroke = 0.20 * S;
  const tierPivotY = kbTopY + 0.14 * S;
  const tierPivotZ = -kbD * 0.36;
  const rFoot = 0.024 * S;
  const rHub = 0.048 * S;
  const rStrut = 0.017 * S;
  const rKnob = 0.015 * S;
  const rJack = 0.011 * S;
  const rCable = 0.008 * S;

  const L = strictLayout({
    S, kbW, kbH, kbD, railTopY, kbTopY, legX, footD, armD, footH, hubY,
    drawerW, drawerH, drawerD, drawerStroke, tierPivotY, tierPivotZ,
    rFoot, rHub, rStrut, rKnob, rJack, rCable
  });

  const matBody = makeMat('mat_synth_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.24
  });
  const matFrame = makeMat('mat_stand_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_synth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matKeyW = makeMat('mat_key_white', 'secondary_trim', {
    color: pal.keyW, roughness: 0.26, metalness: 0.02
  });
  const matKeyB = makeMat('mat_key_black', 'secondary_trim', {
    color: '#1E2228', roughness: 0.36, metalness: 0.04
  });
  const matLed = makeMat('mat_stage_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matOled = makeCanvasDecal('mat_synth_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B131E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('STAGE GRAND 01', 18, 36, w - 36);
    ctx2d.fillStyle = '#9FE8FF';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('BPM 124  |  CH 01  |  REV 42%', 18, 62, w - 36);
    ctx2d.strokeStyle = '#38F2C6';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i < 24; i++) {
      const px = 18 + (i / 23) * (w - 36);
      const py = 96 + Math.sin(i * 0.72) * 18 * Math.sin((i / 23) * Math.PI);
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.06,
    emissive: '#38D8FF', emissiveIntensity: nightMode ? 0.95 : 0.28,
    dayEmissive: '#38D8FF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#38D8FF', nightEmissiveIntensity: 0.95
  });

  const matRearPanel = makeCanvasDecal('mat_synth_rear_io', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A8696';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PRO STAGE SYNTHESIZER', 16, 30, w - 32);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('OUT L/R   MIDI   SUSTAIN   DC 12V', 16, 54, w - 32);
  }, { width: 256, height: 64, transparent: false, roughness: 0.48, metalness: 0.20 });

  const matSheetMusic = makeCanvasDecal('mat_sheet_music', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B303A';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B303A';
    ctx2d.font = 'bold 18px serif';
    ctx2d.fillText('ENCORE SUITE NO. 4', 24, 34, w - 48);
    for (let s = 0; s < 3; s++) {
      const y0 = 54 + s * 42;
      for (let ln = 0; ln < 5; ln++) {
        ctx2d.beginPath();
        ctx2d.moveTo(20, y0 + ln * 5);
        ctx2d.lineTo(w - 20, y0 + ln * 5);
        ctx2d.stroke();
      }
      for (let n = 0; n < 7; n++) {
        const nx = 34 + n * 28;
        const ny = y0 + ((n * 7 + s * 3) % 4) * 5 + 2;
        ctx2d.beginPath();
        ctx2d.ellipse(nx, ny, 4.5, 3.2, -0.3, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillRect(nx + 3, ny - 14, 1.8, 14);
      }
    }
  }, { width: 256, height: 192, transparent: false, roughness: 0.78, metalness: 0.0 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stage_obsidian;
    const g = rHex(applied.accentColor, p.led);
    if (matByName.mat_synth_body) matByName.mat_synth_body.color.set(p.body);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
    if (matByName.mat_synth_wood) matByName.mat_synth_wood.color.set(p.wood);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_key_white) matByName.mat_key_white.color.set(p.keyW);
    if (matByName.mat_stage_led) {
      matByName.mat_stage_led.color.set(g);
      setDayEmissive(matByName.mat_stage_led, g, 0.22);
      setNightEmissive(matByName.mat_stage_led, g, 1.45);
    }
    if (matByName.mat_synth_oled) {
      setDayEmissive(matByName.mat_synth_oled, g, 0.28);
      setNightEmissive(matByName.mat_synth_oled, g, 0.95);
    }
  });

  // 1. Heavy-Duty Double-Braced X-Frame Stand Base
  const footPadGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 1.15, 0], [L.rFoot * 1.12, 0.012 * S],
    [L.rFoot * 0.90, L.footH], [0, L.footH]
  ], 10);
  const hubDiscGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rHub, -0.022 * S], [L.rHub * 1.06, -0.008 * S],
    [L.rHub * 1.06, 0.008 * S], [L.rHub, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, L.footD, 0.010 * S, 2, sm));
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.034 * S, L.armD, 0.009 * S, 2, sm));
  const sleeveGeo = makeRoundedBox(0.052 * S, 0.042 * S, 0.095 * S, 0.010 * S, 1, 2.4);
  const stopLipGeo = makeRoundedBox(0.048 * S, 0.056 * S, 0.026 * S, 0.008 * S, 1, 2.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xPos = sgn * L.legX;

    const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(xPos, L.footH + 0.010 * S, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const pad = makeMesh(`stand_foot_${tag}_${fTag}`, footPadGeo, matRubber);
      pad.position.set(xPos, 0, sz * (L.footD * 0.5 - 0.036 * S));
      animGroup.add(pad);
    }

    // Twin double-braced X struts per side (inner & outer pair)
    for (const dxOff of [-0.014 * S, 0.014 * S]) {
      const pTag = dxOff < 0 ? 'in' : 'out';
      makeStrutBetween(
        `stand_x_front_${tag}_${pTag}`,
        [xPos + dxOff, L.footH + 0.014 * S, L.footD * 0.40],
        [xPos + dxOff, L.railTopY - 0.016 * S, -L.armD * 0.36],
        L.rStrut * 0.78, matFrame, { parent: animGroup, embed: 0.018 * S }
      );
      makeStrutBetween(
        `stand_x_rear_${tag}_${pTag}`,
        [xPos + dxOff, L.footH + 0.014 * S, -L.footD * 0.40],
        [xPos + dxOff, L.railTopY - 0.016 * S, L.armD * 0.36],
        L.rStrut * 0.78, matFrame, { parent: animGroup, embed: 0.018 * S }
      );
    }

    const hub = markNamedPart(makeMesh(`stand_clutch_hub_${tag}`, hubDiscGeo, matChrome));
    hub.position.set(xPos, L.hubY, 0);
    hub.rotation.z = sgn * Math.PI * 0.5;
    animGroup.add(hub);

    const arm = markNamedPart(makeMesh(`stand_support_arm_${tag}`, armGeo, matFrame));
    arm.position.set(xPos, L.railTopY - 0.017 * S, 0);
    animGroup.add(arm);

    for (const sz of [-1, 1]) {
      const sleeve = makeMesh(`stand_arm_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, sleeveGeo, matRubber);
      sleeve.position.set(xPos, L.railTopY - 0.015 * S, sz * (L.armD * 0.30));
      animGroup.add(sleeve);
    }

    const frontStop = makeMesh(`stand_front_stop_${tag}`, stopLipGeo, matRubber);
    frontStop.position.set(xPos, L.railTopY + 0.008 * S, L.armD * 0.5 - 0.004 * S);
    animGroup.add(frontStop);
  }
  footPadGeo.dispose(); hubDiscGeo.dispose(); skidGeo.dispose();
  armGeo.dispose(); sleeveGeo.dispose(); stopLipGeo.dispose();

  // Horizontal Crossbars (Center Clutch Bar + Upper Rear Tie Bar)
  makeStrutBetween('stand_center_crossbar', [-L.legX, L.hubY, 0], [L.legX, L.hubY, 0], 0.022 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('stand_upper_tiebar', [-L.legX, L.railTopY - 0.022 * S, -L.armD * 0.32], [L.legX, L.railTopY - 0.022 * S, -L.armD * 0.32], 0.016 * S, matFrame, { parent: animGroup, embed: 0.02 * S });

  // Quick-Release Clutch Trigger Lever (asymmetric hero accent on right side)
  const clutchLever = makeMesh('stand_clutch_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.030 * S, 0.007 * S, 1, 2.5)), matChrome);
  clutchLever.position.set(-L.legX - 0.032 * S, L.hubY + 0.036 * S, 0.018 * S);
  clutchLever.rotation.x = 0.25;
  animGroup.add(clutchLever);

  // 2. Under-Deck Utility Tray Housing & Prismatic Sliding Cable Drawer
  const trayHousingY = L.railTopY - 0.068 * S;
  const trayHousing = markNamedPart(makeMesh(
    'stand_drawer_housing',
    makeRecessedPanel(L.drawerW + 0.036 * S, L.drawerH + 0.024 * S, L.drawerD + 0.024 * S, 0.018 * S, L.drawerD * 0.85, 0.006 * S, { upAxis: '+z' }),
    matFrame
  ));
  trayHousing.position.set(0, trayHousingY, -0.02 * S);
  animGroup.add(trayHousing);

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `stand_tray_bracket_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.drawerW * 0.5 + 0.012 * S), trayHousingY + 0.01 * S, -0.02 * S],
      [sgn * L.legX, L.railTopY - 0.022 * S, -0.02 * S],
      0.012 * S, matFrame, { parent: animGroup, embed: 0.015 * S }
    );
  }

  // Rear Cable Comb on -Z for Back-3/4 visual richness
  const cableComb = makeMesh('stand_rear_cable_comb', makeRoundedBox(L.drawerW * 0.86, 0.040 * S, 0.038 * S, 0.008 * S, 1, 2.5), matRubber);
  cableComb.position.set(0, trayHousingY, -L.drawerD * 0.5 - 0.038 * S);
  animGroup.add(cableComb);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cable_pivot', animGroup, [0, trayHousingY, L.drawerD * 0.5 - 0.015 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cable_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'stand_cable_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
    matFrame
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh('stand_cable_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.006 * S, 2, sm)), matBody);
  drawerFace.position.set(0, 0, 0.006 * S);
  const drawerHandle = makeMesh('stand_cable_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.5)), matChrome);
  drawerHandle.position.set(0, 0, 0.020 * S);
  const sparePlug = makeMesh('stand_drawer_spare_plug', makeRoundedBox(0.068 * S, 0.020 * S, 0.034 * S, 0.006 * S, 1, 2.4), matChrome);
  sparePlug.position.set(-0.06 * S, -0.014 * S, -L.drawerD * 0.42);
  sparePlug.rotation.y = 0.28;
  drawerOff.add(drawerBox, drawerFace, drawerHandle, sparePlug);

  // 3. Hero Stage Piano / Synthesizer Chassis
  const synthMain = markNamedPart(makeMesh(
    'synth_main_chassis',
    bakeConvexEdgeHighlight(makeRoundedBox(L.kbW - 0.056 * S, L.kbH, L.kbD, 0.016 * S, 2, sm)),
    matBody
  ));
  synthMain.position.set(0, L.railTopY + L.kbH * 0.5, 0);
  animGroup.add(synthMain);

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.kbH + 0.014 * S, L.kbD + 0.014 * S, 0.012 * S, 2, 2.35));
  for (const sgn of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`synth_wood_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    cheek.position.set(sgn * (L.kbW * 0.5 - 0.018 * S), L.railTopY + L.kbH * 0.5 + 0.002 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Keybed Well + Sculpted White & Black Keys
  const pitchPanelW = 0.11 * S;
  const keybedW = L.kbW - 0.092 * S - pitchPanelW;
  const keybedCenterX = pitchPanelW * 0.5;
  const keybedWell = makeMesh('synth_keybed_well', makeRoundedBox(keybedW + 0.016 * S, 0.020 * S, 0.165 * S, 0.005 * S, 1, 2.5), matRubber);
  keybedWell.position.set(keybedCenterX, L.kbTopY - 0.012 * S, L.kbD * 0.5 - 0.088 * S);
  animGroup.add(keybedWell);

  const whiteKeyCount = Math.max(14, Math.min(22, Math.round(keybedW / (0.054 * S))));
  const keyPitch = keybedW / whiteKeyCount;
  const whiteKeyGeo = makeRoundedBox(keyPitch * 0.88, 0.024 * S, 0.148 * S, 0.005 * S, 1, 2.5);
  const blackKeyGeo = makeRoundedBox(keyPitch * 0.56, 0.026 * S, 0.092 * S, 0.005 * S, 1, 2.5);
  const startKeyX = keybedCenterX - keybedW * 0.5 + keyPitch * 0.5;

  for (let i = 0; i < whiteKeyCount; i++) {
    const kx = startKeyX + i * keyPitch;
    const wk = makeMesh(`synth_key_w_${i + 1}`, whiteKeyGeo, matKeyW);
    wk.position.set(kx, L.kbTopY - 0.002 * S, L.kbD * 0.5 - 0.082 * S);
    animGroup.add(wk);

    const oct = i % 7;
    if (i < whiteKeyCount - 1 && (oct === 0 || oct === 1 || oct === 3 || oct === 4 || oct === 5)) {
      const bk = makeMesh(`synth_key_b_${i + 1}`, blackKeyGeo, matKeyB);
      bk.position.set(kx + keyPitch * 0.5, L.kbTopY + 0.014 * S, L.kbD * 0.5 - 0.106 * S);
      animGroup.add(bk);
    }
  }
  whiteKeyGeo.dispose(); blackKeyGeo.dispose();

  // Left-Hand Pitch & Mod Wheels
  const wheelBayX = -L.kbW * 0.5 + 0.044 * S + pitchPanelW * 0.46;
  const wheelBay = makeMesh('synth_wheel_bay', makeRecessedPanel(pitchPanelW * 0.84, 0.024 * S, 0.125 * S, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }), matRubber);
  wheelBay.position.set(wheelBayX, L.kbTopY - 0.004 * S, L.kbD * 0.5 - 0.082 * S);
  animGroup.add(wheelBay);

  const wheelGeo = makeLatheProfile([[0, -0.009 * S], [0.026 * S, -0.009 * S], [0.028 * S, 0], [0.026 * S, 0.009 * S], [0, 0.009 * S]], 12);
  for (const [wi, wxOff] of [[1, -0.020 * S], [2, 0.020 * S]]) {
    const wh = makeMesh(`synth_mod_wheel_${wi}`, wheelGeo, matChrome);
    wh.rotation.z = Math.PI * 0.5;
    wh.position.set(wheelBayX + wxOff, L.kbTopY + 0.004 * S, L.kbD * 0.5 - 0.082 * S);
    animGroup.add(wh);
  }
  wheelGeo.dispose();

  // Upper Control Deck: Recessed OLED Screen, Knobs, Drawbar Faders & Status LEDs
  const ctrlZ = -L.kbD * 0.24;
  const oledBezel = markNamedPart(makeMesh('synth_oled_bezel', makeRecessedPanel(0.22 * S, 0.022 * S, 0.105 * S, 0.012 * S, 0.010 * S, 0.005 * S, { upAxis: '+y' }), matRubber));
  oledBezel.position.set(0, L.kbTopY + 0.004 * S, ctrlZ);
  animGroup.add(oledBezel);
  mountSurfaceDecal('synth_oled_screen', oledBezel, matOled, [0.188 * S, 0.076 * S], {
    face: '+y', surfaceOffset: 0.004 * S, insideRecess: true, recessDepth: 0.006 * S, parent: animGroup
  });

  const knobGeo = makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob * 0.92, 0.022 * S], [L.rKnob * 0.72, 0.026 * S], [0, 0.026 * S]], 10);
  const ledPipGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let k = 0; k < 6; k++) {
    const side = k < 3 ? -1 : 1;
    const idx = k % 3;
    const kx = side * (0.18 * S + idx * 0.068 * S);
    const kn = makeMesh(`synth_knob_${k + 1}`, knobGeo, matChrome);
    kn.position.set(kx, L.kbTopY - 0.002 * S, ctrlZ - 0.018 * S);
    animGroup.add(kn);

    const pip = makeMesh(`synth_led_pip_${k + 1}`, ledPipGeo, matLed, false);
    pip.position.set(kx, L.kbTopY + 0.003 * S, ctrlZ + 0.028 * S);
    animGroup.add(pip);
  }
  knobGeo.dispose(); ledPipGeo.dispose();

  const faderTrackGeo = makeRoundedBox(0.012 * S, 0.008 * S, 0.075 * S, 0.003 * S, 1, 2.4);
  const faderCapGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (let f = 0; f < 4; f++) {
    const fx = -L.kbW * 0.38 + f * 0.036 * S;
    const tr = makeMesh(`synth_fader_track_${f + 1}`, faderTrackGeo, matRubber);
    tr.position.set(fx, L.kbTopY + 0.002 * S, ctrlZ);
    const cap = makeMesh(`synth_fader_cap_${f + 1}`, faderCapGeo, matChrome);
    cap.position.set(fx, L.kbTopY + 0.012 * S, ctrlZ + ((f % 2 === 0 ? -1 : 1) * 0.018 * S));
    animGroup.add(tr, cap);
  }
  faderTrackGeo.dispose(); faderCapGeo.dispose();

  // Rear I/O Patch Bay (-Z Face Detail)
  const rearBay = markNamedPart(makeMesh('synth_rear_io_bay', makeRecessedPanel(0.36 * S, 0.056 * S, 0.018 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }), matFrame));
  rearBay.position.set(0, L.railTopY + L.kbH * 0.52, -L.kbD * 0.5 - 0.004 * S);
  animGroup.add(rearBay);
  mountSurfaceDecal('synth_rear_io_label', rearBay, matRearPanel, [0.32 * S, 0.044 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const jackGeo = makeLatheProfile([[0, 0], [L.rJack, 0], [L.rJack, 0.016 * S], [L.rJack * 0.72, 0.018 * S], [0, 0.018 * S]], 8);
  for (let j = 0; j < 4; j++) {
    const jx = -0.11 * S + j * 0.072 * S;
    const jack = makeMesh(`synth_rear_jack_${j + 1}`, jackGeo, matChrome);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.railTopY + L.kbH * 0.38, -L.kbD * 0.5 - 0.006 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  // 4. Articulated Tiltable Upper Tier / Music Rest (Zeroed Rest Pose)
  const riserHalfW = hasUpperTier ? L.legX * 0.88 : 0.14 * S;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `tier_riser_post_${tag}`,
      [sgn * riserHalfW, L.railTopY - 0.012 * S, L.tierPivotZ],
      [sgn * riserHalfW, L.tierPivotY, L.tierPivotZ],
      0.015 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
    );
    const clampKnob = makeMesh(`tier_clamp_knob_${tag}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.010 * S, 1, 2.4), matChrome);
    clampKnob.position.set(sgn * riserHalfW, L.tierPivotY, L.tierPivotZ);
    animGroup.add(clampKnob);
  }

  const tierPivot = markNamedPart(mountPivotAtLocal('tier_tilt_pivot', animGroup, [0, L.tierPivotY, L.tierPivotZ], {
    role: 'tier_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 20] },
    defaultOpenRatio: openAmount
  }));
  const tierOff = makeOffsetGroup(tierPivot, 'tier_tilt_offset', { rot: [0.22 - openAmount * 0.52, 0, 0] });

  if (hasUpperTier) {
    const upperW = L.kbW * 0.68;
    const upperH = 0.064 * S;
    const upperD = 0.24 * S;
    const upperArmGeo = makeRoundedBox(0.032 * S, 0.026 * S, upperD + 0.03 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
      const uArm = makeMesh(`tier_upper_arm_${sgn > 0 ? 'l' : 'r'}`, upperArmGeo, matFrame);
      uArm.position.set(sgn * riserHalfW, -0.014 * S, upperD * 0.34);
      tierOff.add(uArm);
    }
    upperArmGeo.dispose();

    const miniSynth = markNamedPart(makeMesh(
      'tier_upper_synth',
      bakeConvexEdgeHighlight(makeRoundedBox(upperW, upperH, upperD, 0.013 * S, 2, sm)),
      matBody
    ));
    miniSynth.position.set(0, upperH * 0.5, upperD * 0.34);
    tierOff.add(miniSynth);

    const miniKeyCount = 10;
    const miniKeyW = (upperW - 0.08 * S) / miniKeyCount;
    const mKeyWGeo = makeRoundedBox(miniKeyW * 0.88, 0.018 * S, 0.095 * S, 0.004 * S, 1, 2.5);
    const mKeyBGeo = makeRoundedBox(miniKeyW * 0.56, 0.020 * S, 0.058 * S, 0.004 * S, 1, 2.5);
    const mStartX = -(upperW - 0.08 * S) * 0.5 + miniKeyW * 0.5;
    for (let i = 0; i < miniKeyCount; i++) {
      const mx = mStartX + i * miniKeyW;
      const mk = makeMesh(`tier_key_w_${i + 1}`, mKeyWGeo, matKeyW);
      mk.position.set(mx, upperH + 0.001 * S, upperD * 0.34 + 0.058 * S);
      tierOff.add(mk);
      const oct = i % 7;
      if (i < miniKeyCount - 1 && (oct === 0 || oct === 1 || oct === 3 || oct === 4 || oct === 5)) {
        const mb = makeMesh(`tier_key_b_${i + 1}`, mKeyBGeo, matKeyB);
        mb.position.set(mx + miniKeyW * 0.5, upperH + 0.012 * S, upperD * 0.34 + 0.042 * S);
        tierOff.add(mb);
      }
    }
    mKeyWGeo.dispose(); mKeyBGeo.dispose();

    const padGeo = makeRoundedBox(0.042 * S, 0.010 * S, 0.042 * S, 0.004 * S, 1, 2.4);
    for (let p = 0; p < 4; p++) {
      const pad = makeMesh(`tier_drum_pad_${p + 1}`, padGeo, matLed, false);
      pad.position.set(-0.09 * S + p * 0.06 * S, upperH + 0.004 * S, upperD * 0.34 - 0.056 * S);
      tierOff.add(pad);
    }
    padGeo.dispose();
  } else {
    // Sleek Stage Music Rest with Sheet Music
    const restPlate = markNamedPart(makeMesh(
      'tier_music_rest_plate',
      bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.016 * S, 0.006 * S, 2, sm)),
      matFrame
    ));
    restPlate.position.set(0, 0.14 * S, -0.01 * S);
    const restLip = makeMesh('tier_music_rest_lip', makeRoundedBox(0.46 * S, 0.016 * S, 0.048 * S, 0.005 * S, 1, 2.5), matFrame);
    restLip.position.set(0, 0.008 * S, 0.018 * S);
    const scoreCard = makeMesh('tier_sheet_music_card', makeRoundedBox(0.36 * S, 0.23 * S, 0.006 * S, 0.002 * S, 1, 2.6), matKeyW);
    scoreCard.position.set(0, 0.135 * S, 0.006 * S);
    tierOff.add(restPlate, restLip, scoreCard);
    mountSurfaceDecal('tier_sheet_music_decal', scoreCard, matSheetMusic, [0.34 * S, 0.21 * S], {
      face: '+z', surfaceOffset: 0.003 * S, parent: tierOff
    });
  }

  // 5. Floor Sustain Pedal & Braided Stage Cable
  const pedX = 0.16 * S;
  const pedZ = 0.14 * S;
  const pedalBody = markNamedPart(makeMesh('stage_sustain_pedal_base', makeRoundedBox(0.088 * S, 0.036 * S, 0.18 * S, 0.010 * S, 2, sm), matRubber));
  pedalBody.position.set(pedX, 0.018 * S, pedZ);
  pedalBody.rotation.y = -0.14;
  const pedalTongue = makeMesh('stage_sustain_pedal_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.12 * S, 0.004 * S, 1, 2.5)), matChrome);
  pedalTongue.position.set(pedX - 0.010 * S, 0.032 * S, pedZ + 0.085 * S);
  pedalTongue.rotation.set(-0.18, -0.14, 0);
  animGroup.add(pedalBody, pedalTongue);

  const cableGeo = makeTaperedTube([
    [pedX + 0.012 * S, 0.016 * S, pedZ - 0.082 * S],
    [pedX + 0.05 * S, 0.014 * S, -0.18 * S],
    [0.06 * S, 0.22 * S, -0.24 * S],
    [0.034 * S, L.railTopY + L.kbH * 0.36, -L.kbD * 0.5 - 0.012 * S]
  ], L.rCable, 18, 8);
  const cableMesh = makeMesh('stage_sustain_cable', cableGeo, matRubber);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 6. Standard Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.kbTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', tierOff, [0, hasUpperTier ? 0.070 * S : 0.025 * S, 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_keyboard_stand_main',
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