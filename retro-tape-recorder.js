// Asset: retro_tape_recorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Top-loading cassette tape recorder with rear-hinged lid, spinning spindles, analog VU meter, and tactile transport keys.

export const meta = {
  id: 'retro_tape_recorder',
  name: 'Retro Tape Recorder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_audio', 'customizable_colorway'],
  sceneTags: ['retro', 'tech', 'tape', 'recorder', 'cassette', 'audio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cassette bay for loading cassette tapes or audio pickups',
    top_stack: 'Top center of closed cassette lid for stacking spare tapes or small props',
    slot_1: 'Right-side auxiliary jack port for microphone or headphone plug'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_cream',
      options: ['studio_cream', 'cyber_charcoal', 'amber_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    hasCassette: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Cream Deck',
      values: { colorway: 'studio_cream', accentColor: '', deckWidth: 0.56, hasCassette: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Recorder',
      values: { colorway: 'cyber_charcoal', accentColor: '', deckWidth: 0.44, hasCassette: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Walnut Studio Deck',
      values: { colorway: 'amber_walnut', accentColor: '', deckWidth: 0.68, hasCassette: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Recording Session',
      values: { colorway: 'cyber_charcoal', accentColor: '#00E5FF', deckWidth: 0.56, hasCassette: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open-Bay Monitor',
      values: { colorway: 'amber_walnut', accentColor: '#FF9E2C', deckWidth: 0.64, hasCassette: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'vintage_cassette_tape',
    'retro_desk_microphone',
    'studio_monitor_headphones',
    'analog_boombox_radio'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_cream', 'cyber_charcoal', 'amber_walnut'], 'studio_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.44, 0.68, 0.56);
  const hasCassette = options.hasCassette !== undefined ? Boolean(options.hasCassette) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasCassette, openAmount, nightMode, scale: scaleVal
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
    studio_cream:   { body: '#E8E0D0', deck: '#B8C4D0', trim: '#383F49', hardware: '#C9B382', rubber: '#2B3038', rec: '#D93B3B', cassette: '#2F343D', label: '#E85D3F', glow: '#FF9E2C' },
    cyber_charcoal: { body: '#3A414A', deck: '#5E6876', trim: '#232830', hardware: '#B8C4D0', rubber: '#1F2329', rec: '#FF3B5C', cassette: '#222730', label: '#00B8CC', glow: '#00E5FF' },
    amber_walnut:   { body: '#8B5A32', deck: '#D4C3A3', trim: '#3A2E25', hardware: '#D4A24C', rubber: '#26211D', rec: '#C93B4B', cassette: '#3A312B', label: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = deckWidth * S;
  const bodyH = 0.152 * S;
  const bodyD = 0.42 * S;
  const footH = 0.022 * S;
  const rFoot = 0.026 * S;
  const deckY = footH + bodyH;
  const deckPlateH = 0.012 * S;
  const deckTopY = deckY + deckPlateH - 0.004 * S;

  const wellW = bodyW * 0.48;
  const wellD = bodyD * 0.45;
  const wellH = 0.042 * S;
  const wellX = -bodyW * 0.17;
  const wellZ = -bodyD * 0.07;
  const wellTopY = deckTopY + 0.012 * S;
  const cavityFloorY = wellTopY - wellH * 0.72;
  const lidThick = 0.014 * S;
  const lidHingeY = wellTopY;
  const lidHingeZ = wellZ - wellD * 0.5;

  const spkW = bodyW * 0.30;
  const spkD = bodyD * 0.38;
  const spkX = bodyW * 0.27;
  const spkZ = bodyD * 0.06;

  const vuW = bodyW * 0.28;
  const vuD = bodyD * 0.19;
  const vuX = bodyW * 0.27;
  const vuZ = -bodyD * 0.25;

  const rSpindle = 0.018 * S;
  const spindleSpan = wellW * 0.22;
  const rKnob = 0.022 * S;
  const rLed = 0.009 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, rFoot, deckY, deckPlateH, deckTopY,
    wellW, wellD, wellH, wellX, wellZ, wellTopY, cavityFloorY,
    lidThick, lidHingeY, lidHingeZ,
    spkW, spkD, spkX, spkZ,
    vuW, vuD, vuX, vuZ,
    rSpindle, spindleSpan, rKnob, rLed
  });

  const bodyMicro = colorway === 'amber_walnut' ? 'wood' : 'panel_lines';
  const bodyRough = colorway === 'amber_walnut' ? 0.72 : 0.46;

  const matBody = makeMat('mat_recorder_body', 'primary_surface', {
    color: pal.body, roughness: bodyRough, metalness: 0.04,
    microTexture: true, microKind: bodyMicro, weathering: roleProfile.weatheringPreset
  });
  const matDeck = makeMat('mat_recorder_deck', 'metal_hardware', {
    color: pal.deck, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_recorder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_recorder_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_recorder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matRecKey = makeMat('mat_recorder_rec_key', 'cloth_accent', {
    color: pal.rec, roughness: 0.36, metalness: 0.06
  });
  const matCassette = makeMat('mat_cassette_shell', 'secondary_trim', {
    color: pal.cassette, roughness: 0.48, metalness: 0.05
  });
  const matGlass = makeMat('mat_recorder_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_recorder_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matVuDecal = makeCanvasDecal('mat_vu_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7ECCF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A3228';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    const cx = w * 0.5;
    const cy = h * 1.08;
    const rad = h * 0.84;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, Math.PI * 1.18, Math.PI * 1.66);
    ctx2d.strokeStyle = '#262B32';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, Math.PI * 1.66, Math.PI * 1.82);
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 12;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (1.18 + (i / 8) * 0.64);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad - 18), cy + Math.sin(a) * (rad - 18));
      ctx2d.lineTo(cx + Math.cos(a) * (rad + 14), cy + Math.sin(a) * (rad + 14));
      ctx2d.strokeStyle = i >= 6 ? '#D93B3B' : '#262B32';
      ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#262B32';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VU', w * 0.5, h * 0.72, w * 0.4);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('-20   -10   -5   0   +3', w * 0.5, h * 0.44, w * 0.82);
    const needleA = Math.PI * 1.56;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleA) * (rad + 6), cy + Math.sin(needleA) * (rad + 6));
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
  }, {
    width: 512, height: 256, roughness: 0.30, metalness: 0.04, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matNameplateDecal = makeCanvasDecal('mat_recorder_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9B382';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2ECE0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POLY-DECK RT-84', w * 0.5, h * 0.58, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('AUTO-LEVEL STEREO CASSETTE', w * 0.5, h * 0.84, w - 28);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.25 });

  const matRearSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE3EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL: RT-84 PRO', 18, 36, w - 36);
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('POWER: DC 6V / 4x C-CELL', 18, 66, w - 36);
    ctx2d.fillText('FREQ: 60Hz - 14kHz', 18, 92, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('OPENPOLY AUDIO LABS', 18, 114, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  const matCassetteLabel = makeCanvasDecal('mat_cassette_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.label;
    ctx2d.fillRect(0, 0, w, h * 0.34);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, h * 0.34, w, h * 0.08);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SIDE A  ·  C-90', 14, h * 0.25, w - 28);
    ctx2d.fillStyle = '#383F49';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MIX TAPE VOL. 1', w * 0.5, h * 0.86, w - 24);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_recorder_body) matByName.mat_recorder_body.color.set(p.body);
    if (matByName.mat_recorder_deck) matByName.mat_recorder_deck.color.set(p.deck);
    if (matByName.mat_recorder_trim) matByName.mat_recorder_trim.color.set(p.trim);
    if (matByName.mat_recorder_hardware) matByName.mat_recorder_hardware.color.set(p.hardware);
    if (matByName.mat_recorder_rubber) matByName.mat_recorder_rubber.color.set(p.rubber);
    if (matByName.mat_recorder_rec_key) matByName.mat_recorder_rec_key.color.set(p.rec);
    if (matByName.mat_cassette_shell) matByName.mat_cassette_shell.color.set(p.cassette);
    if (matByName.mat_recorder_led) {
      matByName.mat_recorder_led.color.set(gHex);
      setDayEmissive(matByName.mat_recorder_led, gHex, 0.22);
      setNightEmissive(matByName.mat_recorder_led, gHex, 1.55);
    }
    if (matByName.mat_vu_meter_decal) {
      setDayEmissive(matByName.mat_vu_meter_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_vu_meter_decal, gHex, 1.15);
    }
  });

  // 1. Primary Chassis & Rubber Feet
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW, L.bodyH, L.bodyD, 0.020 * S, { segments: 2, smoothness: 2.35, taper: 0.96 }
  ));
  const chassisMesh = markNamedPart(makeMesh('recorder_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.84, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`recorder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Sculpted side bumper cheeks
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.bodyH * 0.72, L.bodyD * 0.84, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
    cheek.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), L.footH + L.bodyH * 0.48, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Top brushed aluminum deck plate
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.90, L.deckPlateH, L.bodyD * 0.88, 0.006 * S, 1, 2.6));
  const deckMesh = markNamedPart(makeMesh('top_deck_plate', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckTopY - L.deckPlateH * 0.5, -0.004 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Corner deck screws
  const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.004 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const screw = makeMesh(`deck_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matHardware);
      screw.position.set(sx * (L.bodyW * 0.42), L.deckTopY + 0.0015 * S, sz * (L.bodyD * 0.40) - 0.004 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 2. Hollow Recessed Cassette Well & Spinning Spindles
  const wellGeo = makeRecessedPanel(L.wellW, L.wellH, L.wellD, 0.018 * S, L.wellH * 0.72, 0.005 * S, { upAxis: '+y' });
  const wellMesh = markNamedPart(makeMesh('cassette_well', wellGeo, matTrim));
  wellMesh.position.set(L.wellX, L.wellTopY - L.wellH * 0.5, L.wellZ);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  // Magnetic read/write head & pinch roller inside front of cassette well
  const magHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.5));
  const magHead = makeMesh('magnetic_read_head', magHeadGeo, matHardware);
  magHead.position.set(L.wellX, L.cavityFloorY + 0.008 * S, L.wellZ + L.wellD * 0.34);
  animGroup.add(magHead);
  magHeadGeo.dispose();

  const pinchGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 10);
  const pinchRoller = makeMesh('pinch_roller', pinchGeo, matRubber);
  pinchRoller.position.set(L.wellX + 0.036 * S, L.cavityFloorY + 0.008 * S, L.wellZ + L.wellD * 0.34);
  animGroup.add(pinchRoller);
  pinchGeo.dispose();

  // Twin rotary tape spindles
  const spindleGeo = makeLatheProfile([
    [0, 0], [L.rSpindle, 0], [L.rSpindle, 0.006 * S],
    [L.rSpindle * 0.56, 0.008 * S], [L.rSpindle * 0.56, 0.020 * S],
    [L.rSpindle * 0.42, 0.023 * S], [0, 0.023 * S]
  ], 12);
  const splineGeo = makeRoundedBox(0.004 * S, 0.014 * S, L.rSpindle * 1.45, 0.001 * S, 1, 2.4);
  for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${tag}_pivot`, animGroup, [
      L.wellX + sgn * L.spindleSpan, L.cavityFloorY + 0.002 * S, L.wellZ - 0.008 * S
    ], {
      role: 'tape_reel_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const hub = makeMesh(`spindle_hub_${tag}`, spindleGeo, matHardware);
    reelPivot.add(hub);
    for (let k = 0; k < 3; k++) {
      const spline = makeMesh(`spindle_spline_${tag}_${k}`, splineGeo, matDeck);
      spline.position.set(0, 0.012 * S, 0);
      spline.rotation.y = (k * Math.PI) / 3;
      reelPivot.add(spline);
    }
  }
  spindleGeo.dispose();
  splineGeo.dispose();

  // 3. Optional Removable Cassette Tape (structure knob)
  if (hasCassette) {
    const cassW = L.wellW - 0.048 * S;
    const cassD = L.wellD - 0.052 * S;
    const cassH = 0.016 * S;
    const cassY = L.cavityFloorY + 0.006 * S + cassH * 0.5;
    const cassGeo = bakeConvexEdgeHighlight(makeRoundedBox(cassW, cassH, cassD, 0.004 * S, 1, 2.4));
    const cassMesh = markNamedPart(makeMesh('cassette_tape_shell', cassGeo, matCassette));
    cassMesh.position.set(L.wellX, cassY, L.wellZ - 0.004 * S);
    animGroup.add(cassMesh);
    cassGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(cassW * 0.68, cassH + 0.004 * S, 0.022 * S, 0.003 * S, 1, 2.5));
    const bridge = makeMesh('cassette_tape_bridge', bridgeGeo, matTrim);
    bridge.position.set(L.wellX, cassY + 0.001 * S, L.wellZ + cassD * 0.40);
    animGroup.add(bridge);
    bridgeGeo.dispose();

    const spoolGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, cassH + 0.003 * S, 14);
    for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
      const spool = makeMesh(`cassette_tape_spool_${tag}`, spoolGeo, matRubber);
      spool.position.set(L.wellX + sgn * L.spindleSpan, cassY + 0.001 * S, L.wellZ - 0.008 * S);
      animGroup.add(spool);
    }
    spoolGeo.dispose();

    mountSurfaceDecal('cassette_top_label', cassMesh, matCassetteLabel, [cassW * 0.84, cassD * 0.54], {
      face: '+y',
      offsetUV: [0, 0.010 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 4. Rear-Hinged Cassette Lid with True Cutout Viewing Window
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.wellX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const hw = L.wellW * 0.5;
  const hd = L.wellD * 0.5;
  const winW = L.wellW * 0.34;
  const winD = L.wellD * 0.27;
  const lidFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]],
    L.lidThick, 0.004 * S,
    {
      axis: 'y',
      cornerRadius: 0.010 * S,
      bevelSegments: 1,
      holes: [[[-winW, -winD], [winW, -winD], [winW, winD], [-winW, winD]]]
    }
  ));
  const lidFrame = markNamedPart(makeMesh('cassette_lid_frame', lidFrameGeo, matDeck));
  lidFrame.position.set(0, L.lidThick * 0.5, L.wellD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidGlassGeo = makeRoundedBox(winW * 2.04, 0.004 * S, winD * 2.04, 0.001 * S, 1, 2.0);
  const lidGlass = markNamedPart(makeMesh('cassette_lid_window', lidGlassGeo, matGlass, false));
  lidGlass.position.set(0, L.lidThick * 0.55, L.wellD * 0.5);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4));
  const lidLatch = makeMesh('cassette_lid_latch', latchGeo, matHardware);
  lidLatch.position.set(0, L.lidThick * 0.55, L.wellD + 0.005 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.032 * S, 10);
  for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${tag}`, hingeKnuckleGeo, matHardware);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sgn * (L.wellW * 0.34), 0.002 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 5. Recessed Speaker Grille & Analog VU Meter (Right Top Deck)
  const spkWellGeo = makeRecessedPanel(L.spkW, 0.022 * S, L.spkD, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' });
  const spkWell = markNamedPart(makeMesh('speaker_grille_bay', spkWellGeo, matTrim));
  spkWell.position.set(L.spkX, L.deckTopY - 0.003 * S, L.spkZ);
  animGroup.add(spkWell);
  spkWellGeo.dispose();

  const slatCount = 6;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spkW - 0.026 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4));
  for (let i = 0; i < slatCount; i++) {
    const t = (i / (slatCount - 1)) - 0.5;
    const slat = makeMesh(`speaker_slat_${i + 1}`, slatGeo, matDeck);
    slat.position.set(L.spkX, L.deckTopY + 0.005 * S, L.spkZ + t * (L.spkD - 0.044 * S));
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Analog VU Meter recessed bezel + 512px decal + glass cover
  const vuHousingGeo = makeRecessedPanel(L.vuW, 0.024 * S, L.vuD, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' });
  const vuHousing = markNamedPart(makeMesh('vu_meter_bezel', vuHousingGeo, matTrim));
  vuHousing.position.set(L.vuX, L.deckTopY + 0.002 * S, L.vuZ);
  animGroup.add(vuHousing);
  vuHousingGeo.dispose();

  const vuBackGeo = makeRoundedBox(L.vuW - 0.024 * S, 0.006 * S, L.vuD - 0.024 * S, 0.001 * S, 1, 2.0);
  const vuBack = makeMesh('vu_meter_dial_plate', vuBackGeo, matTrim);
  vuBack.position.set(L.vuX, L.deckTopY + 0.001 * S, L.vuZ);
  animGroup.add(vuBack);
  vuBackGeo.dispose();

  mountSurfaceDecal('vu_meter_face_decal', vuBack, matVuDecal, [L.vuW - 0.028 * S, L.vuD - 0.028 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const vuGlassGeo = makeRoundedBox(L.vuW - 0.022 * S, 0.0035 * S, L.vuD - 0.022 * S, 0.001 * S, 1, 2.0);
  const vuGlass = makeMesh('vu_meter_glass', vuGlassGeo, matGlass, false);
  vuGlass.position.set(L.vuX, L.deckTopY + 0.012 * S, L.vuZ);
  animGroup.add(vuGlass);
  vuGlassGeo.dispose();

  // Glowing REC / Power Status LED with metal collar
  const ledCollarGeo = new THREE.CylinderGeometry(L.rLed * 1.45, L.rLed * 1.65, 0.006 * S, 12);
  const ledCollar = makeMesh('power_led_collar', ledCollarGeo, matHardware);
  ledCollar.position.set(L.vuX - L.vuW * 0.36, L.deckTopY + 0.003 * S, L.vuZ + L.vuD * 0.5 + 0.024 * S);
  animGroup.add(ledCollar);
  ledCollarGeo.dispose();

  const ledDomeGeo = new THREE.SphereGeometry(L.rLed, 12, 8);
  const ledDome = markNamedPart(makeMesh('power_status_led', ledDomeGeo, matLed, false));
  ledDome.position.set(L.vuX - L.vuW * 0.36, L.deckTopY + 0.006 * S, L.vuZ + L.vuD * 0.5 + 0.024 * S);
  animGroup.add(ledDome);
  ledDomeGeo.dispose();

  // 6. Front Piano Transport Keys & Nameplate (+Z Hero Face)
  const keyBayW = L.bodyW * 0.62;
  const keyBayH = 0.044 * S;
  const keyBayD = 0.046 * S;
  const keyBayX = -L.bodyW * 0.11;
  const keyBayY = L.footH + L.bodyH * 0.72;
  const keyBayZ = L.bodyD * 0.5 - 0.014 * S;

  const keyBayGeo = makeRecessedPanel(keyBayW, keyBayH, keyBayD, 0.008 * S, 0.028 * S, 0.004 * S, { face: '+z' });
  const keyBay = markNamedPart(makeMesh('transport_key_bay', keyBayGeo, matTrim));
  keyBay.position.set(keyBayX, keyBayY, keyBayZ);
  animGroup.add(keyBay);
  keyBayGeo.dispose();

  const keyNames = ['rec', 'play', 'rew', 'ff', 'stop', 'pause'];
  const keySpacing = (keyBayW - 0.032 * S) / keyNames.length;
  const keyW = keySpacing * 0.80;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, 0.024 * S, 0.044 * S, 0.004 * S, 1, 2.5));
  for (let i = 0; i < keyNames.length; i++) {
    const kName = keyNames[i];
    const kx = keyBayX - (keyBayW - 0.032 * S) * 0.5 + keySpacing * (i + 0.5);
    const isPressed = (kName === 'play' && hasCassette && openAmount < 0.15);
    const kMat = kName === 'rec' ? matRecKey : matHardware;
    const keyMesh = makeMesh(`transport_key_${kName}`, keyGeo, kMat);
    keyMesh.position.set(kx, keyBayY - (isPressed ? 0.004 * S : 0), keyBayZ + 0.022 * S - (isPressed ? 0.008 * S : 0));
    keyMesh.rotation.x = isPressed ? 0.14 : 0.04;
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  mountSurfaceDecal('front_brand_nameplate', chassisMesh, matNameplateDecal, [L.bodyW * 0.34, 0.036 * S], {
    face: '+z',
    offsetUV: [L.bodyW * 0.24, -0.024 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Side Controls (+X / -X) & Rear Back-3/4 Polish (-Z)
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob * 0.96, 0.014 * S],
    [L.rKnob * 0.86, 0.022 * S], [0, 0.022 * S]
  ], 14);
  for (const [kTag, kz] of [['volume', L.bodyD * 0.16], ['tone', -L.bodyD * 0.06]]) {
    const knob = markNamedPart(makeMesh(`side_knob_${kTag}`, knobGeo, matHardware));
    knob.rotation.z = -Math.PI * 0.5;
    knob.position.set(L.bodyW * 0.5 + 0.006 * S, L.footH + L.bodyH * 0.52, kz);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const jackGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.012 * S, 10);
  for (const [jTag, jz] of [['mic', -L.bodyD * 0.24], ['ear', -L.bodyD * 0.32]]) {
    const jack = makeMesh(`aux_jack_${jTag}`, jackGeo, matHardware);
    jack.rotation.z = -Math.PI * 0.5;
    jack.position.set(L.bodyW * 0.5 + 0.004 * S, L.footH + L.bodyH * 0.42, jz);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  // Rear battery hatch & ventilation louvers (-Z)
  const battGeo = makeRecessedPanel(L.bodyW * 0.42, L.bodyH * 0.58, 0.020 * S, 0.010 * S, 0.008 * S, 0.003 * S, { face: '-z' });
  const battMesh = markNamedPart(makeMesh('rear_battery_door', battGeo, matTrim));
  battMesh.position.set(-L.bodyW * 0.22, L.footH + L.bodyH * 0.48, -L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(battMesh);
  battGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.28, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  for (let v = 0; v < 4; v++) {
    const vent = makeMesh(`rear_vent_louver_${v + 1}`, ventGeo, matTrim);
    vent.position.set(L.bodyW * 0.24, L.footH + L.bodyH * (0.28 + v * 0.13), -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', battMesh, matRearSpecDecal, [L.bodyW * 0.34, L.bodyH * 0.42], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear-mounted folding chrome carry handle (clears lid sweep arc cleanly)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.footH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.006 * S], {
    role: 'carry_handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 20] }
  }));
  const handleSpan = L.bodyW * 0.36;
  const handleDrop = 0.068 * S;
  const handleTubeGeo = makeTaperedTube([
    [-handleSpan, 0, 0.008 * S],
    [-handleSpan, 0, -handleDrop * 0.72],
    [-handleSpan * 0.84, 0, -handleDrop],
    [handleSpan * 0.84, 0, -handleDrop],
    [handleSpan, 0, -handleDrop * 0.72],
    [handleSpan, 0, 0.008 * S]
  ], 0.0085 * S, 18, 8);
  const handleMesh = markNamedPart(makeMesh('carry_handle_bar', handleTubeGeo, matHardware));
  handlePivot.add(handleMesh);
  handleTubeGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleSpan * 1.12, 0.022 * S, 0.024 * S, 0.007 * S, 1, 2.4));
  const gripMesh = makeMesh('carry_handle_grip', gripGeo, matRubber);
  gripMesh.position.set(0, 0, -handleDrop);
  handlePivot.add(gripMesh);
  gripGeo.dispose();

  // 8. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.wellX, L.cavityFloorY + 0.018 * S, L.wellZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.wellD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.010 * S, L.footH + L.bodyH * 0.42, -L.bodyD * 0.24], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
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