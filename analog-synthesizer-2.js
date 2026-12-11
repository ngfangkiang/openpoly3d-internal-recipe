// Asset: analog_synthesizer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Clamshell studio analog synthesizer with hinged tilt-up modular control deck, sculpted keybed, OLED oscilloscope, and optional studio A-frame stand.

export const meta = {
  id: 'analog_synthesizer',
  name: 'Analog Synthesizer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_console', 'hinged_panel', 'customizable_colorway'],
  sceneTags: ['synthesizer', 'retro_tech', 'music', 'analog', 'keyboard', 'studio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Outer top of hinged control lid for stacking compact pedals or drum machines',
    interior_socket: 'Recessed upper-rear synth cavity for patch cables or audio interfaces',
    slot_1: 'Right side cheek accessory mount for studio headphones or gooseneck lamp'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_classic',
      options: ['walnut_classic', 'cyber_graphite', 'cream_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    synthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.10,
      step: 0.06
    },
    hasStudioStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    panelTilt: {
      type: 'number',
      group: 'state',
      default: 0.90,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Walnut Studio Synth',
      values: { colorway: 'walnut_classic', accentColor: '', synthWidth: 0.86, hasStudioStand: true, panelTilt: 0.90, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Travel Synth Case',
      values: { colorway: 'cream_vintage', accentColor: '', synthWidth: 0.68, hasStudioStand: false, panelTilt: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Stage Master Synth',
      values: { colorway: 'walnut_classic', accentColor: '', synthWidth: 1.10, hasStudioStand: true, panelTilt: 0.95, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Nightwave Console',
      values: { colorway: 'cyber_graphite', accentColor: '#00E5FF', synthWidth: 0.92, hasStudioStand: true, panelTilt: 0.92, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tabletop Cream Poly-Synth',
      values: { colorway: 'cream_vintage', accentColor: '#FF9E2C', synthWidth: 0.98, hasStudioStand: false, panelTilt: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_monitor_speaker',
    'retro_drum_machine',
    'vintage_cassette_deck',
    'modular_synth_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_classic', 'cyber_graphite', 'cream_vintage'], 'walnut_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const synthWidth = clamp(options.synthWidth, 0.68, 1.10, 0.86);
  const hasStudioStand = options.hasStudioStand !== undefined ? Boolean(options.hasStudioStand) : true;
  const panelTilt = clamp(options.panelTilt, 0.0, 1.0, 0.90);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, synthWidth, hasStudioStand, panelTilt, nightMode, scale: scaleVal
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
    walnut_classic: {
      wood: '#7E4D29',
      body: '#323842',
      panel: '#232830',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      felt: '#B5303E',
      ivory: '#F7F1E3',
      ebony: '#22262C',
      rubber: '#2A2E35',
      led: '#FF9E2C',
      oled: '#00E5FF'
    },
    cyber_graphite: {
      wood: '#3D4450',
      body: '#252B36',
      panel: '#1B2028',
      metal: '#9BA8B8',
      brass: '#7E8FA6',
      felt: '#2F6FD6',
      ivory: '#E9EEF5',
      ebony: '#1A1E24',
      rubber: '#20242B',
      led: '#00E5FF',
      oled: '#00E5FF'
    },
    cream_vintage: {
      wood: '#9C6B3F',
      body: '#E8DEC8',
      panel: '#383C44',
      metal: '#C4CDD6',
      brass: '#D9A74A',
      felt: '#C93B4B',
      ivory: '#FFF9EE',
      ebony: '#262A30',
      rubber: '#343840',
      led: '#FF5A36',
      oled: '#56E39F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_classic;
  const ledHex = resolveHex(accentColor, pal.led);
  const oledHex = resolveHex(accentColor, pal.oled);

  const S = scaleVal;
  const chassisW = synthWidth * S;
  const chassisD = 0.44 * S;
  const chassisH = 0.106 * S;
  const cheekW = 0.036 * S;
  const innerW = chassisW - cheekW * 2;
  const standH = 0.56 * S;
  const footH = 0.024 * S;
  const deckBaseY = hasStudioStand ? standH : footH;
  const lidH = 0.072 * S;
  const lidRecess = 0.046 * S;
  const panelD = chassisD * 0.92;
  const panelInnerW = innerW - 0.056 * S;
  const panelInnerD = panelD - 0.056 * S;
  const lidHingeY = deckBaseY + chassisH;
  const lidHingeZ = -chassisD * 0.46;
  const wheelBayW = 0.096 * S;
  const keySpanW = innerW - wheelBayW - 0.048 * S;
  const whiteCount = Math.max(10, Math.min(20, Math.floor(keySpanW / (0.036 * S))));
  const keyW = keySpanW / whiteCount;
  const rWheel = 0.025 * S;
  const rKnob = 0.015 * S;
  const rJack = 0.0085 * S;
  const rLeg = 0.019 * S;

  const L = strictLayout({
    S, chassisW, chassisD, chassisH, cheekW, innerW, standH, footH, deckBaseY,
    lidH, lidRecess, panelD, panelInnerW, panelInnerD, lidHingeY, lidHingeZ,
    wheelBayW, keySpanW, whiteCount, keyW, rWheel, rKnob, rJack, rLeg, hasStudioStand
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_synth_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matBody = makeMat('mat_synth_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.12, microTexture: true, microKind: 'panel_lines'
  });
  const matPanel = makeMat('mat_synth_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.52, metalness: 0.18, microTexture: true, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_synth_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_synth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_synth_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matFelt = makeMat('mat_synth_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matIvory = makeMat('mat_synth_ivory', 'primary_surface', { color: pal.ivory, roughness: 0.30, metalness: 0.02 });
  const matEbony = makeMat('mat_synth_ebony', 'secondary_trim', { color: pal.ebony, roughness: 0.36, metalness: 0.04 });
  const matGlass = makeMat('mat_synth_glass', 'glass_clear', {
    color: '#A7E4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLed = makeMat('mat_synth_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matOledDecal = makeCanvasDecal('mat_synth_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#09121C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 40) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = oledHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let px = 20; px <= w - 20; px += 4) {
      const t = (px - 20) / (w - 40);
      const py = h * 0.56 - Math.sin(t * Math.PI * 6) * (h * 0.22) * (0.65 + 0.35 * Math.sin(t * Math.PI));
      if (px === 20) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('POLY-80 ANALOG', 24, 38, w - 180);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('VCO 440Hz', w - 150, 38, 130);
    ctx2d.strokeStyle = '#3A5068';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.20, metalness: 0.08,
    emissive: oledHex, emissiveIntensity: nightMode ? 0.95 : 0.30,
    dayEmissive: oledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: oledHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matRearDecal = makeCanvasDecal('mat_synth_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2E7CF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('POLY-80 STUDIO', 18, 36, w - 36);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('OUT L/R · MIDI · CV · GATE', 18, 66, w - 36);
    ctx2d.fillText('24V DC · SER 0084-MY', 18, 96, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_classic;
    const lHex = rHex(applied.accentColor, p.led);
    const oHex = rHex(applied.accentColor, p.oled);
    if (matByName.mat_synth_wood) matByName.mat_synth_wood.color.set(p.wood);
    if (matByName.mat_synth_body) matByName.mat_synth_body.color.set(p.body);
    if (matByName.mat_synth_panel) matByName.mat_synth_panel.color.set(p.panel);
    if (matByName.mat_synth_metal) matByName.mat_synth_metal.color.set(p.metal);
    if (matByName.mat_synth_brass) matByName.mat_synth_brass.color.set(p.brass);
    if (matByName.mat_synth_felt) matByName.mat_synth_felt.color.set(p.felt);
    if (matByName.mat_synth_ivory) matByName.mat_synth_ivory.color.set(p.ivory);
    if (matByName.mat_synth_ebony) matByName.mat_synth_ebony.color.set(p.ebony);
    if (matByName.mat_synth_rubber) matByName.mat_synth_rubber.color.set(p.rubber);
    if (matByName.mat_synth_led) {
      matByName.mat_synth_led.color.set(lHex);
      setDayEmissive(matByName.mat_synth_led, lHex, 0.28);
      setNightEmissive(matByName.mat_synth_led, lHex, 1.45);
    }
    if (matByName.mat_synth_oled_decal) {
      setDayEmissive(matByName.mat_synth_oled_decal, oHex, 0.30);
      setNightEmissive(matByName.mat_synth_oled_decal, oHex, 0.95);
    }
  });

  // --- Primary Lower Chassis & Sculpted Hardwood Cheeks ---
  const baseGeo = makeRecessedPanel(L.innerW, L.chassisH, L.chassisD, 0.022 * S, 0.042 * S, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('synth_chassis_base', baseGeo, matBody));
  baseMesh.position.set(0, L.deckBaseY + L.chassisH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const cheekProfile = [
    [-L.chassisD * 0.52, -L.chassisH * 0.50],
    [L.chassisD * 0.52, -L.chassisH * 0.50],
    [L.chassisD * 0.52, L.chassisH * 0.32],
    [L.chassisD * 0.06, L.chassisH * 0.62],
    [-L.chassisD * 0.52, L.chassisH * 0.68]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.cheekW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = markNamedPart(makeMesh(`synth_wood_cheek_${sideTag}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.innerW * 0.5 + L.cheekW * 0.44), L.deckBaseY + L.chassisH * 0.5, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // --- Studio A-Frame Stand OR Desktop Rubber Feet ---
  if (L.hasStudioStand) {
    const standX = L.innerW * 0.39;
    const footRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, L.chassisD * 1.04, 0.010 * S, 1, smoothVal));
    const cradleRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.028 * S, L.chassisD * 0.90, 0.009 * S, 1, smoothVal));
    const padGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S], [0.022 * S, 0.020 * S], [0, 0.020 * S]
    ], 10);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const fx = sx * standX;
      const footRail = markNamedPart(makeMesh(`stand_foot_rail_${sideTag}`, footRailGeo, matMetal));
      footRail.position.set(fx, 0.030 * S, 0);
      animGroup.add(footRail);

      for (const [endTag, sz] of [['f', 1], ['b', -1]]) {
        const pad = makeMesh(`stand_rubber_pad_${sideTag}_${endTag}`, padGeo, matRubber);
        pad.position.set(fx, 0, sz * (L.chassisD * 0.46));
        animGroup.add(pad);
      }

      const cradle = makeMesh(`stand_cradle_rail_${sideTag}`, cradleRailGeo, matRubber);
      cradle.position.set(fx, L.deckBaseY - 0.008 * S, 0);
      animGroup.add(cradle);

      makeStrutBetween(`stand_leg_front_${sideTag}`, [fx, 0.034 * S, L.chassisD * 0.42], [fx, L.deckBaseY - 0.010 * S, -L.chassisD * 0.34], L.rLeg, matMetal, { embed: 0.012 * S, radialSeg: 10, parent: animGroup });
      makeStrutBetween(`stand_leg_rear_${sideTag}`, [fx, 0.034 * S, -L.chassisD * 0.42], [fx, L.deckBaseY - 0.010 * S, L.chassisD * 0.34], L.rLeg, matMetal, { embed: 0.012 * S, radialSeg: 10, parent: animGroup });
    }
    footRailGeo.dispose(); cradleRailGeo.dispose(); padGeo.dispose();

    makeStrutBetween('stand_crossbar', [-standX, L.standH * 0.50, 0], [standX, L.standH * 0.50, 0], 0.022 * S, matMetal, { embed: 0.016 * S, radialSeg: 10, parent: animGroup });
    const clutchGeo = makeLatheProfile([
      [0, -0.026 * S], [0.036 * S, -0.026 * S], [0.040 * S, -0.012 * S], [0.040 * S, 0.012 * S], [0.036 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const clutch = markNamedPart(makeMesh('stand_center_clutch', clutchGeo, matBrass));
    clutch.rotation.z = Math.PI * 0.5;
    clutch.position.set(0, L.standH * 0.50, 0);
    animGroup.add(clutch);
    clutchGeo.dispose();

    // Asymmetric focal detail: floor sustain pedal + curved cable into rear chassis
    const pedalBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.135 * S, 0.008 * S, 1, smoothVal));
    const pedalBase = markNamedPart(makeMesh('sustain_pedal_base', pedalBaseGeo, matRubber));
    pedalBase.position.set(0.14 * S, 0.012 * S, 0.06 * S);
    pedalBase.rotation.y = -0.14;
    animGroup.add(pedalBase);
    pedalBaseGeo.dispose();

    const pedalTongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.012 * S, 0.095 * S, 0.004 * S, 1, 2.2));
    const pedalTongue = makeMesh('sustain_pedal_tongue', pedalTongueGeo, matMetal);
    pedalTongue.position.set(0.134 * S, 0.028 * S, 0.098 * S);
    pedalTongue.rotation.set(-0.18, -0.14, 0);
    animGroup.add(pedalTongue);
    pedalTongueGeo.dispose();

    const pedalCableGeo = makeTaperedTube([
      [0.148 * S, 0.014 * S, -0.005 * S],
      [0.165 * S, 0.022 * S, -0.14 * S],
      [0.18 * S, L.standH * 0.36, -0.22 * S],
      [0.16 * S, L.deckBaseY + 0.034 * S, -L.chassisD * 0.50]
    ], 0.0065 * S, 16, 8);
    const pedalCable = makeMesh('sustain_pedal_cable', pedalCableGeo, matRubber);
    animGroup.add(pedalCable);
    pedalCableGeo.dispose();
  } else {
    const deskFootGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.030 * S, L.footH * 0.72], [0.024 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`desktop_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, deskFootGeo, matRubber);
        foot.position.set(sx * (L.innerW * 0.44), 0, sz * (L.chassisD * 0.38));
        animGroup.add(foot);
      }
    }
    deskFootGeo.dispose();
  }

  // --- Lower Deck Keybed, Pitch/Mod Wheels & Rear Upper Circuit Strip ---
  const keybedFloorY = L.deckBaseY + L.chassisH - 0.042 * S;
  const subDeckGeo = makeRoundedBox(L.innerW - 0.048 * S, 0.014 * S, L.chassisD - 0.048 * S, 0.004 * S, 1, 2.2);
  const subDeck = makeMesh('synth_sub_deck', subDeckGeo, matPanel);
  subDeck.position.set(0, keybedFloorY + 0.005 * S, 0);
  animGroup.add(subDeck);
  subDeckGeo.dispose();

  // Rear interior analog synth strip (visible when lid is open: 3 glowing vacuum tubes + transformer)
  const tubeGlassGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.022 * S], [0.008 * S, 0.028 * S], [0, 0.030 * S]
  ], 10);
  const tubeCoreGeo = makeLatheProfile([
    [0, 0.003 * S], [0.006 * S, 0.003 * S], [0.005 * S, 0.020 * S], [0, 0.021 * S]
  ], 8);
  for (let ti = 0; ti < 3; ti++) {
    const tx = -L.innerW * 0.24 + ti * (0.068 * S);
    const tz = -L.chassisD * 0.28;
    const tCore = makeMesh(`synth_tube_core_${ti + 1}`, tubeCoreGeo, matLed, false);
    tCore.position.set(tx, keybedFloorY + 0.010 * S, tz);
    animGroup.add(tCore);
    const tGlass = makeMesh(`synth_tube_glass_${ti + 1}`, tubeGlassGeo, matGlass, false);
    tGlass.position.set(tx, keybedFloorY + 0.010 * S, tz);
    animGroup.add(tGlass);
  }
  tubeGlassGeo.dispose(); tubeCoreGeo.dispose();

  const lowerBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.056 * S, 0.024 * S, 0.062 * S, 0.006 * S, 1, 2.4));
  const lowerBridge = markNamedPart(makeMesh('synth_lower_control_bar', lowerBridgeGeo, matPanel));
  lowerBridge.position.set(0, keybedFloorY + 0.020 * S, -0.032 * S);
  animGroup.add(lowerBridge);
  lowerBridgeGeo.dispose();

  // Classic crimson felt strip along rear edge of keys
  const feltGeo = makeRoundedBox(L.keySpanW, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.0);
  const feltStrip = markNamedPart(makeMesh('synth_keybed_felt', feltGeo, matFelt));
  const keyStartX = -L.innerW * 0.5 + L.wheelBayW + 0.030 * S;
  feltStrip.position.set(keyStartX + L.keySpanW * 0.5, keybedFloorY + 0.030 * S, 0.014 * S);
  animGroup.add(feltStrip);
  feltGeo.dispose();

  // Pitch & Modulation Wheel Console (player-left: -X side)
  const wheelBoxX = -L.innerW * 0.5 + L.wheelBayW * 0.5 + 0.016 * S;
  const wheelBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelBayW - 0.012 * S, 0.026 * S, 0.165 * S, 0.006 * S, 1, 2.3));
  const wheelBox = markNamedPart(makeMesh('pitch_mod_housing', wheelBoxGeo, matPanel));
  wheelBox.position.set(wheelBoxX, keybedFloorY + 0.018 * S, 0.105 * S);
  animGroup.add(wheelBox);
  wheelBoxGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.011 * S], [L.rWheel, -0.011 * S], [L.rWheel * 1.04, 0], [L.rWheel, 0.011 * S], [0, 0.011 * S]
  ], 14);
  const notchGeo = makeRoundedBox(0.012 * S, 0.007 * S, 0.007 * S, 0.002 * S, 1, 2.0);
  for (const [wIdx, wxOff] of [[1, -0.019 * S], [2, 0.019 * S]]) {
    const wh = markNamedPart(makeMesh(`synth_wheel_${wIdx}`, wheelGeo, matRubber));
    wh.rotation.z = Math.PI * 0.5;
    wh.position.set(wheelBoxX + wxOff, keybedFloorY + 0.014 * S, 0.110 * S);
    animGroup.add(wh);

    const notch = makeMesh(`synth_wheel_notch_${wIdx}`, notchGeo, matLed, false);
    notch.position.set(wheelBoxX + wxOff, keybedFloorY + 0.014 * S + L.rWheel * 0.96, 0.110 * S);
    animGroup.add(notch);
  }
  wheelGeo.dispose(); notchGeo.dispose();

  // Sculpted White & Black Keys
  const whiteKeyGeo = makeRoundedBox(L.keyW * 0.88, 0.020 * S, 0.162 * S, 0.0035 * S, 1, 2.4);
  const blackKeyGeo = makeRoundedBox(L.keyW * 0.56, 0.018 * S, 0.098 * S, 0.003 * S, 1, 2.4);
  const blackSlots = new Set([0, 1, 3, 4, 5]);
  for (let i = 0; i < L.whiteCount; i++) {
    const kx = keyStartX + (i + 0.5) * L.keyW;
    const wk = makeMesh(`key_white_${i + 1}`, whiteKeyGeo, matIvory);
    wk.position.set(kx, keybedFloorY + 0.017 * S, 0.104 * S);
    animGroup.add(wk);

    if (i < L.whiteCount - 1 && blackSlots.has(i % 7)) {
      const bk = makeMesh(`key_black_${i + 1}`, blackKeyGeo, matEbony);
      bk.position.set(kx + L.keyW * 0.5, keybedFloorY + 0.028 * S, 0.072 * S);
      bk.rotation.x = 0.04;
      animGroup.add(bk);
    }
  }
  whiteKeyGeo.dispose(); blackKeyGeo.dispose();

  // --- Rear I/O Panel, Audio Jacks, Power Switch & Heatsink Fins (back_34 detail) ---
  const jackCollarGeo = makeLatheProfile([
    [0, 0], [L.rJack, 0], [L.rJack, 0.010 * S], [L.rJack * 0.65, 0.010 * S], [0, 0.010 * S]
  ], 10);
  for (let ji = 0; ji < 6; ji++) {
    const jx = -L.innerW * 0.34 + ji * (0.042 * S);
    const jack = makeMesh(`rear_io_jack_${ji + 1}`, jackCollarGeo, matMetal);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.deckBaseY + L.chassisH * 0.52, -L.chassisD * 0.5 - 0.002 * S);
    animGroup.add(jack);
  }
  jackCollarGeo.dispose();

  const finGeo = makeRoundedBox(0.008 * S, L.chassisH * 0.58, 0.020 * S, 0.002 * S, 1, 2.0);
  for (let fi = 0; fi < 5; fi++) {
    const fin = makeMesh(`rear_heatsink_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(L.innerW * 0.24 + fi * (0.022 * S), L.deckBaseY + L.chassisH * 0.50, -L.chassisD * 0.5 - 0.006 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('synth_rear_badge', baseMesh, matRearDecal, [0.22 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Brass Rear Barrel Hinges along Hinge Axis
  const hingeGeo = makeLatheProfile([
    [0, -0.028 * S], [0.013 * S, -0.028 * S], [0.014 * S, 0], [0.013 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  for (const [hIdx, hx] of [[1, -L.innerW * 0.34], [2, L.innerW * 0.34]]) {
    const hinge = makeMesh(`synth_rear_hinge_${hIdx}`, hingeGeo, matBrass);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // --- Hinged Tilt-Up Modular Control Deck (lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: panelTilt
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-panelTilt * 1.82, 0, 0] });

  const lidShellGeo = makeRecessedPanel(L.innerW, L.lidH, L.panelD, 0.024 * S, L.lidRecess, 0.010 * S, { upAxis: '-y' });
  const lidShell = markNamedPart(makeMesh('synth_control_lid', lidShellGeo, matBody));
  lidShell.position.set(0, L.lidH * 0.5, L.panelD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Outer Lid Sculpted Louver Ribs & Carry Clasp (top_down & back_34 polish)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.68, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.2));
  for (let ri = 0; ri < 3; ri++) {
    const rib = makeMesh(`lid_outer_rib_${ri + 1}`, ribGeo, matMetal);
    rib.position.set(0, L.lidH + 0.003 * S, L.panelD * (0.28 + ri * 0.14));
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const clasp = markNamedPart(makeMesh('lid_front_clasp', claspGeo, matBrass));
  clasp.position.set(0, L.lidH * 0.42, L.panelD + 0.006 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  // Inner Anodized Control Faceplate (faces -Y when closed, +Z toward player when open)
  const facePlaneY = L.lidRecess;
  const panelFaceGeo = makeRoundedBox(L.panelInnerW, 0.010 * S, L.panelInnerD, 0.003 * S, 1, 2.2);
  const panelFace = markNamedPart(makeMesh('synth_control_faceplate', panelFaceGeo, matPanel));
  panelFace.position.set(0, facePlaneY + 0.003 * S, L.panelD * 0.5);
  lidOffset.add(panelFace);
  panelFaceGeo.dispose();

  // OLED Oscilloscope Screen + Protective Glass Bezel (upper-left quadrant of open lid)
  const oledW = L.panelInnerW * 0.34;
  const oledH = L.panelInnerD * 0.36;
  const oledX = -L.panelInnerW * 0.27;
  const oledZ = L.panelD * 0.68;

  const oledMountGeo = makeRoundedBox(oledW + 0.018 * S, 0.010 * S, oledH + 0.018 * S, 0.004 * S, 1, 2.2);
  const oledMount = markNamedPart(makeMesh('synth_oled_bezel', oledMountGeo, matMetal));
  oledMount.position.set(oledX, facePlaneY - 0.003 * S, oledZ);
  lidOffset.add(oledMount);
  oledMountGeo.dispose();

  mountSurfaceDecal('synth_oled_screen', oledMount, matOledDecal, [oledW, oledH], {
    face: '-y',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  const oledGlassGeo = makeRoundedBox(oledW + 0.004 * S, 0.003 * S, oledH + 0.004 * S, 0.001 * S, 1, 2.0);
  const oledGlass = makeMesh('synth_oled_glass', oledGlassGeo, matGlass, false);
  oledGlass.position.set(oledX, facePlaneY - 0.012 * S, oledZ);
  lidOffset.add(oledGlass);
  oledGlassGeo.dispose();

  // Rotary Oscillator & Filter Knobs (2 rows x 4 columns on center/right of open panel)
  const knobBodyGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.05, 0.016 * S], [L.rKnob * 0.90, 0.021 * S], [0, 0.021 * S]
  ], 12);
  const knobCapGeo = makeLatheProfile([
    [0, 0.018 * S], [L.rKnob * 0.72, 0.018 * S], [L.rKnob * 0.68, 0.023 * S], [0, 0.023 * S]
  ], 10);
  const knobPointerGeo = makeRoundedBox(0.0035 * S, 0.005 * S, L.rKnob * 0.75, 0.001 * S, 1, 2.0);

  let kIdx = 0;
  for (let row = 0; row < 2; row++) {
    const kz = L.panelD * (0.76 - row * 0.24);
    for (let col = 0; col < 4; col++) {
      kIdx += 1;
      const kx = L.panelInnerW * (-0.02 + col * 0.14);
      const kBody = makeMesh(`synth_knob_${kIdx}`, knobBodyGeo, matRubber);
      kBody.rotation.x = Math.PI;
      kBody.position.set(kx, facePlaneY, kz);
      lidOffset.add(kBody);

      const kCap = makeMesh(`synth_knob_cap_${kIdx}`, knobCapGeo, matBrass);
      kCap.rotation.x = Math.PI;
      kCap.position.set(kx, facePlaneY, kz);
      lidOffset.add(kCap);

      const kPtr = makeMesh(`synth_knob_ptr_${kIdx}`, knobPointerGeo, matIvory);
      kPtr.position.set(kx, facePlaneY - 0.023 * S, kz + L.rKnob * 0.22);
      lidOffset.add(kPtr);
    }
  }
  knobBodyGeo.dispose(); knobCapGeo.dispose(); knobPointerGeo.dispose();

  // ADSR Envelope Fader Sliders + Illuminated Step Sequencer LEDs (lower half of open panel)
  const trackGeo = makeRoundedBox(0.008 * S, 0.006 * S, 0.088 * S, 0.002 * S, 1, 2.0);
  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.015 * S, 0.016 * S, 0.004 * S, 1, 2.2));
  const faderOffsets = [0.022, -0.014, 0.010, -0.024];
  for (let fi = 0; fi < 4; fi++) {
    const fx = -L.panelInnerW * 0.39 + fi * (0.044 * S);
    const fz = L.panelD * 0.28;
    const track = makeMesh(`synth_fader_track_${fi + 1}`, trackGeo, matRubber);
    track.position.set(fx, facePlaneY - 0.003 * S, fz);
    lidOffset.add(track);

    const fCap = makeMesh(`synth_fader_cap_${fi + 1}`, faderCapGeo, matMetal);
    fCap.position.set(fx, facePlaneY - 0.010 * S, fz + faderOffsets[fi] * S);
    lidOffset.add(fCap);
  }
  trackGeo.dispose(); faderCapGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const padBtnGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.2);
  for (let bi = 0; bi < 6; bi++) {
    const bx = L.panelInnerW * (-0.08 + bi * 0.095);
    const bz = L.panelD * 0.24;
    const btn = makeMesh(`synth_seq_pad_${bi + 1}`, padBtnGeo, bi % 2 === 0 ? matIvory : matMetal);
    btn.position.set(bx, facePlaneY - 0.006 * S, bz);
    lidOffset.add(btn);

    const led = makeMesh(`synth_seq_led_${bi + 1}`, ledGeo, matLed, false);
    led.position.set(bx, facePlaneY - 0.005 * S, bz + 0.026 * S);
    lidOffset.add(led);
  }
  ledGeo.dispose(); padBtnGeo.dispose();

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, keybedFloorY + 0.024 * S, -L.chassisD * 0.28], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.panelD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.5 + L.cheekW * 0.90, L.deckBaseY + L.chassisH * 0.60, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_synth_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_synth_lid',
    type: 'box',
    parentNode: lidOffset,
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