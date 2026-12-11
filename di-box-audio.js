// Asset: di_box_audio | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'di_box_audio',
  name: 'Pro Audio DI Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_switches', 'audio_signal_io', 'customizable_colorway'],
  sceneTags: ['audio', 'di_box', 'studio', 'stage', 'retro_tech', 'hardware', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of chassis deck for stacking small pedals, adapters, or status markers',
    slot_1: 'Front 1/4-inch TRS instrument input jack',
    slot_2: 'Front 1/4-inch TRS thru output jack',
    slot_3: 'Rear balanced 3-pin male XLR output connector'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stage_cobalt',
      options: ['stage_cobalt', 'studio_slate', 'vintage_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.04
    },
    hasRubberBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCarryBail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    switchState: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.5
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Stage Cobalt Active DI',
      values: { colorway: 'stage_cobalt', accentColor: '', bodyWidth: 0.36, hasRubberBumpers: true, hasCarryBail: true, switchState: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Studio Passive',
      values: { colorway: 'studio_slate', accentColor: '', bodyWidth: 0.28, hasRubberBumpers: false, hasCarryBail: false, switchState: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Olive Transformer DI',
      values: { colorway: 'vintage_olive', accentColor: '', bodyWidth: 0.44, hasRubberBumpers: true, hasCarryBail: true, switchState: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Live Stage 48V Active',
      values: { colorway: 'stage_cobalt', accentColor: '#00E5FF', bodyWidth: 0.36, hasRubberBumpers: true, hasCarryBail: false, switchState: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Rack Slate Studio Unit',
      values: { colorway: 'studio_slate', accentColor: '#FF9E2C', bodyWidth: 0.40, hasRubberBumpers: false, hasCarryBail: true, switchState: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'studio_condenser_mic',
    'analog_audio_mixer',
    'stage_guitar_pedal',
    'coiled_xlr_cable'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stage_cobalt', 'studio_slate', 'vintage_olive'], 'stage_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.28, 0.44, 0.36);
  const hasRubberBumpers = options.hasRubberBumpers !== undefined ? Boolean(options.hasRubberBumpers) : true;
  const hasCarryBail = options.hasCarryBail !== undefined ? Boolean(options.hasCarryBail) : true;
  const switchState = clamp(options.switchState, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasRubberBumpers, hasCarryBail, switchState, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'interactive_prop', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    stage_cobalt:  { body: '#235B8C', panel: '#262B33', rubber: '#1F2329', chrome: '#C6D1DC', brass: '#D9A74A', switchTip: '#D9383A', ledMain: '#00E5FF', ledSig: '#44E668', deckBg: '#1C232D', deckInk: '#E8F1FA' },
    studio_slate:  { body: '#3B424D', panel: '#1E2229', rubber: '#181B20', chrome: '#CED8E2', brass: '#E2B454', switchTip: '#E5483B', ledMain: '#FF9E2C', ledSig: '#3FB950', deckBg: '#1A1E24', deckInk: '#F0F4F8' },
    vintage_olive: { body: '#4A5D46', panel: '#2B2924', rubber: '#22201C', chrome: '#BFC6BE', brass: '#D4A24C', switchTip: '#D96B27', ledMain: '#FF9E2C', ledSig: '#7CE85B', deckBg: '#232820', deckInk: '#F2EBD9' }
  };
  const pal = PALETTES[colorway] || PALETTES.stage_cobalt;
  const ledMainHex = resolveHex(accentColor, pal.ledMain);
  const S = 1.0;

  const bodyW = bodyWidth * S;
  const bodyH = 0.104 * S;
  const bodyD = 0.256 * S;
  const footH = 0.016 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const panelD = 0.024 * S;
  const panelRecess = 0.011 * S;
  const frontRecessZ = bodyD * 0.5 + 0.005 * S + panelD * 0.5 - panelRecess;
  const rearRecessZ = -(bodyD * 0.5 + 0.005 * S + panelD * 0.5 - panelRecess);
  const topDeckY = footH + bodyH + 0.008 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY,
    panelW: bodyW - 0.036 * S,
    panelH: bodyH - 0.022 * S,
    panelD, panelRecess, frontRecessZ, rearRecessZ, topDeckY,
    controlRowY: bodyCenterY - 0.010 * S,
    headerPlateY: bodyCenterY + 0.022 * S,
    rFoot: 0.024 * S,
    rJack: 0.016 * S,
    rXlr: 0.023 * S,
    rLed: 0.0075 * S,
    rScrew: 0.0065 * S,
    rBail: 0.0075 * S,
    bailHalfW: bodyW * 0.5 - 0.038 * S,
    bailHingeY: footH + bodyH - 0.006 * S,
    bailHingeZ: -bodyD * 0.5 + 0.036 * S,
    hasRubberBumpers,
    hasCarryBail
  });

  const matBody = makeMat('mat_di_chassis', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matPanel = makeMat('mat_di_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.58, metalness: 0.14, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_di_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_di_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_di_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSwitchTip = makeMat('mat_di_switch_tip', 'cloth_accent', {
    color: pal.switchTip, roughness: 0.44, metalness: 0.04
  });
  const matLedMain = makeMat('mat_di_led_main', 'emissive_core', {
    color: ledMainHex, roughness: 0.10, metalness: 0.08,
    emissive: ledMainHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledMainHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledMainHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedSig = makeMat('mat_di_led_sig', 'emissive_core', {
    color: pal.ledSig, roughness: 0.12, metalness: 0.08,
    emissive: pal.ledSig, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.ledSig, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.ledSig, nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stage_cobalt;
    const mHex = rHex(applied.accentColor, p.ledMain);
    if (matByName.mat_di_chassis) matByName.mat_di_chassis.color.set(p.body);
    if (matByName.mat_di_panel) matByName.mat_di_panel.color.set(p.panel);
    if (matByName.mat_di_rubber) matByName.mat_di_rubber.color.set(p.rubber);
    if (matByName.mat_di_chrome) matByName.mat_di_chrome.color.set(p.chrome);
    if (matByName.mat_di_brass) matByName.mat_di_brass.color.set(p.brass);
    if (matByName.mat_di_switch_tip) matByName.mat_di_switch_tip.color.set(p.switchTip);
    if (matByName.mat_di_led_main) {
      matByName.mat_di_led_main.color.set(mHex);
      setDayEmissive(matByName.mat_di_led_main, mHex, 0.35);
      setNightEmissive(matByName.mat_di_led_main, mHex, 1.55);
    }
    if (matByName.mat_di_led_sig) {
      matByName.mat_di_led_sig.color.set(p.ledSig);
      setDayEmissive(matByName.mat_di_led_sig, p.ledSig, 0.22);
      setNightEmissive(matByName.mat_di_led_sig, p.ledSig, 1.25);
    }
  });

  // 1. Primary Chassis Shell & Top Deck
  const shellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.014 * S, 2, 2.45));
  const shellMesh = markNamedPart(makeMesh('di_outer_shell', shellGeo, matBody));
  shellMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const topDeckGeo = makeRoundedBox(L.bodyW - 0.046 * S, 0.012 * S, L.bodyD - 0.044 * S, 0.004 * S, 2, 2.5);
  const topDeckMesh = markNamedPart(makeMesh('di_top_deck', topDeckGeo, matPanel));
  topDeckMesh.position.set(0, L.footH + L.bodyH + 0.002 * S, 0);
  animGroup.add(topDeckMesh);
  topDeckGeo.dispose();

  const topDecalMat = makeCanvasDecal('mat_di_top_schematic', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.deckBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.deckInk;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = pal.deckInk;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PRO-DI 48V', 36, 78, w - 180);
    ctx2d.fillStyle = ledMainHex;
    ctx2d.fillRect(w - 130, 44, 92, 34);
    ctx2d.fillStyle = '#11161C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ACTIVE', w - 84, 68, 84);
    ctx2d.strokeStyle = pal.deckInk;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(44, 152);
    ctx2d.lineTo(w - 44, 152);
    ctx2d.stroke();
    ctx2d.strokeRect(52, 186, 110, 66);
    ctx2d.strokeRect(200, 186, 112, 66);
    ctx2d.strokeRect(350, 186, 110, 66);
    ctx2d.beginPath();
    ctx2d.moveTo(162, 219); ctx2d.lineTo(200, 219);
    ctx2d.moveTo(312, 219); ctx2d.lineTo(350, 219);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.deckInk;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('1/4" IN', 107, 226, 98);
    ctx2d.fillText('XFMR', 256, 226, 100);
    ctx2d.fillText('XLR OUT', 405, 226, 98);
    ctx2d.font = '18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DIRECT INJECTION BOX  //  20Hz-20kHz', 36, h - 36, w - 72);
  }, { width: 512, height: 320, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('di_top_schematic', topDeckMesh, topDecalMat, [L.bodyW - 0.068 * S, L.bodyD - 0.068 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Molded Rubber Feet & Corner Chassis Bolts
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH], [L.rFoot * 0.82, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  const screwGeo = makeLatheProfile([
    [0, 0], [L.rScrew * 0.65, 0], [L.rScrew * 0.65, 0.006 * S], [L.rScrew, 0.006 * S], [L.rScrew * 0.86, 0.011 * S], [0, 0.011 * S]
  ], 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`di_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.044 * S), 0, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const screw = makeMesh(`di_top_screw_${tag}`, screwGeo, matChrome);
      screw.position.set(sx * (L.bodyW * 0.5 - 0.018 * S), L.footH + L.bodyH - 0.005 * S, sz * (L.bodyD * 0.5 - 0.018 * S));
      animGroup.add(screw);
    }
  }
  footGeo.dispose();
  screwGeo.dispose();

  // 3. Recessed Front (+Z) & Rear (-Z) I/O Bays + Header Nameplates
  const frontPanelGeo = makeRecessedPanel(L.panelW, L.panelH, L.panelD, 0.010 * S, L.panelRecess, 0.005 * S, { face: '+z' });
  const frontPanel = markNamedPart(makeMesh('di_front_panel', frontPanelGeo, matPanel));
  frontPanel.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.panelW, L.panelH, L.panelD, 0.010 * S, L.panelRecess, 0.005 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('di_rear_panel', rearPanelGeo, matPanel));
  rearPanel.position.set(0, L.bodyCenterY, -(L.bodyD * 0.5 + 0.005 * S));
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const plateW = L.panelW - 0.032 * S;
  const plateH = 0.018 * S;
  const plateGeo = makeRoundedBox(plateW, plateH, 0.008 * S, 0.0025 * S, 1, 2.6);

  const frontPlate = makeMesh('di_front_header_plate', plateGeo, matPanel);
  frontPlate.position.set(0, L.headerPlateY, L.frontRecessZ + 0.002 * S);
  animGroup.add(frontPlate);

  const rearPlate = makeMesh('di_rear_header_plate', plateGeo, matPanel);
  rearPlate.position.set(0, L.headerPlateY, L.rearRecessZ - 0.002 * S);
  animGroup.add(rearPlate);
  plateGeo.dispose();

  const frontLabelMat = makeCanvasDecal('mat_di_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.deckInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IN', w * 0.14, 44, 80);
    ctx2d.fillText('THRU', w * 0.36, 44, 100);
    ctx2d.fillText('-15dB', w * 0.58, 44, 100);
    ctx2d.fillText('180°', w * 0.75, 44, 80);
    ctx2d.fillStyle = ledMainHex;
    ctx2d.fillText('48V', w * 0.90, 44, 80);
  }, { width: 512, height: 64, roughness: 0.45, metalness: 0.1 });
  mountSurfaceDecal('di_front_label', frontPlate, frontLabelMat, [plateW - 0.008 * S, plateH - 0.004 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearLabelMat = makeCanvasDecal('mat_di_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.deckInk;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BALANCED XLR OUT', w * 0.32, 43, 250);
    ctx2d.fillText('GND LIFT', w * 0.72, 43, 130);
    ctx2d.fillText('GND', w * 0.90, 43, 76);
  }, { width: 512, height: 64, roughness: 0.45, metalness: 0.1 });
  mountSurfaceDecal('di_rear_label', rearPlate, rearLabelMat, [plateW - 0.008 * S, plateH - 0.004 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Front 1/4" TRS Jacks (INPUT & THRU)
  const jackNutGeo = makeLatheProfile([
    [0, 0], [L.rJack, 0], [L.rJack, 0.008 * S], [L.rJack * 0.72, 0.009 * S], [L.rJack * 0.72, 0.015 * S], [0, 0.015 * S]
  ], 6);
  const jackBoreGeo = makeLatheProfile([
    [0, 0], [L.rJack * 0.44, 0], [L.rJack * 0.44, 0.017 * S], [0, 0.017 * S]
  ], 10);

  const jackSpecs = [
    ['in', -L.bodyW * 0.30],
    ['thru', -L.bodyW * 0.12]
  ];
  for (const [jName, jx] of jackSpecs) {
    const nut = markNamedPart(makeMesh(`di_jack_${jName}_nut`, jackNutGeo, matChrome));
    nut.rotation.x = Math.PI * 0.5;
    nut.position.set(jx, L.controlRowY, L.frontRecessZ - 0.004 * S);
    const bore = makeMesh(`di_jack_${jName}_bore`, jackBoreGeo, matRubber);
    bore.rotation.x = Math.PI * 0.5;
    bore.position.set(jx, L.controlRowY, L.frontRecessZ - 0.003 * S);
    animGroup.add(nut, bore);
  }
  jackNutGeo.dispose();
  jackBoreGeo.dispose();

  // 5. Articulated Toggle Switches (Front -15dB PAD, Front 180° Polarity, Rear GND Lift)
  const bushGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.007 * S], [0.0065 * S, 0.008 * S], [0.0065 * S, 0.012 * S], [0, 0.012 * S]
  ], 8);
  const batGeo = makeLatheProfile([
    [0, 0], [0.0032 * S, 0], [0.0048 * S, 0.018 * S], [0.0040 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const tipGeo = makeLatheProfile([
    [0, 0], [0.0056 * S, 0], [0.0062 * S, 0.008 * S], [0.0042 * S, 0.012 * S], [0, 0.012 * S]
  ], 10);

  const buildToggleSwitch = (pivotName, prefix, posXYZ, dirZ, activeAngle, tipMat) => {
    const bush = makeMesh(`${prefix}_bushing`, bushGeo, matChrome);
    bush.rotation.x = dirZ > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    bush.position.set(posXYZ[0], posXYZ[1], posXYZ[2] - dirZ * 0.004 * S);
    animGroup.add(bush);

    const piv = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [posXYZ[0], posXYZ[1], posXYZ[2] + dirZ * 0.006 * S], {
      role: 'toggle_switch',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-35, 35] },
      defaultOpenRatio: switchState
    }));
    const off = makeOffsetGroup(piv, `${prefix}_offset`, { rot: [activeAngle, 0, 0] });
    const bat = makeMesh(`${prefix}_bat`, batGeo, matChrome);
    bat.rotation.x = dirZ > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    const tip = makeMesh(`${prefix}_tip`, tipGeo, tipMat);
    tip.rotation.x = dirZ > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    tip.position.set(0, 0, dirZ * 0.014 * S);
    off.add(bat, tip);
  };

  const toggleAng = (switchState - 0.5) * 0.85;
  buildToggleSwitch('lever_pivot', 'di_pad_switch', [L.bodyW * 0.07, L.controlRowY, L.frontRecessZ], 1, toggleAng, matSwitchTip);
  buildToggleSwitch('polarity_pivot', 'di_pol_switch', [L.bodyW * 0.20, L.controlRowY, L.frontRecessZ], 1, -toggleAng * 0.8, matBrass);
  buildToggleSwitch('gnd_lift_pivot', 'di_gnd_switch', [L.bodyW * 0.18, L.controlRowY, L.rearRecessZ], -1, toggleAng, matSwitchTip);
  bushGeo.dispose();
  batGeo.dispose();
  tipGeo.dispose();

  // 6. Front Status LEDs (48V Phantom Power + Signal Active)
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.35, 0], [L.rLed * 1.35, 0.006 * S], [L.rLed * 1.05, 0.009 * S], [0, 0.009 * S]
  ], 10);
  const ledDomeGeo = makeLatheProfile([
    [0, 0], [L.rLed, 0], [L.rLed * 0.92, 0.005 * S], [L.rLed * 0.52, 0.0085 * S], [0, 0.0095 * S]
  ], 10);

  for (const [lName, ly, lMat] of [['48v', L.controlRowY + 0.008 * S, matLedMain], ['sig', L.controlRowY - 0.014 * S, matLedSig]]) {
    const lx = L.bodyW * 0.33;
    const bezel = makeMesh(`di_led_${lName}_bezel`, ledBezelGeo, matChrome);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(lx, ly, L.frontRecessZ - 0.003 * S);
    const dome = markNamedPart(makeMesh(`di_led_${lName}_dome`, ledDomeGeo, lMat, false));
    dome.rotation.x = Math.PI * 0.5;
    dome.position.set(lx, ly, L.frontRecessZ + 0.003 * S);
    animGroup.add(bezel, dome);
  }
  ledBezelGeo.dispose();
  ledDomeGeo.dispose();

  // 7. Rear Balanced 3-Pin Male XLR Output & Ground Binding Post
  const xlrX = -L.bodyW * 0.15;
  const xlrFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rXlr * 2.35, L.rXlr * 2.15, 0.010 * S, 0.006 * S, 1, 2.8));
  const xlrFlange = markNamedPart(makeMesh('di_xlr_flange', xlrFlangeGeo, matChrome));
  xlrFlange.position.set(xlrX, L.controlRowY, L.rearRecessZ - 0.002 * S);
  animGroup.add(xlrFlange);
  xlrFlangeGeo.dispose();

  const xlrShellGeo = makeLatheProfile([
    [0, 0], [L.rXlr * 0.96, 0], [L.rXlr * 0.96, 0.022 * S], [L.rXlr * 0.82, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const xlrShell = makeMesh('di_xlr_shell', xlrShellGeo, matChrome);
  xlrShell.rotation.x = -Math.PI * 0.5;
  xlrShell.position.set(xlrX, L.controlRowY, L.rearRecessZ - 0.002 * S);
  animGroup.add(xlrShell);
  xlrShellGeo.dispose();

  const xlrCoreGeo = makeLatheProfile([
    [0, 0], [L.rXlr * 0.72, 0], [L.rXlr * 0.72, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const xlrCore = makeMesh('di_xlr_core', xlrCoreGeo, matRubber);
  xlrCore.rotation.x = -Math.PI * 0.5;
  xlrCore.position.set(xlrX, L.controlRowY, L.rearRecessZ - 0.006 * S);
  animGroup.add(xlrCore);
  xlrCoreGeo.dispose();

  const xlrPinGeo = makeLatheProfile([
    [0, 0], [0.0024 * S, 0], [0.0024 * S, 0.013 * S], [0.0014 * S, 0.015 * S], [0, 0.015 * S]
  ], 8);
  const pinOffsets = [
    [-0.0075 * S, 0.0045 * S],
    [0.0075 * S, 0.0045 * S],
    [0, -0.0065 * S]
  ];
  for (const [pIdx, [px, py]] of pinOffsets.entries()) {
    const pin = makeMesh(`di_xlr_pin_${pIdx + 1}`, xlrPinGeo, matBrass);
    pin.rotation.x = -Math.PI * 0.5;
    pin.position.set(xlrX + px, L.controlRowY + py, L.rearRecessZ - 0.016 * S);
    animGroup.add(pin);
  }
  xlrPinGeo.dispose();

  const gndPostGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.007 * S, 0.010 * S], [0.0085 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const gndPost = makeMesh('di_gnd_binding_post', gndPostGeo, matBrass);
  gndPost.rotation.x = -Math.PI * 0.5;
  gndPost.position.set(L.bodyW * 0.32, L.controlRowY, L.rearRecessZ - 0.003 * S);
  animGroup.add(gndPost);
  gndPostGeo.dispose();

  // 8. Structural Option A: Protective Molded Rubber Side Bumpers
  if (L.hasRubberBumpers) {
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.bodyH + 0.014 * S, L.bodyD + 0.018 * S, 0.010 * S, 2, 2.4));
    const ribGeo = makeRoundedBox(0.008 * S, L.bodyH * 0.62, 0.016 * S, 0.003 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const bumper = markNamedPart(makeMesh(`di_rubber_bumper_${side}`, bumperGeo, matRubber));
      bumper.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY, 0);
      animGroup.add(bumper);

      for (const [rIdx, rz] of [[-0.068 * S], [0], [0.068 * S]].entries()) {
        const rib = makeMesh(`di_bumper_rib_${side}_${rIdx + 1}`, ribGeo, matPanel);
        rib.position.set(sgn * (L.bodyW * 0.5 + 0.016 * S), L.bodyCenterY, rz[0]);
        animGroup.add(rib);
      }
    }
    bumperGeo.dispose();
    ribGeo.dispose();
  } else {
    const ventGeo = makeRoundedBox(0.006 * S, 0.008 * S, 0.14 * S, 0.002 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      for (const [vIdx, vy] of [[-0.014 * S], [0.002 * S], [0.018 * S]].entries()) {
        const vent = makeMesh(`di_side_vent_${side}_${vIdx + 1}`, ventGeo, matPanel);
        vent.position.set(sgn * (L.bodyW * 0.5 + 0.002 * S), L.bodyCenterY + vy[0], 0);
        animGroup.add(vent);
      }
    }
    ventGeo.dispose();
  }

  // 9. Structural Option B: Articulated Protective Carry / Tilt Bail (lid_pivot)
  if (L.hasCarryBail) {
    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const knuckle = makeMesh(`di_bail_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matChrome);
      knuckle.position.set(sgn * L.bailHalfW, L.bailHingeY + 0.006 * S, L.bailHingeZ);
      animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bailHingeY + 0.010 * S, L.bailHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-110, 0] },
      defaultOpenRatio: switchState
    }));
    const bailOff = makeOffsetGroup(lidPivot, 'bail_open_offset', { rot: [-switchState * 1.15, 0, 0] });

    const bailPts = [
      [-L.bailHalfW, 0, 0],
      [-L.bailHalfW, 0.036 * S, 0.024 * S],
      [-L.bailHalfW * 0.88, 0.044 * S, 0.088 * S],
      [L.bailHalfW * 0.88, 0.044 * S, 0.088 * S],
      [L.bailHalfW, 0.036 * S, 0.024 * S],
      [L.bailHalfW, 0, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, L.rBail, 20, 10, { capEnds: true });
    const bailMesh = markNamedPart(makeMesh('di_carry_bail_bar', bailGeo, matChrome));
    bailOff.add(bailMesh);
    bailGeo.dispose();

    const gripGeo = makeRoundedBox(L.bailHalfW * 0.72, L.rBail * 2.8, L.rBail * 2.8, L.rBail * 0.85, 2, 2.4);
    const gripMesh = makeMesh('di_carry_bail_grip', gripGeo, matRubber);
    gripMesh.position.set(0, 0.044 * S, 0.088 * S);
    bailOff.add(gripMesh);
    gripGeo.dispose();
  }

  // 10. Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topDeckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.30, L.controlRowY, L.frontRecessZ + 0.014 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.bodyW * 0.12, L.controlRowY, L.frontRecessZ + 0.014 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_3', animGroup, [xlrX, L.controlRowY, L.rearRecessZ - 0.024 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_di_box_main',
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