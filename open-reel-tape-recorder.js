// Asset: open_reel_tape_recorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'open_reel_tape_recorder',
  name: 'Open Reel Tape Recorder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'audio_playback', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'audio', 'tape_recorder', 'reel_to_reel', 'studio', 'analog', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top-rear splice storage bay for spare reels, tape, or small pickups',
    top_stack: 'Top center of hinged storage lid for stacking small studio accessories',
    slot_1: 'Right side audio input mount for external studio microphones or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_studio',
      options: ['walnut_studio', 'brushed_broadcast', 'cream_hi_fi']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    reelSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.15,
      step: 0.05
    },
    hasStudioAccessories: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Studio Deck',
      values: { colorway: 'walnut_studio', accentColor: '', reelSize: 1.0, hasStudioAccessories: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hi-Fi Deck',
      values: { colorway: 'cream_hi_fi', accentColor: '', reelSize: 0.75, hasStudioAccessories: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Broadcast Master',
      values: { colorway: 'brushed_broadcast', accentColor: '', reelSize: 1.15, hasStudioAccessories: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Mastering Deck',
      values: { colorway: 'brushed_broadcast', accentColor: '#00E5FF', reelSize: 1.05, hasStudioAccessories: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Cream Home Deck',
      values: { colorway: 'cream_hi_fi', accentColor: '#FF9E2C', reelSize: 0.90, hasStudioAccessories: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_studio_microphone',
    'analog_vu_amplifier',
    'retro_cassette_boombox',
    'magnetic_tape_reel_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_studio', 'brushed_broadcast', 'cream_hi_fi'], 'walnut_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const reelSize = clamp(options.reelSize, 0.75, 1.15, 1.0);
  const hasStudioAccessories = options.hasStudioAccessories !== undefined ? Boolean(options.hasStudioAccessories) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, reelSize, hasStudioAccessories, openAmount, nightMode, scale: scaleVal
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
    walnut_studio:     { cabinet: '#7C4D2B', face: '#C6CDD6', panelDark: '#2E343E', reel: '#D5DCE4', trim: '#D4A24C', rubber: '#262A30', tape: '#4A2C1D', vuGlow: '#FF9E2C', rec: '#D93848' },
    brushed_broadcast: { cabinet: '#363C46', face: '#AEB8C4', panelDark: '#1F242C', reel: '#CBD4DF', trim: '#7A8696', rubber: '#1C2026', tape: '#3D2418', vuGlow: '#00E5FF', rec: '#FF3B6B' },
    cream_hi_fi:       { cabinet: '#E8DEC8', face: '#D9C7A3', panelDark: '#3A3632', reel: '#E2D8C5', trim: '#C89B4B', rubber: '#2C2826', tape: '#523222', vuGlow: '#FFB347', rec: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_studio;
  const glowHex = resolveHex(accentColor, pal.vuGlow);

  const S = scaleVal;
  const footH = 0.032 * S;
  const rReel = 0.142 * reelSize * S;
  const rHub = 0.036 * reelSize * S;
  const rTapeL = rReel * 0.78;
  const rTapeR = rReel * 0.60;
  const reelSpacingX = rReel * 1.13 + 0.020 * S;
  const cabW = Math.max(0.62 * S, (reelSpacingX + rReel) * 2 + 0.044 * S);
  const cabH = 0.56 * S;
  const cabD = 0.27 * S;
  const topBayH = 0.056 * S;
  const mainCabH = cabH - topBayH;
  const faceZ = cabD * 0.5;
  const reelY = footH + cabH * 0.69;
  const reelZ = faceZ + 0.042 * S;
  const lidHingeY = footH + cabH;
  const lidHingeZ = -(cabD - 0.030 * S) * 0.5;
  const lowerBayY = footH + cabH * 0.20;
  const lowerBayH = cabH * 0.33;
  const lowerBayW = cabW - 0.052 * S;
  const headY = footH + cabH * 0.43;

  const L = strictLayout({
    S, footH, rReel, rHub, rTapeL, rTapeR, reelSpacingX,
    cabW, cabH, cabD, topBayH, mainCabH, faceZ,
    reelY, reelZ, lidHingeY, lidHingeZ,
    lowerBayY, lowerBayH, lowerBayW, headY,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35),
    hasStudioAccessories
  });

  const matCabinet = makeMat('mat_recorder_cabinet', colorway === 'walnut_studio' ? 'wood_natural' : 'primary_surface', {
    color: pal.cabinet,
    roughness: colorway === 'walnut_studio' ? 0.72 : 0.44,
    metalness: 0.04,
    microKind: colorway === 'walnut_studio' ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matFace = makeMat('mat_recorder_face', 'metal_hardware', {
    color: pal.face,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matPanelDark = makeMat('mat_recorder_panel_dark', 'secondary_trim', {
    color: pal.panelDark,
    roughness: 0.58,
    metalness: 0.14,
    microKind: 'panel_lines'
  });
  const matReel = makeMat('mat_recorder_reel', 'metal_hardware', {
    color: pal.reel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matTrim = makeMat('mat_recorder_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_recorder_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matKnob = makeMat('mat_recorder_knob', 'metal_hardware', {
    color: pal.face,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'knurled_grip'
  });
  const matTape = makeMat('mat_recorder_tape', 'secondary_trim', {
    color: pal.tape,
    roughness: 0.42,
    metalness: 0.12
  });
  const matRecBtn = makeMat('mat_recorder_rec_btn', 'cloth_accent', {
    color: pal.rec,
    roughness: 0.38,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_recorder_glass', 'glass_clear', {
    color: '#CFE8F5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false
  });
  const matLed = makeMat('mat_recorder_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRecLed = makeMat('mat_recorder_rec_led', 'emissive_core', {
    color: pal.rec,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pal.rec,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: pal.rec,
    dayEmissiveIntensity: 0.20,
    nightEmissive: pal.rec,
    nightEmissiveIntensity: 1.35
  });

  const drawVuFace = (needleDeg, chLabel) => (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EBD2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A2520';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const cx = w * 0.5;
    const cy = h * 0.96;
    const rad = h * 0.72;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, Math.PI * 1.18, Math.PI * 1.66);
    ctx2d.strokeStyle = '#23201D';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, Math.PI * 1.66, Math.PI * 1.84);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (1.18 + (i / 8) * 0.66);
      const r0 = rad - 10;
      const r1 = rad + 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#23201D';
      ctx2d.lineWidth = i % 2 === 0 ? 3 : 2;
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#23201D';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VU', cx, h * 0.56, w * 0.45);
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText(chLabel, cx, h * 0.74, w * 0.55);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillText('+3dB', w * 0.80, h * 0.34, w * 0.28);
    const nRad = (needleDeg * Math.PI) / 180;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.sin(nRad) * (rad + 4), cy - Math.cos(nRad) * (rad + 4));
    ctx2d.strokeStyle = '#141414';
    ctx2d.lineWidth = 3.5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B2B2B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  };

  const matVuL = makeCanvasDecal('mat_recorder_vu_l', drawVuFace(-14, 'CH-L'), {
    width: 256, height: 160, transparent: false, roughness: 0.34, metalness: 0.04,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });
  const matVuR = makeCanvasDecal('mat_recorder_vu_r', drawVuFace(10, 'CH-R'), {
    width: 256, height: 160, transparent: false, roughness: 0.34, metalness: 0.04,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });
  const matSpecPlate = makeCanvasDecal('mat_recorder_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2128';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RT-707 STUDIO', w * 0.5, h * 0.42, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('7.5 / 15 IPS · 2-TRACK', w * 0.5, h * 0.74, w - 28);
  }, { width: 256, height: 96, transparent: false, roughness: 0.36, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_studio;
    const gHex = rHex(applied.accentColor, p.vuGlow);
    if (matByName.mat_recorder_cabinet) matByName.mat_recorder_cabinet.color.set(p.cabinet);
    if (matByName.mat_recorder_face) matByName.mat_recorder_face.color.set(p.face);
    if (matByName.mat_recorder_panel_dark) matByName.mat_recorder_panel_dark.color.set(p.panelDark);
    if (matByName.mat_recorder_reel) matByName.mat_recorder_reel.color.set(p.reel);
    if (matByName.mat_recorder_trim) matByName.mat_recorder_trim.color.set(p.trim);
    if (matByName.mat_recorder_rubber) matByName.mat_recorder_rubber.color.set(p.rubber);
    if (matByName.mat_recorder_knob) matByName.mat_recorder_knob.color.set(p.face);
    if (matByName.mat_recorder_tape) matByName.mat_recorder_tape.color.set(p.tape);
    if (matByName.mat_recorder_rec_btn) matByName.mat_recorder_rec_btn.color.set(p.rec);
    if (matByName.mat_recorder_led) {
      matByName.mat_recorder_led.color.set(gHex);
      setDayEmissive(matByName.mat_recorder_led, gHex, 0.22);
      setNightEmissive(matByName.mat_recorder_led, gHex, 1.45);
    }
    if (matByName.mat_recorder_rec_led) {
      matByName.mat_recorder_rec_led.color.set(p.rec);
      setDayEmissive(matByName.mat_recorder_rec_led, p.rec, 0.20);
      setNightEmissive(matByName.mat_recorder_rec_led, p.rec, 1.35);
    }
    if (matByName.mat_recorder_vu_l) {
      setDayEmissive(matByName.mat_recorder_vu_l, gHex, 0.10);
      setNightEmissive(matByName.mat_recorder_vu_l, gHex, 0.92);
    }
    if (matByName.mat_recorder_vu_r) {
      setDayEmissive(matByName.mat_recorder_vu_r, gHex, 0.10);
      setNightEmissive(matByName.mat_recorder_vu_r, gHex, 0.92);
    }
  });

  // 1. Primary Cabinet Chassis & Isolation Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.030 * S, 0.008 * S], [0.028 * S, L.footH * 0.72], [0.024 * S, L.footH], [0, L.footH]
  ], 14);
  const footRingGeo = makeLatheProfile([
    [0, 0], [0.031 * S, 0], [0.031 * S, 0.008 * S], [0, 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.cabW * 0.5 - 0.062 * S);
      const fz = sz * (L.cabD * 0.5 - 0.052 * S);
      const foot = makeMesh(`recorder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const ring = makeMesh(`recorder_foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matTrim);
      ring.position.set(fx, L.footH - 0.008 * S, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  const cabGeo = makeRoundedBox(L.cabW, L.mainCabH, L.cabD, 0.014 * S, 2, L.smooth);
  const cabMesh = markNamedPart(makeMesh('recorder_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(0, L.footH + L.mainCabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Top-rear recessed splice & accessory compartment (upAxis: '+y' true hollow cavity)
  const topBayGeo = makeRecessedPanel(L.cabW - 0.036 * S, L.topBayH, L.cabD - 0.030 * S, 0.026 * S, L.topBayH * 0.74, 0.007 * S, { upAxis: '+y' });
  const topBayMesh = markNamedPart(makeMesh('recorder_top_bay', topBayGeo, matCabinet));
  topBayMesh.position.set(0, L.footH + L.mainCabH + L.topBayH * 0.5 - 0.004 * S, 0);
  animGroup.add(topBayMesh);
  topBayGeo.dispose();

  // Interior splice block + spare hub inside top recessed bay
  const spliceBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.044 * S, 0.003 * S, 1, 2.5));
  const spliceBlock = makeMesh('recorder_splice_block', spliceBlockGeo, matTrim);
  spliceBlock.position.set(-0.08 * S, L.footH + L.mainCabH + 0.016 * S, 0.01 * S);
  animGroup.add(spliceBlock);
  spliceBlockGeo.dispose();

  const spareCoilGeo = new THREE.TorusGeometry(0.034 * S, 0.007 * S, 8, 16);
  const spareCoil = makeMesh('recorder_spare_cable', spareCoilGeo, matRubber);
  spareCoil.rotation.x = Math.PI * 0.5;
  spareCoil.position.set(0.09 * S, L.footH + L.mainCabH + 0.015 * S, 0);
  animGroup.add(spareCoil);
  spareCoilGeo.dispose();

  // Hinged Top Storage Lid (Mandatory hinge_mechanism baseline lock at Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.028 * S, 0.022 * S, L.cabD - 0.022 * S, 0.007 * S, 2, L.smooth));
  const lidMesh = markNamedPart(makeMesh('recorder_top_lid', lidGeo, matCabinet));
  lidMesh.position.set(0, 0.011 * S, (L.cabD - 0.030 * S) * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.6));
  const lidTab = makeMesh('recorder_lid_tab', lidTrimGeo, matTrim);
  lidTab.position.set(0, 0.012 * S, (L.cabD - 0.022 * S) + 0.004 * S);
  lidOffset.add(lidTab);
  lidTrimGeo.dispose();

  // 2. Front Brushed Aluminum Transport Plate & Lower Recessed Control Bay
  const upperFaceH = L.cabH * 0.54;
  const upperFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.046 * S, upperFaceH, 0.020 * S, 0.007 * S, 2, 2.4));
  const upperFace = markNamedPart(makeMesh('recorder_upper_faceplate', upperFaceGeo, matFace));
  upperFace.position.set(0, L.footH + L.cabH * 0.65, L.faceZ + 0.006 * S);
  animGroup.add(upperFace);
  upperFaceGeo.dispose();

  const lowerBayGeo = makeRecessedPanel(L.lowerBayW, L.lowerBayH, 0.034 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' });
  const lowerBay = markNamedPart(makeMesh('recorder_control_bay', lowerBayGeo, matPanelDark));
  lowerBay.position.set(0, L.lowerBayY, L.faceZ + 0.010 * S);
  animGroup.add(lowerBay);
  lowerBayGeo.dispose();

  // 3. Twin Spinning Aluminum Open Tape Reels (reel_l_pivot & reel_r_pivot)
  const outerPts = [];
  const flangeSegs = 24;
  for (let i = 0; i < flangeSegs; i++) {
    const a = (i / flangeSegs) * Math.PI * 2;
    outerPts.push([Math.cos(a) * L.rReel, Math.sin(a) * L.rReel]);
  }
  const reelHoles = [];
  const rHoleIn = L.rHub + 0.018 * S;
  const rHoleOut = L.rReel - 0.016 * S;
  for (let h = 0; h < 3; h++) {
    const a0 = (h * Math.PI * 2) / 3 + 0.24;
    const a1 = a0 + 1.56;
    const hole = [];
    const arcSteps = 5;
    for (let k = 0; k <= arcSteps; k++) {
      const a = a0 + (k / arcSteps) * (a1 - a0);
      hole.push([Math.cos(a) * rHoleOut, Math.sin(a) * rHoleOut]);
    }
    for (let k = arcSteps; k >= 0; k--) {
      const a = a0 + (k / arcSteps) * (a1 - a0);
      hole.push([Math.cos(a) * rHoleIn, Math.sin(a) * rHoleIn]);
    }
    reelHoles.push(hole);
  }
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, 0.0045 * S, 0.0014 * S, {
    axis: 'z', bevelSegments: 1, holes: reelHoles
  }));
  const hubGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rHub, -0.018 * S], [L.rHub * 1.04, -0.008 * S],
    [L.rHub * 0.92, 0.012 * S], [L.rHub * 0.54, 0.016 * S], [L.rHub * 0.44, 0.026 * S], [0, 0.028 * S]
  ], 18);
  const spindleGeo = makeLatheProfile([
    [0, -0.036 * S], [0.014 * S, -0.036 * S], [0.014 * S, 0.004 * S], [0, 0.004 * S]
  ], 12);

  for (const [sideTag, sgn, rTape] of [['l', -1, L.rTapeL], ['r', 1, L.rTapeR]]) {
    const rx = sgn * L.reelSpacingX;
    const spindle = makeMesh(`recorder_spindle_${sideTag}`, spindleGeo, matTrim);
    spindle.rotation.x = Math.PI * 0.5;
    spindle.position.set(rx, L.reelY, L.reelZ - 0.008 * S);
    animGroup.add(spindle);

    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${sideTag}_pivot`, animGroup, [rx, L.reelY, L.reelZ], {
      role: 'rotor_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 22, spinAxis: 'z' }
    }));

    const backFlange = makeMesh(`reel_${sideTag}_flange_back`, flangeGeo, matReel);
    backFlange.position.set(0, 0, -0.010 * S);
    reelPivot.add(backFlange);

    const frontFlange = makeMesh(`reel_${sideTag}_flange_front`, flangeGeo, matReel);
    frontFlange.position.set(0, 0, 0.010 * S);
    reelPivot.add(frontFlange);

    const tapePackGeo = makeLatheProfile([
      [0, -0.0085 * S], [rTape, -0.0085 * S], [rTape, 0.0085 * S], [0, 0.0085 * S]
    ], 22);
    const tapePack = makeMesh(`reel_${sideTag}_tape_pack`, tapePackGeo, matTape);
    tapePack.rotation.x = Math.PI * 0.5;
    reelPivot.add(tapePack);
    tapePackGeo.dispose();

    const hub = makeMesh(`reel_${sideTag}_nab_hub`, hubGeo, matRubber);
    hub.rotation.x = Math.PI * 0.5;
    reelPivot.add(hub);

    const capNut = makeMesh(`reel_${sideTag}_cap_nut`, new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.014 * S, 10), matTrim);
    capNut.rotation.x = Math.PI * 0.5;
    capNut.position.set(0, 0, 0.022 * S);
    reelPivot.add(capNut);
  }
  flangeGeo.dispose();
  hubGeo.dispose();
  spindleGeo.dispose();

  // 4. Magnetic Head Block, Guide Rollers, Pinch Roller & Continuous Tape Path
  const headCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.068 * S, 0.044 * S, 0.009 * S, 2, 2.3));
  const headCover = markNamedPart(makeMesh('recorder_head_block', headCoverGeo, matFace));
  headCover.position.set(0, L.headY + 0.016 * S, L.faceZ + 0.026 * S);
  animGroup.add(headCover);
  headCoverGeo.dispose();

  const headStripeGeo = makeRoundedBox(0.145 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const headStripe = makeMesh('recorder_head_trim', headStripeGeo, matTrim);
  headStripe.position.set(0, L.headY + 0.016 * S, L.faceZ + 0.048 * S);
  animGroup.add(headStripe);
  headStripeGeo.dispose();

  const rollerGeo = makeLatheProfile([
    [0, -0.018 * S], [0.017 * S, -0.018 * S], [0.017 * S, -0.012 * S],
    [0.012 * S, -0.008 * S], [0.012 * S, 0.008 * S], [0.017 * S, 0.012 * S],
    [0.017 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const rollerX = L.reelSpacingX * 0.86;
  const rollerY = L.headY - 0.006 * S;
  for (const [rTag, sgn] of [['l', -1], ['r', 1]]) {
    const roller = makeMesh(`recorder_guide_roller_${rTag}`, rollerGeo, matTrim);
    roller.rotation.x = Math.PI * 0.5;
    roller.position.set(sgn * rollerX, rollerY, L.reelZ - 0.004 * S);
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  const pinchGeo = makeLatheProfile([
    [0, -0.014 * S], [0.022 * S, -0.014 * S], [0.022 * S, 0.014 * S], [0, 0.014 * S]
  ], 16);
  const pinchRoller = makeMesh('recorder_pinch_roller', pinchGeo, matRubber);
  pinchRoller.rotation.x = Math.PI * 0.5;
  pinchRoller.position.set(0.105 * S, L.headY - 0.014 * S, L.reelZ - 0.004 * S);
  animGroup.add(pinchRoller);
  pinchGeo.dispose();

  // Continuous magnetic tape ribbon threading from Left Reel -> Rollers -> Heads -> Right Reel
  const tapePts = [
    [-L.reelSpacingX - L.rTapeL * 0.88, L.reelY - L.rTapeL * 0.25, L.reelZ],
    [-rollerX - 0.010 * S, rollerY - 0.010 * S, L.reelZ],
    [-0.085 * S, L.headY - 0.022 * S, L.reelZ],
    [0, L.headY - 0.026 * S, L.reelZ],
    [0.085 * S, L.headY - 0.022 * S, L.reelZ],
    [rollerX + 0.010 * S, rollerY - 0.010 * S, L.reelZ],
    [L.reelSpacingX + L.rTapeR * 0.88, L.reelY - L.rTapeR * 0.25, L.reelZ]
  ];
  const tapeRibbonGeo = makeTaperedTube(tapePts, 0.0055 * S, 36, 6, {
    profile: 'ribbon', aspect: 0.16, normalHint: [0, 0, 1]
  });
  const tapeRibbon = markNamedPart(makeMesh('recorder_tape_path', tapeRibbonGeo, matTape));
  animGroup.add(tapeRibbon);
  tapeRibbonGeo.dispose();

  // 5. Lower Control Bay: Dual Illuminated VU Meters, Knobs, Piano Keys & Articulated Lever
  const bayBackZ = L.faceZ + 0.014 * S;
  const vuW = 0.108 * S;
  const vuH = 0.068 * S;
  const vuY = L.lowerBayY + 0.032 * S;
  const vuBoxGeo = makeRoundedBox(vuW, vuH, 0.014 * S, 0.003 * S, 1, 2.5);
  const vuGlassGeo = makeRoundedBox(vuW - 0.006 * S, vuH - 0.006 * S, 0.005 * S, 0.002 * S, 1, 2.4);

  for (const [vTag, vx, vMat] of [['l', -L.lowerBayW * 0.30, matVuL], ['r', -L.lowerBayW * 0.07, matVuR]]) {
    const vuHousing = markNamedPart(makeMesh(`recorder_vu_meter_${vTag}`, vuBoxGeo, matPanelDark));
    vuHousing.position.set(vx, vuY, bayBackZ + 0.004 * S);
    animGroup.add(vuHousing);

    mountSurfaceDecal(`recorder_vu_dial_${vTag}`, vuHousing, vMat, [vuW * 0.90, vuH * 0.88], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const vuGlass = makeMesh(`recorder_vu_glass_${vTag}`, vuGlassGeo, matGlass, false);
    vuGlass.position.set(vx, vuY, bayBackZ + 0.015 * S);
    animGroup.add(vuGlass);
  }
  vuBoxGeo.dispose();
  vuGlassGeo.dispose();

  // 4 Knurled Rotary Control Knobs
  const knobGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.019 * S, 0.005 * S], [0.016 * S, 0.007 * S],
    [0.015 * S, 0.022 * S], [0.013 * S, 0.025 * S], [0, 0.025 * S]
  ], 16);
  const knobPositions = [
    [-L.lowerBayW * 0.35, L.lowerBayY - 0.044 * S],
    [-L.lowerBayW * 0.21, L.lowerBayY - 0.044 * S],
    [-L.lowerBayW * 0.07, L.lowerBayY - 0.044 * S],
    [L.lowerBayW * 0.07, L.lowerBayY - 0.044 * S]
  ];
  for (const [ki, [kx, ky]] of knobPositions.entries()) {
    const knob = makeMesh(`recorder_knob_${ki + 1}`, knobGeo, matKnob);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, ky, bayBackZ + 0.004 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // 5 Tactile Piano-Key Transport Buttons (REW, STOP, PLAY, FF, REC)
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  for (let b = 0; b < 5; b++) {
    const bx = L.lowerBayW * 0.14 + (b - 1.5) * 0.032 * S;
    const isRec = b === 4;
    const btn = makeMesh(`recorder_btn_${b + 1}`, btnGeo, isRec ? matRecBtn : matFace);
    btn.position.set(bx, L.lowerBayY + 0.038 * S, bayBackZ + 0.010 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Glowing Pilot Jewels (PWR + REC)
  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const pwrLed = markNamedPart(makeMesh('recorder_pwr_led', jewelGeo, matLed, false));
  pwrLed.position.set(L.lowerBayW * 0.36, L.lowerBayY + 0.042 * S, bayBackZ + 0.012 * S);
  animGroup.add(pwrLed);

  const recLed = makeMesh('recorder_rec_led', jewelGeo, matRecLed, false);
  recLed.position.set(L.lowerBayW * 0.36, L.lowerBayY + 0.012 * S, bayBackZ + 0.012 * S);
  animGroup.add(recLed);
  jewelGeo.dispose();

  // Articulated Transport Play/Rec Selector Lever (lever_pivot)
  const leverBaseGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const leverBase = makeMesh('recorder_lever_plate', leverBaseGeo, matTrim);
  leverBase.position.set(L.lowerBayW * 0.34, L.lowerBayY - 0.038 * S, bayBackZ + 0.006 * S);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.lowerBayW * 0.34, L.lowerBayY - 0.038 * S, bayBackZ + 0.012 * S], {
    role: 'transport_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 30] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [-openAmount * 0.44, 0, 0] });
  const leverStem = makeStrutBetween('recorder_lever_stem', [0, 0, -0.004 * S], [0, 0.018 * S, 0.036 * S], 0.005 * S, matFace, {
    embed: 0.004 * S, parent: leverOffset
  });
  leverStem.castShadow = true;
  const leverTip = makeMesh('recorder_lever_tip', new THREE.SphereGeometry(0.013 * S, 12, 10), matRecBtn);
  leverTip.position.set(0, 0.020 * S, 0.040 * S);
  leverOffset.add(leverTip);

  // 6. Back-3/4 Polish: Rear Cooling Louver Bay, Spec Plate & Audio I/O Patch Panel
  const rearZ = -L.cabD * 0.5;
  const ventBayGeo = makeRecessedPanel(L.cabW * 0.64, L.cabH * 0.36, 0.024 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const ventBay = markNamedPart(makeMesh('recorder_rear_vent_bay', ventBayGeo, matPanelDark));
  ventBay.position.set(0, L.footH + L.cabH * 0.62, rearZ - 0.006 * S);
  animGroup.add(ventBay);
  ventBayGeo.dispose();

  const slatGeo = makeRoundedBox(L.cabW * 0.56, 0.010 * S, 0.014 * S, 0.002 * S, 1, 2.4);
  for (let s = 0; s < 5; s++) {
    const sy = L.footH + L.cabH * 0.50 + s * (L.cabH * 0.062);
    const slat = makeMesh(`recorder_rear_louver_${s + 1}`, slatGeo, matFace);
    slat.position.set(0, sy, rearZ - 0.010 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  mountSurfaceDecal('recorder_rear_spec_decal', cabMesh, matSpecPlate, [0.22 * S, 0.082 * S], {
    face: '-z',
    offsetUV: [0, -0.11 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const jackGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S], [0.007 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  for (let j = 0; j < 4; j++) {
    const jx = -0.18 * S + j * 0.036 * S;
    const jack = makeMesh(`recorder_rear_jack_${j + 1}`, jackGeo, j % 2 === 0 ? matRecBtn : matTrim);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.footH + 0.085 * S, rearZ - 0.004 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const acInletGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const acInlet = makeMesh('recorder_rear_ac_inlet', acInletGeo, matRubber);
  acInlet.position.set(0.16 * S, L.footH + 0.085 * S, rearZ - 0.005 * S);
  animGroup.add(acInlet);
  acInletGeo.dispose();

  // 7. Structure Knob: Studio Rack-Ear Handles + Asymmetric Side Studio Microphone & Cable
  if (L.hasStudioAccessories) {
    const flangePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.044 * S, 0.005 * S, 1, 2.4));
    for (const [hTag, sgn] of [['l', -1], ['r', 1]]) {
      const hx = sgn * (L.cabW * 0.5 + 0.006 * S);
      const yTop = L.footH + L.cabH * 0.72;
      const yBot = L.footH + L.cabH * 0.24;

      const padT = makeMesh(`recorder_handle_pad_${hTag}_t`, flangePadGeo, matTrim);
      padT.position.set(hx, yTop, 0.02 * S);
      animGroup.add(padT);

      const padB = makeMesh(`recorder_handle_pad_${hTag}_b`, flangePadGeo, matTrim);
      padB.position.set(hx, yBot, 0.02 * S);
      animGroup.add(padB);

      const barPts = [
        [hx - sgn * 0.008 * S, yTop, 0.02 * S],
        [hx + sgn * 0.042 * S, yTop - 0.010 * S, 0.02 * S],
        [hx + sgn * 0.048 * S, (yTop + yBot) * 0.5, 0.02 * S],
        [hx + sgn * 0.042 * S, yBot + 0.010 * S, 0.02 * S],
        [hx - sgn * 0.008 * S, yBot, 0.02 * S]
      ];
      const handleBarGeo = makeTaperedTube(barPts, 0.011 * S, 20, 10);
      const handleBar = markNamedPart(makeMesh(`recorder_rack_handle_${hTag}`, handleBarGeo, matFace));
      animGroup.add(handleBar);
      handleBarGeo.dispose();
    }
    flangePadGeo.dispose();

    // Asymmetric Right-Side Vintage Studio Microphone + Holster + Coiled Cord (+X side)
    const micX = L.cabW * 0.5 + 0.056 * S;
    const micY = L.footH + L.cabH * 0.44;
    const micZ = -0.055 * S;
    const clipGeo = makeRoundedBox(0.058 * S, 0.028 * S, 0.036 * S, 0.005 * S, 1, 2.4);
    const micClip = makeMesh('recorder_mic_holster', clipGeo, matRubber);
    micClip.position.set(L.cabW * 0.5 + 0.024 * S, micY, micZ);
    animGroup.add(micClip);
    clipGeo.dispose();

    const micBodyGeo = makeLatheProfile([
      [0, -0.075 * S], [0.012 * S, -0.075 * S], [0.015 * S, -0.010 * S],
      [0.018 * S, 0.042 * S], [0.024 * S, 0.052 * S], [0.025 * S, 0.078 * S],
      [0.018 * S, 0.094 * S], [0, 0.098 * S]
    ], 16);
    const micBody = markNamedPart(makeMesh('recorder_studio_mic', micBodyGeo, matFace));
    micBody.position.set(micX, micY, micZ);
    animGroup.add(micBody);
    micBodyGeo.dispose();

    const micBandGeo = new THREE.TorusGeometry(0.024 * S, 0.004 * S, 8, 16);
    const micBand = makeMesh('recorder_mic_band', micBandGeo, matTrim);
    micBand.rotation.x = Math.PI * 0.5;
    micBand.position.set(micX, micY + 0.064 * S, micZ);
    animGroup.add(micBand);
    micBandGeo.dispose();

    const cordPts = [
      [micX, micY - 0.072 * S, micZ],
      [micX + 0.012 * S, micY - 0.135 * S, micZ - 0.010 * S],
      [micX - 0.024 * S, micY - 0.155 * S, micZ - 0.015 * S],
      [L.cabW * 0.5 - 0.008 * S, micY - 0.125 * S, micZ - 0.008 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 18, 8);
    const micCord = makeMesh('recorder_mic_cord', cordGeo, matRubber);
    animGroup.add(micCord);
    cordGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.mainCabH + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.024 * S, (L.cabD - 0.030 * S) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cabW * 0.5 + 0.035 * S, L.footH + L.cabH * 0.44, -0.055 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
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