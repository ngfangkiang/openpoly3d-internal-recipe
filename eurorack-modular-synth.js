// Asset: eurorack_modular_synth | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hinged 6U portable Eurorack modular synthesizer with lower VCO/VCF/ADSR/Sequencer bay,
// braided patch cables, rear I/O heatsink panel, and upper oscilloscope & VU mixer lid.

export const meta = {
  id: 'eurorack_modular_synth',
  name: 'Eurorack Modular Synth',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'synth', 'eurorack', 'modular', 'music', 'audio', 'studio', 'electronic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of lower 3U modular deck for small accessories or status indicators',
    top_stack: 'Outer top surface of hinged clamshell lid for stacking studio gear when closed',
    slot_1: 'Rear I/O patch port on back panel for audio or MIDI cable routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_classic',
      options: ['walnut_classic', 'stealth_anodized', 'retro_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 0.96,
      step: 0.04
    },
    hasPatchCables: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.72,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Walnut 6U Rig',
      values: { colorway: 'walnut_classic', accentColor: '', rackWidth: 0.78, hasPatchCables: true, openAmount: 0.72, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Travel Skiff',
      values: { colorway: 'stealth_anodized', accentColor: '', rackWidth: 0.56, hasPatchCables: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master 104HP Rig',
      values: { colorway: 'retro_cream', accentColor: '', rackWidth: 0.96, hasPatchCables: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Live Session',
      values: { colorway: 'stealth_anodized', accentColor: '#00E5FF', rackWidth: 0.82, hasPatchCables: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unpatched Vintage Case',
      values: { colorway: 'retro_cream', accentColor: '#FF9E2C', rackWidth: 0.88, hasPatchCables: false, openAmount: 0.55, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_reel_tape_deck',
    'analog_drum_machine',
    'studio_monitor_speaker',
    'retro_crt_oscilloscope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_classic', 'stealth_anodized', 'retro_cream'], 'walnut_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.56, 0.96, 0.78);
  const hasPatchCables = options.hasPatchCables !== undefined ? Boolean(options.hasPatchCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.72);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasPatchCables, openAmount, nightMode, scale: scaleVal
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
      caseWood: '#7A4B2A',
      cheekWood: '#5D351B',
      panelLight: '#C8CFD6',
      panelDark: '#2E343D',
      railMetal: '#B8C4D0',
      knobCap: '#232830',
      brass: '#D4A24C',
      rubber: '#24272D',
      led: '#00E5FF',
      ledWarm: '#FF9E2C',
      cableA: '#D9434E',
      cableB: '#F2B83B',
      cableC: '#2F80ED'
    },
    stealth_anodized: {
      caseWood: '#2A3038',
      cheekWood: '#1D2228',
      panelLight: '#49525E',
      panelDark: '#1F242C',
      railMetal: '#8F9BA8',
      knobCap: '#161A20',
      brass: '#C99746',
      rubber: '#191C21',
      led: '#00E5FF',
      ledWarm: '#FF3B6B',
      cableA: '#00C2D1',
      cableB: '#FF5E7E',
      cableC: '#8E6CFF'
    },
    retro_cream: {
      caseWood: '#E5DCCB',
      cheekWood: '#9C6B3F',
      panelLight: '#D8D4C8',
      panelDark: '#3A4048',
      railMetal: '#C4CCD4',
      knobCap: '#2C323B',
      brass: '#D4A24C',
      rubber: '#2E3238',
      led: '#3FB950',
      ledWarm: '#FF9E2C',
      cableA: '#E06C3A',
      cableB: '#3B8C5A',
      cableC: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_classic;
  const ledHex = resolveHex(accentColor, pal.led);
  const warmLedHex = resolveHex(accentColor, pal.ledWarm);

  const S = scaleVal;
  const baseW = rackWidth * S;
  const baseD = 0.36 * S;
  const footH = 0.024 * S;
  const baseH = 0.142 * S;
  const lidH = 0.118 * S;
  const wallT = 0.032 * S;
  const rimY = footH + baseH;
  const innerW = baseW - wallT * 2 - 0.008 * S;
  const innerD = baseD - wallT * 2 - 0.008 * S;
  const deckY = rimY - 0.038 * S;
  const lidDeckY = lidH * 0.60;
  const hingeZ = -baseD * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, lidH, wallT, rimY, innerW, innerD, deckY, lidDeckY, hingeZ, smooth
  });

  const matCase = makeMat('mat_synth_case', 'wood_natural', {
    color: pal.caseWood,
    roughness: colorway === 'stealth_anodized' ? 0.56 : 0.72,
    metalness: colorway === 'stealth_anodized' ? 0.24 : 0.03,
    microKind: colorway === 'stealth_anodized' ? 'panel_lines' : 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matCheek = makeMat('mat_synth_cheek', 'wood_natural', {
    color: pal.cheekWood,
    roughness: 0.70,
    metalness: 0.04,
    microKind: 'wood'
  });
  const matPanelLight = makeMat('mat_panel_light', 'primary_surface', {
    color: pal.panelLight,
    roughness: 0.36,
    metalness: 0.42,
    hdrMetalness: 0.72,
    microKind: 'panel_lines'
  });
  const matPanelDark = makeMat('mat_panel_dark', 'secondary_trim', {
    color: pal.panelDark,
    roughness: 0.48,
    metalness: 0.22,
    microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_synth_metal', 'metal_hardware', {
    color: pal.railMetal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_synth_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matKnob = makeMat('mat_synth_knob', 'secondary_trim', {
    color: pal.knobCap,
    roughness: 0.44,
    metalness: 0.08,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_synth_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_synth_glass', 'glass_clear', {
    color: '#A8E4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  });
  const matLedMain = makeMat('mat_led_main', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedWarm = makeMat('mat_led_warm', 'emissive_core', {
    color: warmLedHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: warmLedHex,
    emissiveIntensity: nightMode ? 1.35 : 0.30,
    dayEmissive: warmLedHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: warmLedHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matCableA = makeMat('mat_cable_a', 'cloth_accent', {
    color: pal.cableA, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matCableB = makeMat('mat_cable_b', 'cloth_accent', {
    color: pal.cableB, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matCableC = makeMat('mat_cable_c', 'cloth_accent', {
    color: pal.cableC, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });

  const matOscDecal = makeCanvasDecal('mat_osc_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#08181D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
    ctx2d.lineWidth = 2;
    for (let gx = 1; gx < 8; gx++) {
      const x = (w / 8) * gx;
      ctx2d.beginPath(); ctx2d.moveTo(x, 16); ctx2d.lineTo(x, h - 16); ctx2d.stroke();
    }
    for (let gy = 1; gy < 4; gy++) {
      const y = (h / 4) * gy;
      ctx2d.beginPath(); ctx2d.moveTo(16, y); ctx2d.lineTo(w - 16, y); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let i = 0; i <= 96; i++) {
      const t = i / 96;
      const x = 18 + t * (w - 36);
      const y = h * 0.5 + Math.sin(t * Math.PI * 6) * (h * 0.24) * Math.sin(t * Math.PI);
      if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#8CF6FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('VCO 440Hz  +5V', 22, 42, w - 44);
    ctx2d.strokeStyle = '#1D5E6B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.18,
    metalness: 0.05,
    emissive: '#00E5FF',
    emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 1.15
  });

  const matVuDecal = makeCanvasDecal('mat_vu_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF4DA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A2F36';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2A2F36';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 28, w * 0.32, Math.PI * 1.18, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D9434E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 28, w * 0.32, Math.PI * 1.65, Math.PI * 1.84);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D9434E';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + 44);
    ctx2d.lineTo(cx + 38, cy - 36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VU', cx, cy + 78, w * 0.5);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.24,
    metalness: 0.04,
    emissive: '#FFCC80',
    emissiveIntensity: nightMode ? 0.65 : 0.08,
    dayEmissive: '#FFCC80',
    dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFCC80',
    nightEmissiveIntensity: 0.65
  });

  const matBrandDecal = makeCanvasDecal('mat_brand_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E7D0';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EURORACK 6U', w * 0.5, h * 0.62, w - 40);
  }, { width: 256, height: 80, roughness: 0.32, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_classic;
    const lHex = rHex(applied.accentColor, p.led);
    const wHex = rHex(applied.accentColor, p.ledWarm);
    if (matByName.mat_synth_case) matByName.mat_synth_case.color.set(p.caseWood);
    if (matByName.mat_synth_cheek) matByName.mat_synth_cheek.color.set(p.cheekWood);
    if (matByName.mat_panel_light) matByName.mat_panel_light.color.set(p.panelLight);
    if (matByName.mat_panel_dark) matByName.mat_panel_dark.color.set(p.panelDark);
    if (matByName.mat_synth_metal) matByName.mat_synth_metal.color.set(p.railMetal);
    if (matByName.mat_synth_brass) matByName.mat_synth_brass.color.set(p.brass);
    if (matByName.mat_synth_knob) matByName.mat_synth_knob.color.set(p.knobCap);
    if (matByName.mat_synth_rubber) matByName.mat_synth_rubber.color.set(p.rubber);
    if (matByName.mat_cable_a) matByName.mat_cable_a.color.set(p.cableA);
    if (matByName.mat_cable_b) matByName.mat_cable_b.color.set(p.cableB);
    if (matByName.mat_cable_c) matByName.mat_cable_c.color.set(p.cableC);
    if (matByName.mat_led_main) {
      matByName.mat_led_main.color.set(lHex);
      setDayEmissive(matByName.mat_led_main, lHex, 0.35);
      setNightEmissive(matByName.mat_led_main, lHex, 1.45);
    }
    if (matByName.mat_led_warm) {
      matByName.mat_led_warm.color.set(wHex);
      setDayEmissive(matByName.mat_led_warm, wHex, 0.30);
      setNightEmissive(matByName.mat_led_warm, wHex, 1.35);
    }
    if (matByName.mat_osc_screen_decal) {
      setDayEmissive(matByName.mat_osc_screen_decal, lHex, 0.35);
      setNightEmissive(matByName.mat_osc_screen_decal, lHex, 1.15);
    }
    if (matByName.mat_vu_dial_decal) {
      setDayEmissive(matByName.mat_vu_dial_decal, '#FFCC80', 0.08);
      setNightEmissive(matByName.mat_vu_dial_decal, '#FFCC80', 0.65);
    }
  });

  // ---- Lower 3U Skiff Enclosure & Sculpted Side Cheeks ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.62, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('synth_base', baseGeo, matCase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.baseH + 0.014 * S, L.baseD + 0.016 * S, 0.009 * S, 2, L.smooth));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = markNamedPart(makeMesh(`synth_cheek_${sideTag}`, cheekGeo, matCheek));
    cheek.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.5, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const rFoot = 0.026 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.88, 0], [rFoot, L.footH * 0.35], [rFoot * 0.92, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`synth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), 0, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front carrying handle & twin chrome toggle latches
  const handleBarGeo = makeRoundedBox(0.16 * S, 0.022 * S, 0.024 * S, 0.009 * S, 2, L.smooth);
  const handleBar = markNamedPart(makeMesh('front_carry_handle', handleBarGeo, matRubber));
  handleBar.position.set(0, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `handle_bracket_${sideTag}`,
      [sx * 0.068 * S, L.footH + L.baseH * 0.46, L.baseD * 0.5 - 0.008 * S],
      [sx * 0.068 * S, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.026 * S],
      0.009 * S,
      matMetal,
      { parent: animGroup, radialSeg: 8 }
    );
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.054 * S, 0.016 * S, 0.005 * S, 1, 2.8));
    const latch = makeMesh(`front_latch_${sideTag}`, latchGeo, matMetal);
    latch.position.set(sx * (L.baseW * 0.34), L.rimY - 0.026 * S, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(latch);
    latchGeo.dispose();
  }

  // ---- Rear I/O Panel, Heatsink Fins & Barrel Hinges (Back-3/4 Polish) ----
  const ioBayGeo = makeRecessedPanel(0.24 * S, 0.072 * S, 0.020 * S, 0.012 * S, 0.010 * S, 0.004 * S, { face: '-z' });
  const ioBay = markNamedPart(makeMesh('rear_io_bay', ioBayGeo, matPanelDark));
  ioBay.position.set(-L.baseW * 0.16, L.footH + L.baseH * 0.48, L.hingeZ - 0.005 * S);
  animGroup.add(ioBay);
  ioBayGeo.dispose();

  const pwrSwitchGeo = makeRoundedBox(0.026 * S, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const pwrSwitch = makeMesh('rear_power_switch', pwrSwitchGeo, matCableA);
  pwrSwitch.position.set(-L.baseW * 0.16 - 0.072 * S, L.footH + L.baseH * 0.48, L.hingeZ - 0.010 * S);
  animGroup.add(pwrSwitch);
  pwrSwitchGeo.dispose();

  const rRearJack = 0.011 * S;
  const rearJackGeo = makeLatheProfile([
    [0, 0], [rRearJack, 0], [rRearJack, 0.014 * S], [rRearJack * 0.65, 0.018 * S], [0, 0.018 * S]
  ], 10);
  for (const [jIdx, jx] of [[1, -0.010], [2, 0.032], [3, 0.074]]) {
    const rj = makeMesh(`rear_io_jack_${jIdx}`, rearJackGeo, matBrass);
    rj.rotation.x = -Math.PI * 0.5;
    rj.position.set(-L.baseW * 0.16 + jx * S, L.footH + L.baseH * 0.48, L.hingeZ - 0.004 * S);
    animGroup.add(rj);
  }
  rearJackGeo.dispose();

  const finGeo = makeRoundedBox(0.010 * S, 0.068 * S, 0.018 * S, 0.003 * S, 1, 2.8);
  for (let f = 0; f < 5; f++) {
    const fin = makeMesh(`rear_heatsink_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(L.baseW * 0.16 + (f - 2) * 0.024 * S, L.footH + L.baseH * 0.48, L.hingeZ - 0.007 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const rHinge = 0.013 * S;
  const hingeGeo = makeLatheProfile([
    [0, -0.028 * S], [rHinge, -0.028 * S], [rHinge, 0.028 * S], [0, 0.028 * S]
  ], 10);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hinge = makeMesh(`rear_hinge_${sideTag}`, hingeGeo, matMetal);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * (L.baseW * 0.34), L.rimY, L.hingeZ - 0.004 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // ---- Lower 3U Modular Bay: Rails, 4 Modules, Knobs, Faders, Jacks & LEDs ----
  const railGeo = makeRoundedBox(L.innerW, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.8);
  for (const [rTag, rz] of [['front', L.innerD * 0.5 - 0.008 * S], ['rear', -L.innerD * 0.5 + 0.008 * S]]) {
    const rail = makeMesh(`eurorack_rail_${rTag}`, railGeo, matMetal);
    rail.position.set(0, L.deckY - 0.002 * S, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const modGap = 0.006 * S;
  const modW = (L.innerW - modGap * 3) * 0.25;
  const modD = L.innerD - 0.018 * S;
  const modH = 0.012 * S;
  const modTopY = L.deckY + modH * 0.5;

  const rKnobLg = 0.021 * S;
  const rKnobMd = 0.015 * S;
  const rKnobSm = 0.011 * S;
  const knobLgGeo = makeLatheProfile([
    [0, 0], [rKnobLg, 0], [rKnobLg, 0.006 * S], [rKnobLg * 0.78, 0.008 * S],
    [rKnobLg * 0.72, 0.024 * S], [rKnobLg * 0.58, 0.027 * S], [0, 0.027 * S]
  ], 12);
  const knobMdGeo = makeLatheProfile([
    [0, 0], [rKnobMd, 0], [rKnobMd, 0.005 * S], [rKnobMd * 0.76, 0.007 * S],
    [rKnobMd * 0.70, 0.020 * S], [rKnobMd * 0.56, 0.023 * S], [0, 0.023 * S]
  ], 10);
  const knobSmGeo = makeLatheProfile([
    [0, 0], [rKnobSm, 0], [rKnobSm * 0.82, 0.015 * S], [rKnobSm * 0.65, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const rJack = 0.0085 * S;
  const jackGeo = makeLatheProfile([
    [0, 0], [rJack, 0], [rJack, 0.008 * S], [rJack * 0.68, 0.011 * S], [0, 0.011 * S]
  ], 8);
  const rLed = 0.0055 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
  const screwGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.005 * S, 6);

  const moduleConfigs = [
    { name: 'module_vco', mat: matPanelLight },
    { name: 'module_vcf', mat: matPanelDark },
    { name: 'module_adsr', mat: matPanelLight },
    { name: 'module_seq', mat: matPanelDark }
  ];
  const jackAnchors = [];

  for (let m = 0; m < 4; m++) {
    const mx = -L.innerW * 0.5 + modW * 0.5 + m * (modW + modGap);
    const panelGeo = makeRoundedBox(modW, modH, modD, 0.003 * S, 1, 2.8);
    const panel = markNamedPart(makeMesh(moduleConfigs[m].name, panelGeo, moduleConfigs[m].mat));
    panel.position.set(mx, L.deckY, 0);
    animGroup.add(panel);
    panelGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const sc = makeMesh(`mod_${m + 1}_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matMetal);
        sc.position.set(mx + sx * (modW * 0.39), modTopY + 0.001 * S, sz * (modD * 0.45));
        animGroup.add(sc);
      }
    }

    if (m === 0) {
      // VCO: 2 medium knobs + 1 small fine-tune knob + 3 jacks
      for (const [kIdx, kz] of [[1, -0.058], [2, 0.008]]) {
        const kn = makeMesh(`vco_knob_${kIdx}`, knobMdGeo, matKnob);
        kn.position.set(mx, modTopY - 0.001 * S, kz * S);
        animGroup.add(kn);
      }
      const fineKn = makeMesh('vco_fine_knob', knobSmGeo, matBrass);
      fineKn.position.set(mx - modW * 0.24, modTopY - 0.001 * S, -0.025 * S);
      animGroup.add(fineKn);
      const vcoLed = makeMesh('vco_pulse_led', ledGeo, matLedMain, false);
      vcoLed.position.set(mx + modW * 0.24, modTopY + 0.002 * S, -0.058 * S);
      animGroup.add(vcoLed);
      for (let j = 0; j < 3; j++) {
        const jx = mx + (j - 1) * (modW * 0.28);
        const jz = modD * 0.30;
        const jk = makeMesh(`vco_jack_${j + 1}`, jackGeo, matMetal);
        jk.position.set(jx, modTopY - 0.001 * S, jz);
        animGroup.add(jk);
        jackAnchors.push([jx, modTopY + 0.010 * S, jz]);
      }
    } else if (m === 1) {
      // VCF: 1 hero large cutoff knob + 2 medium knobs + 3 jacks
      const cutKn = markNamedPart(makeMesh('vcf_cutoff_knob', knobLgGeo, matKnob));
      cutKn.position.set(mx, modTopY - 0.001 * S, -0.044 * S);
      animGroup.add(cutKn);
      for (const [kIdx, kx] of [[1, -0.25], [2, 0.25]]) {
        const kn = makeMesh(`vcf_res_knob_${kIdx}`, knobSmGeo, matKnob);
        kn.position.set(mx + kx * modW, modTopY - 0.001 * S, 0.022 * S);
        animGroup.add(kn);
      }
      const vcfLed = makeMesh('vcf_peak_led', ledGeo, matLedWarm, false);
      vcfLed.position.set(mx + modW * 0.28, modTopY + 0.002 * S, -0.072 * S);
      animGroup.add(vcfLed);
      for (let j = 0; j < 3; j++) {
        const jx = mx + (j - 1) * (modW * 0.28);
        const jz = modD * 0.30;
        const jk = makeMesh(`vcf_jack_${j + 1}`, jackGeo, matBrass);
        jk.position.set(jx, modTopY - 0.001 * S, jz);
        animGroup.add(jk);
        jackAnchors.push([jx, modTopY + 0.010 * S, jz]);
      }
    } else if (m === 2) {
      // ADSR: 4 vertical slide faders + 2 gate jacks
      const trackGeo = makeRoundedBox(0.008 * S, 0.004 * S, modD * 0.48, 0.002 * S, 1, 2.4);
      const capGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.6);
      const sliderOffsets = [-0.028, 0.016, -0.006, 0.026];
      for (let f = 0; f < 4; f++) {
        const fx = mx + (f - 1.5) * (modW * 0.21);
        const tr = makeMesh(`adsr_track_${f + 1}`, trackGeo, matRubber);
        tr.position.set(fx, modTopY + 0.001 * S, -0.018 * S);
        animGroup.add(tr);
        const cp = makeMesh(`adsr_fader_${f + 1}`, capGeo, f === 0 ? matCableA : matKnob);
        cp.position.set(fx, modTopY + 0.008 * S, -0.018 * S + sliderOffsets[f] * S);
        animGroup.add(cp);
      }
      trackGeo.dispose(); capGeo.dispose();
      for (const [jIdx, jxOff] of [[1, -0.24], [2, 0.24]]) {
        const jx = mx + jxOff * modW;
        const jz = modD * 0.30;
        const jk = makeMesh(`adsr_jack_${jIdx}`, jackGeo, matMetal);
        jk.position.set(jx, modTopY - 0.001 * S, jz);
        animGroup.add(jk);
        jackAnchors.push([jx, modTopY + 0.010 * S, jz]);
      }
    } else {
      // Step Sequencer: 4 mini knobs + 6 glowing step LEDs + 2 clock jacks
      for (let k = 0; k < 4; k++) {
        const kx = mx + ((k % 2) === 0 ? -0.23 : 0.23) * modW;
        const kz = (k < 2 ? -0.056 : 0.004) * S;
        const kn = makeMesh(`seq_step_knob_${k + 1}`, knobSmGeo, matKnob);
        kn.position.set(kx, modTopY - 0.001 * S, kz);
        animGroup.add(kn);
      }
      for (let l = 0; l < 6; l++) {
        const lx = mx + (l - 2.5) * (modW * 0.145);
        const ledMat = (l === 1 || l === 4) ? matLedWarm : matLedMain;
        const stepLed = makeMesh(`seq_step_led_${l + 1}`, ledGeo, ledMat, false);
        stepLed.position.set(lx, modTopY + 0.002 * S, 0.044 * S);
        animGroup.add(stepLed);
      }
      for (const [jIdx, jxOff] of [[1, -0.24], [2, 0.24]]) {
        const jx = mx + jxOff * modW;
        const jz = modD * 0.30;
        const jk = makeMesh(`seq_jack_${jIdx}`, jackGeo, matBrass);
        jk.position.set(jx, modTopY - 0.001 * S, jz);
        animGroup.add(jk);
        jackAnchors.push([jx, modTopY + 0.010 * S, jz]);
      }
    }
  }

  // ---- Braided Patch Cables (Structure Toggle) ----
  if (hasPatchCables && jackAnchors.length >= 10) {
    const rPlug = 0.0068 * S;
    const plugGeo = makeLatheProfile([
      [0, 0], [rPlug, 0], [rPlug, 0.018 * S], [rPlug * 0.72, 0.022 * S], [0, 0.022 * S]
    ], 8);
    const cablePairs = [
      { a: 0, b: 3, mat: matCableA, lift: 0.044 * S, bulgeZ: 0.026 * S },
      { a: 2, b: 6, mat: matCableB, lift: 0.050 * S, bulgeZ: 0.034 * S },
      { a: 4, b: 8, mat: matCableC, lift: 0.042 * S, bulgeZ: 0.020 * S },
      { a: 5, b: 9, mat: matCableA, lift: 0.038 * S, bulgeZ: -0.018 * S }
    ];
    const rCable = 0.0046 * S;
    for (let c = 0; c < cablePairs.length; c++) {
      const cfg = cablePairs[c];
      const pA = jackAnchors[cfg.a];
      const pB = jackAnchors[cfg.b];
      const plugA = makeMesh(`patch_plug_${c + 1}_a`, plugGeo, matMetal);
      plugA.position.set(pA[0], pA[1] - 0.002 * S, pA[2]);
      animGroup.add(plugA);
      const plugB = makeMesh(`patch_plug_${c + 1}_b`, plugGeo, matMetal);
      plugB.position.set(pB[0], pB[1] - 0.002 * S, pB[2]);
      animGroup.add(plugB);

      const midX = (pA[0] + pB[0]) * 0.5;
      const midZ = (pA[2] + pB[2]) * 0.5 + cfg.bulgeZ;
      const topY = Math.max(pA[1], pB[1]) + cfg.lift;
      const pts = [
        [pA[0], pA[1] + 0.016 * S, pA[2]],
        [pA[0] * 0.72 + pB[0] * 0.28, topY * 0.92 + pA[1] * 0.08, pA[2] + cfg.bulgeZ * 0.65],
        [midX, topY, midZ],
        [pA[0] * 0.28 + pB[0] * 0.72, topY * 0.92 + pB[1] * 0.08, pB[2] + cfg.bulgeZ * 0.65],
        [pB[0], pB[1] + 0.016 * S, pB[2]]
      ];
      const cableGeo = makeTaperedTube(pts, rCable, 14, 7);
      const cable = markNamedPart(makeMesh(`patch_cable_${c + 1}`, cableGeo, cfg.mat));
      animGroup.add(cable);
      cableGeo.dispose();
    }
    plugGeo.dispose();
  }

  // ---- Hinged Upper 3U Clamshell Lid (Oscilloscope + VU Master Mixer) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.72, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT, L.lidH * 0.65, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('synth_lid', lidGeo, matCase));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Exterior top-down lid polish: brand plate, reinforcement ribs, rubber bumpers
  const lidEmblemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.012 * S, 0.076 * S, 0.004 * S, 1, 2.8));
  const lidEmblem = markNamedPart(makeMesh('lid_brand_plate', lidEmblemGeo, matMetal));
  lidEmblem.position.set(0, L.lidH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(lidEmblem);
  lidEmblemGeo.dispose();

  mountSurfaceDecal('lid_brand_decal', lidEmblem, matBrandDecal, [0.22 * S, 0.064 * S], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const ribGeo = makeRoundedBox(0.022 * S, 0.010 * S, L.baseD * 0.72, 0.004 * S, 1, 2.6);
  const bumperGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.044 * S, 0.006 * S, 1, 2.6);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rib = makeMesh(`lid_top_rib_${sideTag}`, ribGeo, matCheek);
    rib.position.set(sx * (L.baseW * 0.30), L.lidH + 0.003 * S, L.baseD * 0.5);
    lidOffset.add(rib);
    for (const [fTag, zOff] of [['f', L.baseD - 0.036 * S], ['b', 0.036 * S]]) {
      const bmp = makeMesh(`lid_bumper_${sideTag}_${fTag}`, bumperGeo, matRubber);
      bmp.position.set(sx * (L.baseW * 0.5 - 0.036 * S), L.lidH + 0.003 * S, zOff);
      lidOffset.add(bmp);
    }
  }
  ribGeo.dispose(); bumperGeo.dispose();

  // Upper 3U interior deck (faces -Y when closed, rotates to face +Z when open)
  const oscW = L.innerW * 0.54;
  const mixerW = L.innerW - oscW - modGap;
  const upperD = L.innerD - 0.016 * S;
  const oscX = -L.innerW * 0.5 + oscW * 0.5;
  const mixerX = L.innerW * 0.5 - mixerW * 0.5;
  const upperFaceY = L.lidDeckY - modH * 0.5;

  const oscPanelGeo = makeRecessedPanel(oscW, 0.022 * S, upperD, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '-y' });
  const oscPanel = markNamedPart(makeMesh('upper_oscilloscope_module', oscPanelGeo, matPanelDark));
  oscPanel.position.set(oscX, L.lidDeckY + 0.005 * S, L.baseD * 0.5);
  lidOffset.add(oscPanel);
  oscPanelGeo.dispose();

  const oscBackGeo = makeRoundedBox(oscW - 0.048 * S, 0.008 * S, upperD - 0.048 * S, 0.002 * S, 1, 2.8);
  const oscBack = makeMesh('osc_screen_backing', oscBackGeo, matRubber);
  oscBack.position.set(oscX, L.lidDeckY + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(oscBack);
  oscBackGeo.dispose();

  mountSurfaceDecal('osc_screen_decal', oscBack, matOscDecal, [(oscW - 0.056 * S), (upperD - 0.056 * S)], {
    face: '-y',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const oscGlassGeo = makeRoundedBox(oscW - 0.046 * S, 0.004 * S, upperD - 0.046 * S, 0.002 * S, 1, 2.8);
  const oscGlass = makeMesh('osc_screen_glass', oscGlassGeo, matGlass, false);
  oscGlass.position.set(oscX, L.lidDeckY - 0.005 * S, L.baseD * 0.5);
  lidOffset.add(oscGlass);
  oscGlassGeo.dispose();

  // Upper Right: Master Mixer + Circular VU Meter
  const mixerPanelGeo = makeRoundedBox(mixerW, modH, upperD, 0.003 * S, 1, 2.8);
  const mixerPanel = markNamedPart(makeMesh('upper_mixer_module', mixerPanelGeo, matPanelLight));
  mixerPanel.position.set(mixerX, L.lidDeckY, L.baseD * 0.5);
  lidOffset.add(mixerPanel);
  mixerPanelGeo.dispose();

  const rVu = Math.min(mixerW * 0.34, upperD * 0.24);
  const vuBezelGeo = makeLatheProfile([
    [0, 0], [rVu * 1.12, 0], [rVu * 1.12, 0.010 * S], [rVu * 0.96, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const vuBezel = markNamedPart(makeMesh('vu_meter_housing', vuBezelGeo, matKnob));
  vuBezel.rotation.x = Math.PI;
  vuBezel.position.set(mixerX, upperFaceY + 0.002 * S, L.baseD * 0.5 - upperD * 0.19);
  lidOffset.add(vuBezel);
  vuBezelGeo.dispose();

  mountSurfaceDecal('vu_dial_decal', vuBezel, matVuDecal, [rVu * 1.78, rVu * 1.78], {
    face: '-y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  for (let k = 0; k < 3; k++) {
    const kn = makeMesh(`mixer_knob_${k + 1}`, knobSmGeo, k === 2 ? matBrass : matKnob);
    kn.rotation.x = Math.PI;
    kn.position.set(mixerX + (k - 1) * (mixerW * 0.28), upperFaceY + 0.001 * S, L.baseD * 0.5 + upperD * 0.22);
    lidOffset.add(kn);
  }
  for (let b = 0; b < 4; b++) {
    const bLed = makeMesh(`mixer_meter_led_${b + 1}`, ledGeo, b === 3 ? matLedWarm : matLedMain, false);
    bLed.position.set(mixerX + (b - 1.5) * (mixerW * 0.16), upperFaceY - 0.002 * S, L.baseD * 0.5 + upperD * 0.05);
    lidOffset.add(bLed);
  }

  knobLgGeo.dispose(); knobMdGeo.dispose(); knobSmGeo.dispose();
  jackGeo.dispose(); ledGeo.dispose(); screwGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.rimY - 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.16 + 0.032 * S, L.footH + L.baseH * 0.48, L.hingeZ - 0.022 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_synth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_synth_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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