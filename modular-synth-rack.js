// Asset: modular_synth_rack | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'modular_synth_rack',
  name: 'Modular Synth Rack',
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
  affordances: ['placeable_floor', 'interactive_prop', 'hinge_mechanism', 'customizable_colorway'],
  sceneTags: ['retro', 'synth', 'modular', 'audio', 'music', 'studio', 'eurorack', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of lower sequencer deck for small studio accessories or status VFX',
    top_stack: 'Top outer deck of upper case when closed for stacking drum machines or tape reels',
    slot_1: 'Right-side cheek jack bay for external headphones or audio monitor patch'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_vintage',
      options: ['walnut_vintage', 'studio_obsidian', 'cream_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.16,
      step: 0.06
    },
    hasPatchCables: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasKeyboardDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      label: 'Vintage Walnut 7U Rack',
      values: { colorway: 'walnut_vintage', accentColor: '', rackWidth: 0.94, hasPatchCables: true, hasKeyboardDock: true, openAmount: 0.85, nightMode: false }
    },
    compact_min: {
      label: 'Closed Travel Case',
      values: { colorway: 'studio_obsidian', accentColor: '', rackWidth: 0.74, hasPatchCables: false, hasKeyboardDock: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Master Studio Console',
      values: { colorway: 'walnut_vintage', accentColor: '#FF9E2C', rackWidth: 1.16, hasPatchCables: true, hasKeyboardDock: true, openAmount: 0.90, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Acid Session',
      values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', rackWidth: 0.98, hasPatchCables: true, hasKeyboardDock: false, openAmount: 0.85, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cream Lab Sequencer',
      values: { colorway: 'cream_lab', accentColor: '#FF3B6B', rackWidth: 0.86, hasPatchCables: false, hasKeyboardDock: true, openAmount: 0.72, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_drum_machine',
    'studio_monitor_speaker',
    'analog_tape_recorder',
    'synth_patch_cable_stand'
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

  const colorway = pick(options.colorway, ['walnut_vintage', 'studio_obsidian', 'cream_lab'], 'walnut_vintage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.74, 1.16, 0.94);
  const hasPatchCables = options.hasPatchCables !== undefined ? Boolean(options.hasPatchCables) : true;
  const hasKeyboardDock = options.hasKeyboardDock !== undefined ? Boolean(options.hasKeyboardDock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasPatchCables, hasKeyboardDock, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    walnut_vintage:  { wood: '#7D4F2D', panel: '#C2C9D1', dark: '#2E333B', metal: '#B8C4D0', brass: '#D4A24C', knob: '#3A414A', keyW: '#F7F2E4', led: '#00E5FF', ledAlt: '#FF9E2C', cableA: '#D94141', cableB: '#E69B2E', cableC: '#2B9EB3' },
    studio_obsidian: { wood: '#363C47', panel: '#49515E', dark: '#22262E', metal: '#A6B2BF', brass: '#C89B45', knob: '#2C323B', keyW: '#EAEFF5', led: '#00E5FF', ledAlt: '#FF3B6B', cableA: '#FF3B6B', cableB: '#00C8E0', cableC: '#FFB020' },
    cream_lab:       { wood: '#D9CFC0', panel: '#E8E3D8', dark: '#39404A', metal: '#AEB9C4', brass: '#D49A3A', knob: '#46505C', keyW: '#FFFDF7', led: '#FF3B6B', ledAlt: '#3FB950', cableA: '#E04F33', cableB: '#2F6FD6', cableC: '#3B8C5A' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_vintage;
  const ledHex = resolveHex(accentColor, pal.led);

  const baseW = rackWidth;
  const baseH = 0.21;
  const baseD = 0.44;
  const footH = 0.028;
  const wallT = 0.032;
  const recessD = 0.095;
  const lidH = 0.165;
  const lidRecessD = 0.112;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2 - 0.012;
  const innerD = baseD - wallT * 2 - 0.012;
  const lowerPanelY = lidHingeY - recessD + 0.014;
  const upperPanelY = lidRecessD - 0.014;
  const keybedD = 0.21;
  const keybedH = 0.115;
  const cheekT = 0.024;
  const L = strictLayout({
    baseW, baseH, baseD, footH, wallT, recessD, lidH, lidRecessD,
    lidHingeY, lidHingeZ, innerW, innerD, lowerPanelY, upperPanelY,
    keybedD, keybedH, cheekT, hasPatchCables, hasKeyboardDock
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matCase = makeMat('mat_synth_case', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: colorway === 'walnut_vintage' ? 'wood' : 'panel_lines'
  });
  const matPanel = makeMat('mat_synth_panel', 'primary_surface', {
    color: pal.panel, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.78,
    microTexture: true, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_synth_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_synth_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_synth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKnob = makeMat('mat_synth_knob', 'secondary_trim', {
    color: pal.knob, roughness: 0.46, metalness: 0.06,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matKeyW = makeMat('mat_synth_key_w', 'cloth_accent', {
    color: pal.keyW, roughness: 0.34, metalness: 0.02
  });
  const matGlass = makeMat('mat_synth_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false
  });
  const matLed = makeMat('mat_synth_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedAlt = makeMat('mat_synth_led_alt', 'emissive_core', {
    color: pal.ledAlt, roughness: 0.14, metalness: 0.10,
    emissive: pal.ledAlt, emissiveIntensity: nightMode ? 1.25 : 0.28,
    dayEmissive: pal.ledAlt, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.ledAlt, nightEmissiveIntensity: 1.25
  });
  const matCableA = makeMat('mat_cable_a', 'cloth_accent', { color: pal.cableA, roughness: 0.62, metalness: 0.02 });
  const matCableB = makeMat('mat_cable_b', 'cloth_accent', { color: pal.cableB, roughness: 0.62, metalness: 0.02 });
  const matCableC = makeMat('mat_cable_c', 'cloth_accent', { color: pal.cableC, roughness: 0.62, metalness: 0.02 });

  const matOscDecal = makeCanvasDecal('mat_osc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#071B1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.24)';
    ctx2d.lineWidth = 2;
    for (let gx = 1; gx < 8; gx++) {
      ctx2d.beginPath();
      ctx2d.moveTo((w / 8) * gx, 14);
      ctx2d.lineTo((w / 8) * gx, h - 14);
      ctx2d.stroke();
    }
    for (let gy = 1; gy < 4; gy++) {
      ctx2d.beginPath();
      ctx2d.moveTo(14, (h / 4) * gy);
      ctx2d.lineTo(w - 14, (h / 4) * gy);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00F5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let i = 0; i <= 80; i++) {
      const t = i / 80;
      const px = 18 + t * (w - 36);
      const py = h * 0.52 - Math.sin(t * Math.PI * 4.5) * (h * 0.26) - Math.sin(t * Math.PI * 13.5) * (h * 0.05);
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const px = 18 + t * (w - 36);
      const py = h * 0.52 + (((t * 3) % 1) - 0.5) * (h * 0.28);
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#8CF7FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('VCO-1  440Hz  SYNC', 22, 34, w - 44);
    ctx2d.fillStyle = '#FFBE55';
    ctx2d.fillText('LFO 2.4Hz  +12V', 22, h - 18, w - 44);
  }, {
    width: 512, height: 256, roughness: 0.20, metalness: 0.05, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.42,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matVuDecal = makeCanvasDecal('mat_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7E7C0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A2E1E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 1.12, h * 0.86, Math.PI * 1.20, Math.PI * 1.66);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 1.12, h * 0.86, Math.PI * 1.66, Math.PI * 1.80);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E1A14';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.96);
    ctx2d.lineTo(w * 0.67, h * 0.26);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B2418';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VU  dB', w * 0.5, h * 0.78, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.25, metalness: 0.04, transparent: false,
    dayEmissive: '#FFBE6B', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.95
  });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E7CE';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPENPOLY MODULAR 7U', w * 0.5, 52, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('OP-700  ANALOG  12V DC', w * 0.5, 92, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.32, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_vintage;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_synth_case) matByName.mat_synth_case.color.set(p.wood);
    if (matByName.mat_synth_panel) matByName.mat_synth_panel.color.set(p.panel);
    if (matByName.mat_synth_dark) matByName.mat_synth_dark.color.set(p.dark);
    if (matByName.mat_synth_metal) matByName.mat_synth_metal.color.set(p.metal);
    if (matByName.mat_synth_brass) matByName.mat_synth_brass.color.set(p.brass);
    if (matByName.mat_synth_knob) matByName.mat_synth_knob.color.set(p.knob);
    if (matByName.mat_synth_key_w) matByName.mat_synth_key_w.color.set(p.keyW);
    if (matByName.mat_cable_a) matByName.mat_cable_a.color.set(p.cableA);
    if (matByName.mat_cable_b) matByName.mat_cable_b.color.set(p.cableB);
    if (matByName.mat_cable_c) matByName.mat_cable_c.color.set(p.cableC);
    if (matByName.mat_synth_led) {
      matByName.mat_synth_led.color.set(lHex);
      setDayEmissive(matByName.mat_synth_led, lHex, 0.35);
      setNightEmissive(matByName.mat_synth_led, lHex, 1.45);
    }
    if (matByName.mat_synth_led_alt) {
      matByName.mat_synth_led_alt.color.set(p.ledAlt);
      setDayEmissive(matByName.mat_synth_led_alt, p.ledAlt, 0.28);
      setNightEmissive(matByName.mat_synth_led_alt, p.ledAlt, 1.25);
    }
    if (matByName.mat_osc_decal) {
      setDayEmissive(matByName.mat_osc_decal, lHex, 0.42);
      setNightEmissive(matByName.mat_osc_decal, lHex, 1.25);
    }
    if (matByName.mat_vu_decal) {
      setDayEmissive(matByName.mat_vu_decal, '#FFBE6B', 0.24);
      setNightEmissive(matByName.mat_vu_decal, '#FF9E2C', 0.95);
    }
  });

  // ---- Shared Component Geometries ----
  const rFoot = 0.028;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.86, 0], [rFoot, L.footH * 0.35],
    [rFoot * 0.92, L.footH], [0, L.footH]
  ], 12);
  const rKnobSmall = 0.017;
  const knobSmallGeo = makeLatheProfile([
    [0, 0], [rKnobSmall * 1.15, 0], [rKnobSmall * 1.15, 0.005],
    [rKnobSmall, 0.007], [rKnobSmall * 0.86, 0.024], [0, 0.026]
  ], 12);
  const rKnobHero = 0.029;
  const knobHeroGeo = makeLatheProfile([
    [0, 0], [rKnobHero * 1.16, 0], [rKnobHero * 1.16, 0.006],
    [rKnobHero, 0.009], [rKnobHero * 0.88, 0.030], [0, 0.032]
  ], 16);
  const rJack = 0.0095;
  const jackGeo = makeLatheProfile([
    [0, 0], [rJack * 1.25, 0], [rJack * 1.25, 0.006],
    [rJack * 0.85, 0.009], [0, 0.009]
  ], 8);
  const jackHoleGeo = new THREE.CylinderGeometry(0.0045, 0.0045, 0.004, 8);
  const ledGeo = new THREE.SphereGeometry(0.0065, 8, 6);
  const knobCapGeo = makeRoundedBox(0.0045, 0.004, 0.012, 0.001, 1, 2.5);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.044, 0.044, 0.008, 1, 2.6));

  // ---- [1] Base Cabinet (Lower 3U Deck) ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.012, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('synth_base_chassis', baseGeo, matCase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const cheekPts = [
    [-L.baseD * 0.5 - 0.008, 0],
    [L.baseD * 0.5 + 0.008, 0],
    [L.baseD * 0.5 + 0.008, L.baseH * 0.82],
    [L.baseD * 0.32, L.baseH + 0.006],
    [-L.baseD * 0.5 - 0.008, L.baseH + 0.006]
  ];
  const baseCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekT, 0.005, {
    axis: 'x', cornerRadius: 0.012, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`base_cheek_${tag}`, baseCheekGeo, matCase));
    cheek.position.set(sx * (L.baseW * 0.5 + L.cheekT * 0.42), L.footH, 0);
    animGroup.add(cheek);

    const handleGeo = makeTaperedTube([
      [0, -0.008, -0.068], [sx * 0.032, -0.008, -0.056],
      [sx * 0.036, -0.008, 0], [sx * 0.032, -0.008, 0.056], [0, -0.008, 0.068]
    ], 0.0075, 14, 8);
    const handle = makeMesh(`side_handle_${tag}`, handleGeo, matMetal);
    handle.position.set(sx * (L.baseW * 0.5 + L.cheekT * 0.82), L.footH + L.baseH * 0.48, 0);
    animGroup.add(handle);
    handleGeo.dispose();

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062), 0, sz * (L.baseD * 0.5 - 0.058));
      animGroup.add(foot);

      const bump = makeMesh(`base_bumper_${tag}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matMetal);
      bump.position.set(sx * (L.baseW * 0.5 + L.cheekT * 0.55), L.footH + 0.020, sz * (L.baseD * 0.5 - 0.012));
      animGroup.add(bump);
    }
  }
  baseCheekGeo.dispose();

  // Rear I/O bay (back_34 detail)
  const ioPlateGeo = makeRoundedBox(0.24, 0.088, 0.016, 0.004, 1, 2.6);
  const ioPlate = markNamedPart(makeMesh('rear_io_plate', ioPlateGeo, matDark));
  ioPlate.position.set(0, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.004);
  animGroup.add(ioPlate);
  ioPlateGeo.dispose();

  const acSocketGeo = makeRoundedBox(0.044, 0.032, 0.014, 0.003, 1, 2.5);
  const acSocket = makeMesh('rear_ac_inlet', acSocketGeo, matMetal);
  acSocket.position.set(-0.072, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.012);
  animGroup.add(acSocket);
  acSocketGeo.dispose();

  const powerRockerGeo = makeRoundedBox(0.024, 0.030, 0.016, 0.003, 1, 2.4);
  const powerRocker = makeMesh('rear_power_rocker', powerRockerGeo, matLedAlt);
  powerRocker.position.set(-0.018, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.013);
  animGroup.add(powerRocker);
  powerRockerGeo.dispose();

  for (const [mi, mx] of [[1, 0.038], [2, 0.082]]) {
    const midiJack = makeMesh(`rear_midi_din_${mi}`, jackGeo, matMetal);
    midiJack.rotation.x = -Math.PI * 0.5;
    midiJack.scale.set(1.4, 1.4, 1.4);
    midiJack.position.set(mx, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.011);
    animGroup.add(midiJack);
  }

  // Lower Eurorack rails & 3 modules
  const railGeo = makeRoundedBox(L.innerW, 0.012, 0.016, 0.002, 1, 2.6);
  for (const [ri, rz] of [[1, -L.innerD * 0.5 + 0.010], [2, L.innerD * 0.5 - 0.010]]) {
    const rail = makeMesh(`lower_rail_${ri}`, railGeo, matMetal);
    rail.position.set(0, L.lowerPanelY - 0.002, rz);
    animGroup.add(rail);
  }

  const modGap = 0.008;
  const modW = (L.innerW - modGap * 4) / 3;
  const modD = L.innerD - 0.036;
  const modPlateGeo = makeRoundedBox(modW, 0.010, modD, 0.002, 1, smoothVal);
  const lowerModXs = [-modW - modGap, 0, modW + modGap];

  for (const [mi, mx] of lowerModXs.entries()) {
    const plate = markNamedPart(makeMesh(`lower_module_${mi + 1}`, modPlateGeo, mi === 1 ? matDark : matPanel));
    plate.position.set(mx, L.lowerPanelY, 0);
    animGroup.add(plate);
  }

  // Lower Module 1 (Left): Step Sequencer
  const seqX0 = lowerModXs[0];
  const padGeo = makeRoundedBox(modW * 0.17, 0.014, 0.034, 0.003, 1, 2.4);
  for (let i = 0; i < 8; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const px = seqX0 + (col - 1.5) * (modW * 0.215);
    const pz = -0.035 + row * 0.056;
    const isLit = i === 0 || i === 3 || i === 5;
    const pad = makeMesh(`seq_pad_${i + 1}`, padGeo, isLit ? matLed : matKnob);
    pad.position.set(px, L.lowerPanelY + 0.010, pz);
    animGroup.add(pad);
  }
  padGeo.dispose();

  for (const [ki, kx] of [[1, seqX0 - modW * 0.24], [2, seqX0 + modW * 0.24]]) {
    const kn = makeMesh(`seq_knob_${ki}`, knobSmallGeo, matKnob);
    kn.position.set(kx, L.lowerPanelY + 0.005, -modD * 0.34);
    animGroup.add(kn);
  }

  const lowerJackPositions = [];
  for (let j = 0; j < 2; j++) {
    const jx = seqX0 + (j === 0 ? -0.022 : 0.022);
    const jz = modD * 0.36;
    const jk = makeMesh(`seq_cv_jack_${j + 1}`, jackGeo, matMetal);
    jk.position.set(jx, L.lowerPanelY + 0.005, jz);
    animGroup.add(jk);
    lowerJackPositions.push([jx, L.lowerPanelY + 0.014, jz]);
  }

  // Lower Module 2 (Center): 4-Channel Mixer Faders
  const mixX0 = lowerModXs[1];
  const slotGeo = makeRoundedBox(0.008, 0.006, modD * 0.54, 0.001, 1, 2.4);
  const faderCapGeo = makeRoundedBox(0.022, 0.018, 0.016, 0.003, 1, 2.5);
  const faderHeights = [-0.032, 0.028, -0.010, 0.042];
  for (let f = 0; f < 4; f++) {
    const fx = mixX0 + (f - 1.5) * (modW * 0.215);
    const slot = makeMesh(`mixer_slot_${f + 1}`, slotGeo, matMetal);
    slot.position.set(fx, L.lowerPanelY + 0.006, 0.015);
    animGroup.add(slot);

    const cap = makeMesh(`mixer_fader_${f + 1}`, faderCapGeo, f === 3 ? matBrass : matPanel);
    cap.position.set(fx, L.lowerPanelY + 0.016, 0.015 + faderHeights[f]);
    animGroup.add(cap);

    const fLed = makeMesh(`mixer_led_${f + 1}`, ledGeo, f % 2 === 0 ? matLed : matLedAlt, false);
    fLed.position.set(fx, L.lowerPanelY + 0.009, -modD * 0.36);
    animGroup.add(fLed);
  }
  slotGeo.dispose();
  faderCapGeo.dispose();

  // Lower Module 3 (Right): Patchbay Matrix & Master Output
  const bayX0 = lowerModXs[2];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 4; c++) {
      const jx = bayX0 + (c - 1.5) * (modW * 0.21);
      const jz = -0.024 + r * 0.056;
      const jk = makeMesh(`bay_jack_${r * 4 + c + 1}`, jackGeo, matMetal);
      jk.position.set(jx, L.lowerPanelY + 0.005, jz);
      animGroup.add(jk);
      const hole = makeMesh(`bay_hole_${r * 4 + c + 1}`, jackHoleGeo, matDark, false);
      hole.position.set(jx, L.lowerPanelY + 0.013, jz);
      animGroup.add(hole);
      lowerJackPositions.push([jx, L.lowerPanelY + 0.014, jz]);
    }
  }
  const masterKnob = makeMesh('lower_master_knob', knobHeroGeo, matKnob);
  masterKnob.position.set(bayX0 - modW * 0.20, L.lowerPanelY + 0.005, -modD * 0.33);
  animGroup.add(masterKnob);

  const pilotLamp = makeMesh('lower_pilot_lamp', ledGeo, matLedAlt, false);
  pilotLamp.scale.set(1.5, 1.5, 1.5);
  pilotLamp.position.set(bayX0 + modW * 0.22, L.lowerPanelY + 0.010, -modD * 0.33);
  animGroup.add(pilotLamp);

  // Lower Patch Cables (kept strictly inside base cavity)
  const plugGeo = makeLatheProfile([[0, 0], [0.007, 0], [0.007, 0.020], [0.005, 0.024], [0, 0.024]], 8);
  const cableMats = [matCableA, matCableB, matCableC];
  if (hasPatchCables && lowerJackPositions.length >= 8) {
    const lowerPairs = [[0, 3], [1, 6], [2, 8]];
    for (const [ci, [idxA, idxB]] of lowerPairs.entries()) {
      const pA = lowerJackPositions[idxA];
      const pB = lowerJackPositions[idxB];
      const midX = (pA[0] + pB[0]) * 0.5;
      const midZ = (pA[2] + pB[2]) * 0.5 + 0.028;
      const arcY = Math.min(L.lidHingeY - 0.010, L.lowerPanelY + 0.056 + ci * 0.005);
      const cGeo = makeTaperedTube([
        [pA[0], pA[1] + 0.016, pA[2]],
        [pA[0], arcY, pA[2] + 0.010],
        [midX, arcY + 0.004, midZ],
        [pB[0], arcY, pB[2] + 0.010],
        [pB[0], pB[1] + 0.016, pB[2]]
      ], 0.0042, 16, 8);
      animGroup.add(makeMesh(`lower_patch_cable_${ci + 1}`, cGeo, cableMats[ci % 3]));
      cGeo.dispose();

      const plA = makeMesh(`lower_plug_${ci + 1}_a`, plugGeo, matBrass);
      plA.position.set(pA[0], pA[1] - 0.002, pA[2]);
      animGroup.add(plA);
      const plB = makeMesh(`lower_plug_${ci + 1}_b`, plugGeo, matBrass);
      plB.position.set(pB[0], pB[1] - 0.002, pB[2]);
      animGroup.add(plB);
    }
  }

  // ---- [2] Optional Front Mini-Keybed Dock ----
  if (hasKeyboardDock) {
    const kbW = L.baseW * 0.92;
    const kbZ = L.baseD * 0.5 + L.keybedD * 0.5 - 0.012;
    const kbBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(kbW, L.keybedH, L.keybedD, 0.012, 2, 2.6));
    const kbBase = markNamedPart(makeMesh('keyboard_dock_chassis', kbBaseGeo, matDark));
    kbBase.position.set(0, L.footH + L.keybedH * 0.5, kbZ);
    animGroup.add(kbBase);
    kbBaseGeo.dispose();

    for (const sx of [-1, 1]) {
      const kbFoot = makeMesh(`keybed_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matDark);
      kbFoot.position.set(sx * (kbW * 0.5 - 0.055), 0, kbZ + L.keybedD * 0.5 - 0.045);
      animGroup.add(kbFoot);
    }

    // Pitch & Mod wheels on left of keybed
    const rWheel = 0.022;
    const wheelGeo = makeLatheProfile([
      [0, -0.009], [rWheel, -0.009], [rWheel, 0.009], [0, 0.009]
    ], 14);
    for (const [wi, wx] of [[1, -kbW * 0.43], [2, -kbW * 0.37]]) {
      const wh = makeMesh(`keybed_wheel_${wi}`, wheelGeo, matKnob);
      wh.rotation.z = Math.PI * 0.5;
      wh.position.set(wx, L.footH + L.keybedH - 0.004, kbZ + 0.012);
      animGroup.add(wh);
    }
    wheelGeo.dispose();

    const whiteCount = 14;
    const keyStartX = -kbW * 0.28;
    const keySpanW = kbW * 0.74;
    const wKeyW = (keySpanW / whiteCount) * 0.90;
    const wKeyD = L.keybedD * 0.72;
    const wKeyGeo = makeRoundedBox(wKeyW, 0.022, wKeyD, 0.003, 1, 2.5);
    const bKeyGeo = makeRoundedBox(wKeyW * 0.62, 0.020, wKeyD * 0.60, 0.0025, 1, 2.5);
    const hasSharp = [true, true, false, true, true, true, false];

    for (let k = 0; k < whiteCount; k++) {
      const kx = keyStartX + (k + 0.5) * (keySpanW / whiteCount);
      const wKey = makeMesh(`key_white_${k + 1}`, wKeyGeo, matKeyW);
      wKey.position.set(kx, L.footH + L.keybedH + 0.008, kbZ + 0.016);
      animGroup.add(wKey);

      if (k < whiteCount - 1 && hasSharp[k % 7]) {
        const bKey = makeMesh(`key_black_${k + 1}`, bKeyGeo, matDark);
        bKey.position.set(kx + (keySpanW / whiteCount) * 0.5, L.footH + L.keybedH + 0.022, kbZ - wKeyD * 0.16);
        animGroup.add(bKey);
      }
    }
    wKeyGeo.dispose();
    bKeyGeo.dispose();
  }

  // ---- [3] Hinged Upper 3U Modular Deck (lid_pivot) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  // Twin brass barrel hinges on rear seam
  const rHinge = 0.013;
  const hingeGeo = makeLatheProfile([
    [0, -0.036], [rHinge, -0.036], [rHinge, 0.036], [0, 0.036]
  ], 10);
  for (const [hi, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const hinge = makeMesh(`rear_hinge_${hi}`, hingeGeo, matBrass);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT, L.lidRecessD, 0.012, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('synth_upper_deck', lidGeo, matCase));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidCheekPts = [
    [0, 0], [L.baseD + 0.008, 0],
    [L.baseD + 0.008, L.lidH * 0.86],
    [L.baseD * 0.78, L.lidH + 0.005],
    [0, L.lidH + 0.005]
  ];
  const lidCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lidCheekPts, L.cheekT, 0.005, {
    axis: 'x', cornerRadius: 0.010, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lCheek = makeMesh(`upper_cheek_${tag}`, lidCheekGeo, matCase);
    lCheek.position.set(sx * (L.baseW * 0.5 + L.cheekT * 0.42), 0, 0);
    lidOffset.add(lCheek);

    for (const lz of [0.020, L.baseD - 0.020]) {
      const lb = makeMesh(`upper_bumper_${tag}_${lz > 0.1 ? 'f' : 'b'}`, bumperGeo, matMetal);
      lb.position.set(sx * (L.baseW * 0.5 + L.cheekT * 0.55), L.lidH - 0.018, lz);
      lidOffset.add(lb);
    }
  }
  lidCheekGeo.dispose();

  // Front chrome latches on lid lip
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.054, 0.016, 0.004, 1, 2.5));
  for (const [li, lx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const latch = makeMesh(`lid_latch_${li}`, latchGeo, matBrass);
    latch.position.set(lx, 0.024, L.baseD + 0.006);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  // Outer rear cooling vents & serial nameplate (back_34 & top_down polish)
  const louverGeo = makeRoundedBox(L.baseW * 0.54, 0.009, 0.018, 0.002, 1, 2.5);
  for (let v = 0; v < 4; v++) {
    const lv = makeMesh(`rear_vent_rib_${v + 1}`, louverGeo, matDark);
    lv.position.set(0, L.lidH + 0.003, L.baseD * 0.62 + (v - 1.5) * 0.032);
    lidOffset.add(lv);
  }
  louverGeo.dispose();

  mountSurfaceDecal('rear_serial_plate', lidMesh, matRearPlateDecal, [0.24, 0.10], {
    face: '+y',
    offsetUV: [0, 0.11],
    surfaceOffset: 0.0045,
    rollDeg: 180,
    parent: lidOffset
  });

  // Upper Eurorack rails & 3 modules (facing -Y in lidOffset -> +Z when open!)
  for (const [ri, rz] of [[1, L.wallT + 0.016], [2, L.baseD - L.wallT - 0.016]]) {
    const uRail = makeMesh(`upper_rail_${ri}`, railGeo, matMetal);
    uRail.position.set(0, L.upperPanelY + 0.002, rz);
    lidOffset.add(uRail);
  }
  railGeo.dispose();

  const uModCenterZ = L.baseD * 0.5;
  for (const [mi, mx] of lowerModXs.entries()) {
    const uPlate = markNamedPart(makeMesh(`upper_module_${mi + 1}`, modPlateGeo, mi === 1 ? matDark : matPanel));
    uPlate.position.set(mx, L.upperPanelY, uModCenterZ);
    lidOffset.add(uPlate);
  }
  modPlateGeo.dispose();

  const upperJackPositions = [];

  // Upper Module 1 (Left): Dual VCO Oscillator
  const vcoX0 = lowerModXs[0];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const kx = vcoX0 + (c === 0 ? -modW * 0.24 : modW * 0.24);
      const kz = uModCenterZ + (r === 0 ? 0.088 : 0.018);
      const kn = makeMesh(`vco_knob_${r * 2 + c + 1}`, knobSmallGeo, matKnob);
      kn.rotation.x = Math.PI;
      kn.position.set(kx, L.upperPanelY - 0.005, kz);
      lidOffset.add(kn);

      const ptr = makeMesh(`vco_ptr_${r * 2 + c + 1}`, knobCapGeo, matBrass, false);
      ptr.position.set(kx, L.upperPanelY - 0.031, kz + 0.004);
      lidOffset.add(ptr);
    }
  }
  for (const [ti, tx] of [[1, vcoX0 - 0.026], [2, vcoX0 + 0.026]]) {
    makeStrutBetween(`vco_toggle_${ti}`, [tx, L.upperPanelY - 0.004, uModCenterZ - 0.042], [tx, L.upperPanelY - 0.026, uModCenterZ - 0.034], [0.004, 0.0025], matMetal, { parent: lidOffset, embed: 0.003 });
  }
  for (let j = 0; j < 4; j++) {
    const jx = vcoX0 + (j - 1.5) * (modW * 0.21);
    const jz = uModCenterZ - modD * 0.34;
    const jk = makeMesh(`vco_jack_${j + 1}`, jackGeo, matMetal);
    jk.rotation.x = Math.PI;
    jk.position.set(jx, L.upperPanelY - 0.005, jz);
    lidOffset.add(jk);
    upperJackPositions.push([jx, L.upperPanelY - 0.014, jz]);
  }

  // Upper Module 2 (Center): CRT Oscilloscope + Analog VU Meter
  const oscX0 = lowerModXs[1];
  const oscW = modW * 0.84;
  const oscH = modD * 0.44;
  const oscZ = uModCenterZ + 0.052;
  const oscFrameGeo = makeRoundedBox(oscW + 0.018, 0.018, oscH + 0.018, 0.005, 1, 2.5);
  const oscFrame = markNamedPart(makeMesh('oscilloscope_bezel', oscFrameGeo, matDark));
  oscFrame.position.set(oscX0, L.upperPanelY - 0.008, oscZ);
  lidOffset.add(oscFrame);
  oscFrameGeo.dispose();

  const oscScreenBackGeo = makeRoundedBox(oscW, 0.008, oscH, 0.002, 1, 2.5);
  const oscScreenBack = makeMesh('oscilloscope_backing', oscScreenBackGeo, matDark);
  oscScreenBack.position.set(oscX0, L.upperPanelY - 0.011, oscZ);
  lidOffset.add(oscScreenBack);
  oscScreenBackGeo.dispose();

  mountSurfaceDecal('oscilloscope_screen', oscScreenBack, matOscDecal, [oscW * 0.96, oscH * 0.94], {
    face: '-y',
    surfaceOffset: 0.004,
    parent: lidOffset
  });

  const oscGlassGeo = makeRoundedBox(oscW * 0.96, 0.004, oscH * 0.94, 0.002, 1, 2.6);
  const oscGlass = makeMesh('oscilloscope_glass', oscGlassGeo, matGlass, false);
  oscGlass.position.set(oscX0, L.upperPanelY - 0.022, oscZ);
  lidOffset.add(oscGlass);
  oscGlassGeo.dispose();

  // VU Meter below oscilloscope
  const vuW = modW * 0.72;
  const vuH = modD * 0.24;
  const vuZ = uModCenterZ - 0.072;
  const vuBackGeo = makeRoundedBox(vuW, 0.012, vuH, 0.004, 1, 2.5);
  const vuBack = markNamedPart(makeMesh('vu_meter_housing', vuBackGeo, matBrass));
  vuBack.position.set(oscX0, L.upperPanelY - 0.008, vuZ);
  lidOffset.add(vuBack);
  vuBackGeo.dispose();

  mountSurfaceDecal('vu_meter_dial', vuBack, matVuDecal, [vuW * 0.90, vuH * 0.84], {
    face: '-y',
    surfaceOffset: 0.004,
    parent: lidOffset
  });

  for (const [ji, jx] of [[1, oscX0 - 0.036], [2, oscX0 + 0.036]]) {
    const jk = makeMesh(`osc_in_jack_${ji}`, jackGeo, matMetal);
    jk.rotation.x = Math.PI;
    jk.position.set(jx, L.upperPanelY - 0.005, uModCenterZ - modD * 0.39);
    lidOffset.add(jk);
    upperJackPositions.push([jx, L.upperPanelY - 0.014, uModCenterZ - modD * 0.39]);
  }

  // Upper Module 3 (Right): VCF Filter & Envelope
  const vcfX0 = lowerModXs[2];
  const cutoffKnob = markNamedPart(makeMesh('vcf_cutoff_knob', knobHeroGeo, matKnob));
  cutoffKnob.rotation.x = Math.PI;
  cutoffKnob.position.set(vcfX0, L.upperPanelY - 0.005, uModCenterZ + 0.074);
  lidOffset.add(cutoffKnob);

  const cutoffPtr = makeMesh('vcf_cutoff_ptr', knobCapGeo, matBrass, false);
  cutoffPtr.scale.set(1.4, 1.2, 1.6);
  cutoffPtr.position.set(vcfX0 + 0.008, L.upperPanelY - 0.037, uModCenterZ + 0.080);
  lidOffset.add(cutoffPtr);

  for (let k = 0; k < 3; k++) {
    const kx = vcfX0 + (k - 1) * (modW * 0.27);
    const kz = uModCenterZ - 0.018;
    const kn = makeMesh(`vcf_adsr_knob_${k + 1}`, knobSmallGeo, matKnob);
    kn.rotation.x = Math.PI;
    kn.position.set(kx, L.upperPanelY - 0.005, kz);
    lidOffset.add(kn);

    const kLed = makeMesh(`vcf_led_${k + 1}`, ledGeo, k === 1 ? matLedAlt : matLed, false);
    kLed.position.set(kx, L.upperPanelY - 0.008, kz + 0.036);
    lidOffset.add(kLed);
  }

  for (let j = 0; j < 4; j++) {
    const jx = vcfX0 + (j - 1.5) * (modW * 0.21);
    const jz = uModCenterZ - modD * 0.34;
    const jk = makeMesh(`vcf_jack_${j + 1}`, jackGeo, matMetal);
    jk.rotation.x = Math.PI;
    jk.position.set(jx, L.upperPanelY - 0.005, jz);
    lidOffset.add(jk);
    upperJackPositions.push([jx, L.upperPanelY - 0.014, jz]);
  }

  // Upper Patch Cables (parented to lidOffset, kept strictly inside lid cavity y >= 0.014)
  if (hasPatchCables && upperJackPositions.length >= 10) {
    const upperPairs = [[0, 4], [2, 6], [5, 9]];
    for (const [ci, [idxA, idxB]] of upperPairs.entries()) {
      const pA = upperJackPositions[idxA];
      const pB = upperJackPositions[idxB];
      const midX = (pA[0] + pB[0]) * 0.5;
      const midZ = (pA[2] + pB[2]) * 0.5 - 0.022;
      const arcY = Math.max(0.016, L.upperPanelY - 0.056 - ci * 0.005);
      const cGeo = makeTaperedTube([
        [pA[0], pA[1] - 0.016, pA[2]],
        [pA[0], arcY, pA[2] - 0.008],
        [midX, arcY - 0.004, midZ],
        [pB[0], arcY, pB[2] - 0.008],
        [pB[0], pB[1] - 0.016, pB[2]]
      ], 0.0042, 16, 8);
      lidOffset.add(makeMesh(`upper_patch_cable_${ci + 1}`, cGeo, cableMats[(ci + 1) % 3]));
      cGeo.dispose();

      const plA = makeMesh(`upper_plug_${ci + 1}_a`, plugGeo, matBrass);
      plA.rotation.x = Math.PI;
      plA.position.set(pA[0], pA[1] + 0.002, pA[2]);
      lidOffset.add(plA);
      const plB = makeMesh(`upper_plug_${ci + 1}_b`, plugGeo, matBrass);
      plB.rotation.x = Math.PI;
      plB.position.set(pB[0], pB[1] + 0.002, pB[2]);
      lidOffset.add(plB);
    }
  }

  footGeo.dispose();
  knobSmallGeo.dispose();
  knobHeroGeo.dispose();
  jackGeo.dispose();
  jackHoleGeo.dispose();
  ledGeo.dispose();
  knobCapGeo.dispose();
  bumperGeo.dispose();
  plugGeo.dispose();

  // ---- [4] Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [0, L.lowerPanelY + 0.020, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + L.cheekT + 0.010, L.footH + L.baseH * 0.50, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_synth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_synth_upper_deck',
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