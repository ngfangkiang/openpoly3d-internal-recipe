// Asset: field_audio_recorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'field_audio_recorder',
  name: 'Portable Field Audio Recorder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'audio_recorder', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'audio', 'recorder', 'microphone', 'prop', 'field_gear'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top media bay for magnetic tape reels, cartridges, or glowing pickups',
    top_stack: 'Top center of hinged dust lid for stacking small field accessories',
    slot_1: 'Side XLR combo input port for external boom microphones or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadcast_slate',
      options: ['broadcast_slate', 'field_olive', 'vintage_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.98,
      step: 0.04
    },
    hasMicCage: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Broadcast Slate Deck',
      values: { colorway: 'broadcast_slate', accentColor: '', bodyWidth: 0.78, hasMicCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Recorder',
      values: { colorway: 'vintage_cream', accentColor: '', bodyWidth: 0.64, hasMicCage: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Field Rig',
      values: { colorway: 'field_olive', accentColor: '', bodyWidth: 0.96, hasMicCage: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Telemetry Capture',
      values: { colorway: 'broadcast_slate', accentColor: '#00E5FF', bodyWidth: 0.82, hasMicCage: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Studio Table Deck',
      values: { colorway: 'vintage_cream', accentColor: '#FF9E2C', bodyWidth: 0.9, hasMicCage: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_boom_microphone',
    'portable_cassette_tape',
    'studio_monitor_headphones',
    'rugged_equipment_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['broadcast_slate', 'field_olive', 'vintage_cream'], 'broadcast_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.64, 0.98, 0.78);
  const hasMicCage = options.hasMicCage !== undefined ? Boolean(options.hasMicCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasMicCage, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    broadcast_slate: { body: '#454E59', rubber: '#262B32', steel: '#B8C4D0', brass: '#D4A24C', dark: '#1D2228', rec: '#E03E48', glow: '#00E5FF' },
    field_olive:     { body: '#4F5D46', rubber: '#2B3028', steel: '#A8B3BC', brass: '#CFA04A', dark: '#1F241D', rec: '#E64C3C', glow: '#FF9E2C' },
    vintage_cream:   { body: '#E5DCC8', rubber: '#4E443B', steel: '#C5CED6', brass: '#D8A64E', dark: '#2E2823', rec: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.broadcast_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const lowerDeckH = 0.145 * S;
  const bodyD = 0.52 * S;
  const footH = 0.032 * S;
  const deckTopY = footH + lowerDeckH;
  const bayW = bodyW * 0.60;
  const bayH = 0.115 * S;
  const bayD = 0.29 * S;
  const bayX = -bodyW * 0.14;
  const bayZ = -0.075 * S;
  const bayTopY = deckTopY + bayH - 0.012 * S;
  const lidThick = 0.026 * S;
  const lidHingeY = bayTopY;
  const lidHingeZ = bayZ - bayD * 0.5;
  const L = strictLayout({
    S, bodyW, lowerDeckH, bodyD, footH, deckTopY,
    bayW, bayH, bayD, bayX, bayZ, bayTopY, lidThick, lidHingeY, lidHingeZ
  });

  const matBody = makeMat('mat_rec_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.45, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_rec_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_rec_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_rec_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.92, microKind: 'knurled_grip'
  });
  const matDark = makeMat('mat_rec_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.72, metalness: 0.08
  });
  const matRecBtn = makeMat('mat_rec_button', 'secondary_trim', {
    color: pal.rec, roughness: 0.52, metalness: 0.04
  });
  const matGlass = makeMat('mat_rec_glass', 'glass_clear', {
    color: '#A8D8EE', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLed = makeMat('mat_rec_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matVuScreen = makeCanvasDecal('mat_rec_vu_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2C3B4E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('REC 48kHz / 24-BIT', 26, 46, w - 52);
    ctx2d.fillStyle = '#E8F1F8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('00:14:28:09', 26, 94, w - 52);
    const barColors = ['#3FB950', '#3FB950', '#3FB950', '#3FB950', '#3FB950', '#3FB950', '#F2C94C', '#F2C94C', '#FF9E2C', '#E03E48'];
    for (let ch = 0; ch < 2; ch++) {
      const by = 122 + ch * 54;
      ctx2d.fillStyle = '#8CA0B3';
      ctx2d.font = 'bold 22px monospace';
      ctx2d.fillText(ch === 0 ? 'L' : 'R', 26, by + 26, 24);
      const active = ch === 0 ? 8 : 7;
      for (let i = 0; i < 10; i++) {
        ctx2d.fillStyle = i < active ? barColors[i] : '#1F2A36';
        ctx2d.fillRect(58 + i * 42, by, 34, 34);
      }
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearSpec = makeCanvasDecal('mat_rec_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('OP-3D FIELD PRO MK-IV', 28, 62, w - 56);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '22px monospace';
    ctx2d.fillText('PHANTOM +48V | BALANCED XLR', 28, 108, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('S/N: RT-0482-MY  DC 5V-12V', 28, 152, w - 56);
  }, { width: 512, height: 192, transparent: false, roughness: 0.42, metalness: 0.24 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadcast_slate;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rec_body) matByName.mat_rec_body.color.set(p.body);
    if (matByName.mat_rec_rubber) matByName.mat_rec_rubber.color.set(p.rubber);
    if (matByName.mat_rec_steel) matByName.mat_rec_steel.color.set(p.steel);
    if (matByName.mat_rec_brass) matByName.mat_rec_brass.color.set(p.brass);
    if (matByName.mat_rec_dark) matByName.mat_rec_dark.color.set(p.dark);
    if (matByName.mat_rec_button) matByName.mat_rec_button.color.set(p.rec);
    if (matByName.mat_rec_led) {
      matByName.mat_rec_led.color.set(g);
      setDayEmissive(matByName.mat_rec_led, g, 0.35);
      setNightEmissive(matByName.mat_rec_led, g, 1.55);
    }
    if (matByName.mat_rec_vu_screen) {
      setDayEmissive(matByName.mat_rec_vu_screen, g, 0.28);
      setNightEmissive(matByName.mat_rec_vu_screen, g, 1.15);
    }
  });

  const lowerDeck = markNamedPart(makeMesh(
    'recorder_chassis_lower',
    makeRoundedBox(L.bodyW, L.lowerDeckH, L.bodyD, 0.024 * S, 3, roleProfile.smoothness),
    matBody
  ));
  lowerDeck.position.set(0, L.footH + L.lowerDeckH * 0.5, 0);
  animGroup.add(lowerDeck);

  const footGeo = makeRoundedBox(0.088 * S, L.footH + 0.010 * S, 0.088 * S, 0.012 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`recorder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bumperGeo = makeRoundedBox(0.036 * S, L.lowerDeckH * 0.78, L.bodyD * 0.88, 0.012 * S, 2, 2.4);
  const lugGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bumper = markNamedPart(makeMesh(`recorder_side_bumper_${tag}`, bumperGeo, matRubber));
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.lowerDeckH * 0.5, 0);
    animGroup.add(bumper);

    const lug = makeMesh(`recorder_strap_lug_${tag}`, lugGeo, matSteel);
    lug.rotation.y = Math.PI * 0.5;
    lug.position.set(sx * (L.bodyW * 0.5 + 0.026 * S), L.footH + L.lowerDeckH * 0.62, -L.bodyD * 0.28);
    animGroup.add(lug);
  }
  bumperGeo.dispose();
  lugGeo.dispose();

  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.034 * S, L.bayH * 0.66, 0.010 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('recorder_tape_bay', bayGeo, matDark));
  bayMesh.position.set(L.bayX, L.deckTopY + L.bayH * 0.5 - 0.012 * S, L.bayZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const rReel = Math.min(L.bayW * 0.19, L.bayD * 0.30);
  const reelGeo = makeLatheProfile([
    [0, 0], [rReel, 0], [rReel, 0.010 * S], [rReel * 0.62, 0.010 * S],
    [rReel * 0.62, 0.028 * S], [rReel, 0.028 * S], [rReel, 0.036 * S],
    [rReel * 0.30, 0.036 * S], [rReel * 0.30, 0.044 * S], [0, 0.044 * S]
  ], 18);
  const reelFloorY = L.bayTopY - L.bayH * 0.66;
  const reelSpacing = L.bayW * 0.23;
  for (const [idx, rx] of [[1, L.bayX - reelSpacing], [2, L.bayX + reelSpacing]]) {
    const reel = markNamedPart(makeMesh(`recorder_tape_reel_${idx}`, reelGeo, matSteel));
    reel.position.set(rx, reelFloorY + 0.004 * S, L.bayZ - 0.010 * S);
    animGroup.add(reel);

    const hubCap = makeMesh(`recorder_reel_hub_${idx}`, new THREE.CylinderGeometry(rReel * 0.26, rReel * 0.26, 0.014 * S, 10), matBrass);
    hubCap.position.set(rx, reelFloorY + 0.044 * S, L.bayZ - 0.010 * S);
    animGroup.add(hubCap);
  }
  reelGeo.dispose();

  const headBlock = makeMesh('recorder_tape_head', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.28, 0.036 * S, 0.044 * S, 0.008 * S, 2, 2.5)), matBrass);
  headBlock.position.set(L.bayX, reelFloorY + 0.018 * S, L.bayZ + L.bayD * 0.26);
  animGroup.add(headBlock);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bayX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidFrameGeo = makeRecessedPanel(L.bayW + 0.012 * S, L.lidThick, L.bayD + 0.012 * S, 0.036 * S, L.lidThick * 0.55, 0.006 * S, { upAxis: '+y' });
  const lidFrame = markNamedPart(makeMesh('recorder_lid_frame', lidFrameGeo, matBody));
  lidFrame.position.set(0, L.lidThick * 0.5, L.bayD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidWindow = makeMesh('recorder_lid_window', makeRoundedBox(L.bayW - 0.064 * S, 0.010 * S, L.bayD - 0.064 * S, 0.003 * S, 1, 2.2), matGlass, false);
  lidWindow.position.set(0, L.lidThick * 0.62, L.bayD * 0.5);
  lidOffset.add(lidWindow);

  const lidLatch = makeMesh('recorder_lid_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.4)), matBrass);
  lidLatch.position.set(0, L.lidThick * 0.45, L.bayD + 0.010 * S);
  lidOffset.add(lidLatch);

  const knuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.044 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`recorder_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    knuckle.position.set(L.bayX + sx * (L.bayW * 0.34), L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const ctrlDeckX = L.bayX + L.bayW * 0.5 + (L.bodyW * 0.5 - (L.bayX + L.bayW * 0.5)) * 0.52;
  const ctrlDeckW = Math.max(0.14 * S, L.bodyW * 0.5 - (L.bayX + L.bayW * 0.5) - 0.030 * S);
  const ctrlPlinth = makeMesh('recorder_control_plinth', makeRoundedBox(ctrlDeckW, 0.026 * S, L.bayD, 0.008 * S, 2, 2.5), matDark);
  ctrlPlinth.position.set(ctrlDeckX, L.deckTopY + 0.008 * S, L.bayZ);
  animGroup.add(ctrlPlinth);

  const rKnob = Math.min(ctrlDeckW * 0.32, 0.046 * S);
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.12, 0], [rKnob * 1.12, 0.014 * S], [rKnob, 0.018 * S],
    [rKnob * 0.96, 0.056 * S], [rKnob * 0.84, 0.064 * S], [0, 0.064 * S]
  ], 18);
  const notchGeo = makeRoundedBox(0.008 * S, 0.010 * S, rKnob * 0.72, 0.002 * S, 1, 2.0);
  for (const [kIdx, kz] of [[1, L.bayZ - L.bayD * 0.24], [2, L.bayZ + L.bayD * 0.22]]) {
    const knob = markNamedPart(makeMesh(`recorder_gain_knob_${kIdx}`, knobGeo, matBrass));
    knob.position.set(ctrlDeckX, L.deckTopY + 0.018 * S, kz);
    animGroup.add(knob);

    const notch = makeMesh(`recorder_knob_notch_${kIdx}`, notchGeo, matDark);
    notch.position.set(ctrlDeckX, L.deckTopY + 0.081 * S, kz + rKnob * 0.28);
    animGroup.add(notch);
  }
  knobGeo.dispose();
  notchGeo.dispose();

  const tallyLed = markNamedPart(makeMesh('recorder_tally_led', new THREE.SphereGeometry(0.014 * S, 10, 8), matLed, false));
  tallyLed.position.set(ctrlDeckX, L.deckTopY + 0.024 * S, L.bayZ + L.bayD * 0.44);
  animGroup.add(tallyLed);

  const screenW = L.bodyW * 0.46;
  const screenH = L.lowerDeckH * 0.72;
  const screenBezel = markNamedPart(makeMesh(
    'recorder_vu_bezel',
    makeRoundedBox(screenW, screenH, 0.024 * S, 0.008 * S, 2, 2.5),
    matDark
  ));
  screenBezel.position.set(-L.bodyW * 0.16, L.footH + L.lowerDeckH * 0.52, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(screenBezel);

  mountSurfaceDecal('recorder_vu_screen', screenBezel, matVuScreen, [screenW * 0.88, screenH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const btnW = 0.044 * S;
  const btnStartX = L.bodyW * 0.14;
  const btnStep = Math.min(0.056 * S, (L.bodyW * 0.32) / 3.4);
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(btnW, 0.036 * S, 0.028 * S, 0.007 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const btn = makeMesh(`recorder_transport_btn_${i + 1}`, btnGeo, i === 0 ? matRecBtn : matSteel);
    btn.position.set(btnStartX + i * btnStep, L.footH + L.lowerDeckH * 0.50, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const rJack = 0.026 * S;
  const xlrGeo = makeLatheProfile([
    [0, 0], [rJack, 0], [rJack, 0.024 * S], [rJack * 0.78, 0.024 * S],
    [rJack * 0.78, 0.010 * S], [0, 0.010 * S]
  ], 14);
  xlrGeo.rotateZ(-Math.PI * 0.5);
  for (const [jIdx, jz] of [[1, -0.06 * S], [2, 0.08 * S]]) {
    const xlr = markNamedPart(makeMesh(`recorder_xlr_jack_${jIdx}`, xlrGeo, matSteel));
    xlr.position.set(L.bodyW * 0.5 + 0.012 * S, L.footH + L.lowerDeckH * 0.48, jz);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  const miniJackGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.024 * S, 10);
  miniJackGeo.rotateZ(Math.PI * 0.5);
  for (const [mIdx, mz] of [[1, -0.05 * S], [2, 0.04 * S]]) {
    const mj = makeMesh(`recorder_aux_jack_${mIdx}`, miniJackGeo, matBrass);
    mj.position.set(-L.bodyW * 0.5 - 0.018 * S, L.footH + L.lowerDeckH * 0.48, mz);
    animGroup.add(mj);
  }
  miniJackGeo.dispose();

  const rearBatteryGeo = makeRecessedPanel(L.bodyW * 0.38, L.lowerDeckH * 0.64, 0.024 * S, 0.018 * S, 0.014 * S, 0.004 * S, { face: '-z' });
  const rearBattery = makeMesh('recorder_rear_battery_door', rearBatteryGeo, matDark);
  rearBattery.position.set(-L.bodyW * 0.22, L.footH + L.lowerDeckH * 0.50, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearBattery);
  rearBatteryGeo.dispose();

  mountSurfaceDecal('recorder_rear_spec_plate', lowerDeck, matRearSpec, [L.bodyW * 0.34, L.lowerDeckH * 0.56], {
    face: '-z',
    offsetUV: [L.bodyW * 0.20, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const tripodPlate = makeMesh('recorder_tripod_mount', new THREE.CylinderGeometry(0.042 * S, 0.042 * S, 0.012 * S, 12), matBrass);
  tripodPlate.position.set(0, L.footH - 0.002 * S, 0);
  animGroup.add(tripodPlate);

  if (hasMicCage) {
    const micZ = L.bodyD * 0.34;
    const micSpanX = L.bodyW * 0.24;
    const rMic = 0.032 * S;
    const micGeo = makeLatheProfile([
      [0, 0], [rMic * 0.68, 0], [rMic * 0.68, 0.055 * S], [rMic * 0.96, 0.068 * S],
      [rMic, 0.125 * S], [rMic * 0.78, 0.148 * S], [0, 0.156 * S]
    ], 16);
    const micCollarGeo = new THREE.CylinderGeometry(rMic * 0.88, rMic * 0.96, 0.022 * S, 12);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const mountBase = makeMesh(`recorder_mic_collar_${tag}`, micCollarGeo, matDark);
      mountBase.position.set(sx * micSpanX, L.deckTopY + 0.008 * S, micZ);
      animGroup.add(mountBase);

      const capsule = markNamedPart(makeMesh(`recorder_xy_mic_${tag}`, micGeo, matBrass));
      capsule.position.set(sx * micSpanX, L.deckTopY + 0.012 * S, micZ);
      capsule.rotation.set(0.32, 0, -sx * 0.42);
      animGroup.add(capsule);
    }
    micGeo.dispose();
    micCollarGeo.dispose();

    const cageW = micSpanX + 0.095 * S;
    const cageH = 0.195 * S;
    const cageGeo = makeTaperedTube([
      [-cageW, L.deckTopY - 0.012 * S, micZ - 0.015 * S],
      [-cageW, L.deckTopY + cageH * 0.88, micZ + 0.020 * S],
      [-cageW * 0.55, L.deckTopY + cageH, micZ + 0.055 * S],
      [cageW * 0.55, L.deckTopY + cageH, micZ + 0.055 * S],
      [cageW, L.deckTopY + cageH * 0.88, micZ + 0.020 * S],
      [cageW, L.deckTopY - 0.012 * S, micZ - 0.015 * S]
    ], 0.013 * S, 20, 8, { profile: 'round', capEnds: true });
    const micCage = markNamedPart(makeMesh('recorder_mic_rollbar', cageGeo, matSteel));
    animGroup.add(micCage);
    cageGeo.dispose();

    for (const sx of [-1, 1]) {
      const brace = makeStrutBetween(
        `recorder_cage_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * cageW, L.deckTopY - 0.010 * S, micZ + 0.060 * S],
        [sx * cageW, L.deckTopY + cageH * 0.72, micZ + 0.018 * S],
        0.009 * S, matSteel, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
      void brace;
    }
  }

  addSocket('interior_socket', animGroup, [L.bayX, reelFloorY + 0.036 * S, L.bayZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.034 * S, L.footH + L.lowerDeckH * 0.48, 0.01 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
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