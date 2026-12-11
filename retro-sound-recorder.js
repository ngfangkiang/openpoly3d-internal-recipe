// Asset: retro_sound_recorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'retro_sound_recorder',
  name: 'Retro Field Sound Recorder',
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
  affordances: ['placeable_floor', 'openable_container', 'audio_device', 'customizable_colorway'],
  sceneTags: ['retro', 'audio', 'recorder', 'cassette', 'microphone', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed tape bay for cassette cartridges or glowing status indicators',
    top_stack: 'Top center of hinged deck lid for stacking notebooks, tapes, or small props',
    slot_1: 'Right-side audio jack port for external microphones or headphone cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'field_graphite',
      options: ['field_graphite', 'studio_silver', 'broadcast_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.76,
      max: 1.18,
      step: 0.04
    },
    hasStereoMics: {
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
      label: 'Field Graphite Recorder',
      values: { colorway: 'field_graphite', accentColor: '', deckWidth: 0.94, hasStereoMics: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Deck',
      values: { colorway: 'studio_silver', accentColor: '', deckWidth: 0.76, hasStereoMics: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Broadcast Deck',
      values: { colorway: 'broadcast_amber', accentColor: '', deckWidth: 1.18, hasStereoMics: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Studio Recording',
      values: { colorway: 'field_graphite', accentColor: '#FF3B6B', deckWidth: 0.96, hasStereoMics: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Bay Deck',
      values: { colorway: 'studio_silver', accentColor: '#00E5FF', deckWidth: 1.08, hasStereoMics: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cassette_tape_cartridge',
    'studio_boom_microphone',
    'vintage_over_ear_headphones',
    'reel_to_reel_tape_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['field_graphite', 'studio_silver', 'broadcast_amber'], 'field_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.76, 1.18, 0.94);
  const hasStereoMics = options.hasStereoMics !== undefined ? Boolean(options.hasStereoMics) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasStereoMics, openAmount, nightMode, scale: scaleVal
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
    field_graphite:  { body: '#3C434E', trim: '#232830', metal: '#B8C4D0', brass: '#D4A24C', tape: '#2D2724', led: '#FF3B6B', vuNight: '#FFB84D' },
    studio_silver:   { body: '#A8B3BE', trim: '#2E343D', metal: '#D4DDE6', brass: '#CFA052', tape: '#2A2523', led: '#00E5FF', vuNight: '#8FD3F4' },
    broadcast_amber: { body: '#B5622C', trim: '#2E2622', metal: '#C6CED6', brass: '#E2B454', tape: '#312620', led: '#FF9E2C', vuNight: '#FFAE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.field_graphite;
  const ledHex = resolveHex(accentColor, pal.led);
  const vuNightHex = resolveHex(accentColor, pal.vuNight);

  const S = scaleVal;
  const bodyW = deckWidth * S;
  const bodyH = 0.25 * S;
  const bodyD = 0.58 * S;
  const footH = 0.036 * S;
  const bayBorder = 0.068 * S;
  const bayDepth = 0.105 * S;
  const topY = footH + bodyH;
  const bayFloorY = topY - bayDepth;
  const lidW = bodyW - 0.056 * S;
  const lidD = bodyD - 0.056 * S;
  const lidH = 0.032 * S;
  const lidHingeY = topY + 0.006 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.028 * S;
  const reelOffsetX = Math.min(bodyW * 0.22, 0.21 * S);
  const rReel = Math.min(bodyW * 0.155, 0.142 * S);
  const rKnob = 0.034 * S;
  const rMic = 0.040 * S;
  const rJack = 0.016 * S;
  const rRoller = 0.017 * S;
  const rLed = 0.015 * S;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bayBorder, bayDepth, topY, bayFloorY,
    lidW, lidD, lidH, lidHingeY, lidHingeZ,
    reelOffsetX, rReel, rKnob, rMic, rJack, rRoller, rLed, frontZ, rearZ
  });

  const matBody = makeMat('mat_recorder_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.18,
    hdrMetalness: 0.45,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_recorder_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_recorder_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_recorder_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matTape = makeMat('mat_recorder_tape', 'secondary_trim', {
    color: pal.tape,
    roughness: 0.62,
    metalness: 0.06
  });
  const matKeyDark = makeMat('mat_recorder_key', 'secondary_trim', {
    color: '#343A44',
    roughness: 0.56,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_recorder_glass', 'glass_clear', {
    color: '#B8E4FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matLed = makeMat('mat_recorder_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matVuDecal = makeCanvasDecal('mat_recorder_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EBD2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2C2A27';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const cx = w * 0.5;
    const cy = h * 1.06;
    const rArc = h * 0.78;
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#2A2F36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rArc, Math.PI * 1.18, Math.PI * 1.62);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93848';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rArc, Math.PI * 1.62, Math.PI * 1.82);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2A2F36';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (1.18 + (0.64 * i) / 8);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rArc - 16), cy + Math.sin(a) * (rArc - 16));
      ctx2d.lineTo(cx + Math.cos(a) * (rArc + 10), cy + Math.sin(a) * (rArc + 10));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VU  dB', w * 0.5, h * 0.66, w - 60);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('-20   -10   -3   0   +3', w * 0.5, h * 0.24, w - 48);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 16);
    ctx2d.lineTo(cx + Math.cos(Math.PI * 1.56) * (rArc + 14), cy + Math.sin(Math.PI * 1.56) * (rArc + 14));
    ctx2d.stroke();
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.28,
    metalness: 0.05,
    emissive: vuNightHex,
    emissiveIntensity: nightMode ? 0.92 : 0.08,
    dayEmissive: '#FFF4D6',
    dayEmissiveIntensity: 0.08,
    nightEmissive: vuNightHex,
    nightEmissiveIntensity: 0.92
  });

  const matSpecDecal = makeCanvasDecal('mat_recorder_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FIELD DECK · SR-88', 28, 62, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('STEREO PCM / ANALOG TAPE', 28, 108, w - 56);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('DC 9V IN · 48V PHANTOM · XLR', 28, 152, w - 56);
    ctx2d.fillText('SERIAL NO. OP3D-1984-MY', 28, 198, w - 56);
  }, { width: 512, height: 256, transparent: false, roughness: 0.36, metalness: 0.22 });

  const matTopDecal = makeCanvasDecal('mat_recorder_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STEREO FIELD RECORDER', w * 0.5, h * 0.64, w - 40);
  }, { width: 512, height: 128, transparent: false, roughness: 0.32, metalness: 0.24 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.field_graphite;
    const lHex = rHex(applied.accentColor, p.led);
    const vHex = rHex(applied.accentColor, p.vuNight);
    if (matByName.mat_recorder_body) matByName.mat_recorder_body.color.set(p.body);
    if (matByName.mat_recorder_trim) matByName.mat_recorder_trim.color.set(p.trim);
    if (matByName.mat_recorder_metal) matByName.mat_recorder_metal.color.set(p.metal);
    if (matByName.mat_recorder_brass) matByName.mat_recorder_brass.color.set(p.brass);
    if (matByName.mat_recorder_tape) matByName.mat_recorder_tape.color.set(p.tape);
    if (matByName.mat_recorder_led) {
      matByName.mat_recorder_led.color.set(lHex);
      setDayEmissive(matByName.mat_recorder_led, lHex, 0.22);
      setNightEmissive(matByName.mat_recorder_led, lHex, 1.55);
    }
    if (matByName.mat_recorder_vu_decal) {
      setDayEmissive(matByName.mat_recorder_vu_decal, '#FFF4D6', 0.08);
      setNightEmissive(matByName.mat_recorder_vu_decal, vHex, 0.92);
    }
  });

  // 1. Primary Recessed Chassis & Rubber Isolation Feet
  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.bayBorder, L.bayDepth, 0.015 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('recorder_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.008 * S], [0.042 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`recorder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.095 * S), 0, sz * (L.bodyD * 0.5 - 0.095 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Side protective bumper cheeks (stepped proud of chassis to avoid coplanar Z-fighting)
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH - 0.022 * S, L.bodyD - 0.036 * S, 0.012 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const bumper = markNamedPart(makeMesh(`side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim));
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.bodyH * 0.5, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 2. Interior Tape Bay: Deck Floor Plate, Dual Spinning Tape Reels, Magnetic Head & Guide Rollers
  const deckBedGeo = makeRoundedBox(L.bodyW - L.bayBorder * 2 - 0.018 * S, 0.016 * S, L.bodyD - L.bayBorder * 2 - 0.018 * S, 0.006 * S, 1, 2.4);
  const deckBed = markNamedPart(makeMesh('tape_bay_bed', deckBedGeo, matTrim));
  deckBed.position.set(0, L.bayFloorY + 0.006 * S, 0);
  animGroup.add(deckBed);
  deckBedGeo.dispose();

  const reelFlangeGeo = makeLatheProfile([
    [0, 0], [L.rReel, 0], [L.rReel, 0.009 * S], [L.rReel * 0.42, 0.011 * S],
    [L.rReel * 0.36, 0.038 * S], [0, 0.038 * S]
  ], 20);
  const tapeCoilGeo = makeLatheProfile([
    [0, 0.009 * S], [L.rReel * 0.82, 0.009 * S], [L.rReel * 0.82, 0.030 * S], [0, 0.030 * S]
  ], 18);
  const reelTopGeo = makeLatheProfile([
    [0, 0.030 * S], [L.rReel, 0.030 * S], [L.rReel, 0.037 * S], [L.rReel * 0.44, 0.039 * S], [0, 0.039 * S]
  ], 20);
  const hubCapGeo = makeLatheProfile([
    [0, 0.038 * S], [L.rReel * 0.28, 0.038 * S], [L.rReel * 0.24, 0.056 * S], [0, 0.056 * S]
  ], 12);
  const spokeGeo = makeRoundedBox(L.rReel * 0.62, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4);

  for (const [tag, sx] of [['l', -1], ['r', 1]]) {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${tag}_pivot`, animGroup, [sx * L.reelOffsetX, L.bayFloorY + 0.012 * S, -0.025 * S], {
      role: 'tape_reel_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    reelPivot.add(makeMesh(`tape_reel_bot_${tag}`, reelFlangeGeo, matMetal));
    reelPivot.add(makeMesh(`tape_coil_${tag}`, tapeCoilGeo, matTape));
    reelPivot.add(makeMesh(`tape_reel_top_${tag}`, reelTopGeo, matMetal));
    reelPivot.add(makeMesh(`tape_reel_hub_${tag}`, hubCapGeo, matBrass));
    for (let k = 0; k < 3; k++) {
      const sp = makeMesh(`tape_reel_spoke_${tag}_${k}`, spokeGeo, matTrim);
      sp.position.set(0, 0.041 * S, 0);
      sp.rotation.y = (k * Math.PI * 2) / 3;
      reelPivot.add(sp);
    }
  }
  reelFlangeGeo.dispose(); tapeCoilGeo.dispose(); reelTopGeo.dispose(); hubCapGeo.dispose(); spokeGeo.dispose();

  // Magnetic read/write head bridge + twin stainless guide rollers at front of tape bay
  const headBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.046 * S, 0.008 * S, 2, 2.5));
  const headBlock = markNamedPart(makeMesh('magnetic_head_block', headBlockGeo, matMetal));
  headBlock.position.set(0, L.bayFloorY + 0.032 * S, L.bodyD * 0.5 - L.bayBorder - 0.042 * S);
  animGroup.add(headBlock);
  headBlockGeo.dispose();

  const rollerGeo = makeLatheProfile([
    [0, 0], [L.rRoller, 0], [L.rRoller, 0.048 * S], [L.rRoller * 0.55, 0.056 * S], [0, 0.056 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const roller = makeMesh(`tape_guide_roller_${sx > 0 ? 'l' : 'r'}`, rollerGeo, matBrass);
    roller.position.set(sx * (L.reelOffsetX * 0.85), L.bayFloorY + 0.010 * S, L.bodyD * 0.5 - L.bayBorder - 0.048 * S);
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  // Magnetic tape ribbon bridging left reel -> guide rollers -> head -> right reel
  const tapeRibbonGeo = makeTaperedTube([
    [-L.reelOffsetX, L.bayFloorY + 0.032 * S, -0.025 * S],
    [-L.reelOffsetX * 0.85, L.bayFloorY + 0.032 * S, L.bodyD * 0.5 - L.bayBorder - 0.048 * S],
    [0, L.bayFloorY + 0.032 * S, L.bodyD * 0.5 - L.bayBorder - 0.056 * S],
    [L.reelOffsetX * 0.85, L.bayFloorY + 0.032 * S, L.bodyD * 0.5 - L.bayBorder - 0.048 * S],
    [L.reelOffsetX, L.bayFloorY + 0.032 * S, -0.025 * S]
  ], 0.006 * S, 24, 6, { profile: 'ribbon', aspect: 2.6, normalHint: [0, 1, 0] });
  const tapeRibbon = makeMesh('magnetic_tape_ribbon', tapeRibbonGeo, matTape, false);
  animGroup.add(tapeRibbon);
  tapeRibbonGeo.dispose();

  // 3. Front Control Fascia (+Z): Analog VU Meter, 5 Piano-Key Transport Buttons, Dual Gain Knobs & REC LED
  const vuHousingW = Math.min(L.bodyW * 0.34, 0.30 * S);
  const vuHousingH = 0.125 * S;
  const vuHousingD = 0.036 * S;
  const vuHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(vuHousingW, vuHousingH, vuHousingD, 0.009 * S, 2, 2.5));
  const vuHousing = markNamedPart(makeMesh('vu_meter_housing', vuHousingGeo, matTrim));
  vuHousing.position.set(-L.bodyW * 0.24, L.footH + L.bodyH * 0.62, L.frontZ + vuHousingD * 0.34);
  animGroup.add(vuHousing);
  vuHousingGeo.dispose();

  mountSurfaceDecal('vu_meter_face', vuHousing, matVuDecal, [vuHousingW * 0.84, vuHousingH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const vuLensGeo = makeRoundedBox(vuHousingW * 0.88, vuHousingH * 0.82, 0.008 * S, 0.003 * S, 1, 2.4);
  const vuLens = makeMesh('vu_meter_glass', vuLensGeo, matGlass, false);
  vuLens.position.set(-L.bodyW * 0.24, L.footH + L.bodyH * 0.62, L.frontZ + vuHousingD * 0.84 + 0.011 * S);
  animGroup.add(vuLens);
  vuLensGeo.dispose();

  // 5 Tactile Transport Piano Keys along lower-left / center front edge
  const keyW = Math.min(L.bodyW * 0.072, 0.062 * S);
  const keyH = 0.044 * S;
  const keyD = 0.048 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.007 * S, 2, 2.4));
  const keyStartX = -L.bodyW * 0.36;
  const keyStepX = keyW + 0.012 * S;
  for (let i = 0; i < 5; i++) {
    const isRec = i === 0;
    const keyMat = isRec ? matLed : (i === 4 ? matMetal : matKeyDark);
    const keyMesh = makeMesh(`transport_key_${i + 1}`, keyGeo, keyMat);
    keyMesh.position.set(keyStartX + i * keyStepX, L.footH + 0.046 * S, L.frontZ + keyD * 0.34);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  // Dual Knurled Rotary Gain Knobs + REC Status LED on front-right
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.12, 0.014 * S],
    [L.rKnob, 0.018 * S], [L.rKnob * 0.94, 0.056 * S], [L.rKnob * 0.82, 0.062 * S], [0, 0.062 * S]
  ], 18);
  const knobRingGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.24, 0], [L.rKnob * 1.24, 0.010 * S], [0, 0.010 * S]
  ], 18);
  for (const [kIdx, kx] of [[1, L.bodyW * 0.16], [2, L.bodyW * 0.33]]) {
    const kRing = makeMesh(`gain_knob_ring_${kIdx}`, knobRingGeo, matBrass);
    kRing.rotation.x = Math.PI * 0.5;
    kRing.position.set(kx, L.footH + L.bodyH * 0.52, L.frontZ - 0.004 * S);
    animGroup.add(kRing);

    const knob = markNamedPart(makeMesh(`gain_knob_${kIdx}`, knobGeo, matMetal));
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, L.footH + L.bodyH * 0.52, L.frontZ + 0.004 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose(); knobRingGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.45, 0.014 * S], [L.rLed * 1.1, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const ledBezel = makeMesh('rec_led_bezel', ledBezelGeo, matMetal);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.bodyW * 0.03, L.footH + L.bodyH * 0.72, L.frontZ - 0.003 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledDome = markNamedPart(makeMesh('rec_status_led', new THREE.SphereGeometry(L.rLed, 12, 8), matLed, false));
  ledDome.position.set(L.bodyW * 0.03, L.footH + L.bodyH * 0.72, L.frontZ + 0.014 * S);
  animGroup.add(ledDome);

  // 4. Side Details (-X Speaker Louvers, +X Audio I/O Jacks & Carry Strap Lugs)
  const louverGeo = makeRoundedBox(0.018 * S, 0.012 * S, L.bodyD * 0.44, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louv = makeMesh(`speaker_louver_${i + 1}`, louverGeo, matMetal);
    louv.position.set(-L.bodyW * 0.5 - 0.022 * S, L.footH + 0.068 * S + i * 0.034 * S, 0.01 * S);
    animGroup.add(louv);
  }
  louverGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.35, 0], [L.rJack * 1.35, 0.016 * S],
    [L.rJack, 0.020 * S], [L.rJack, 0.030 * S], [0, 0.030 * S]
  ], 14);
  for (const [jIdx, jz] of [[1, -0.09 * S], [2, 0.04 * S], [3, 0.16 * S]]) {
    const jack = makeMesh(`audio_jack_${jIdx}`, jackGeo, jIdx === 1 ? matBrass : matMetal);
    jack.rotation.z = -Math.PI * 0.5;
    jack.position.set(L.bodyW * 0.5 + 0.018 * S, L.footH + L.bodyH * 0.52, jz);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const lugGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`strap_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
    lug.rotation.y = Math.PI * 0.5;
    lug.position.set(sx * (L.bodyW * 0.5 + 0.026 * S), L.footH + L.bodyH * 0.68, -L.bodyD * 0.28);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 5. Rear Panel Details (-Z): Battery Hatch, Spec Plate Decal & Hinge Knuckles
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.44, L.bodyH * 0.64, 0.022 * S, 0.006 * S, 2, 2.4));
  const rearPlate = markNamedPart(makeMesh('rear_spec_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(-L.bodyW * 0.20, L.footH + L.bodyH * 0.48, L.rearZ - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', rearPlate, matSpecDecal, [L.bodyW * 0.39, L.bodyH * 0.52], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const battHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.32, L.bodyH * 0.58, 0.020 * S, 0.007 * S, 2, 2.4));
  const battHatch = markNamedPart(makeMesh('rear_battery_hatch', battHatchGeo, matKeyDark));
  battHatch.position.set(L.bodyW * 0.24, L.footH + L.bodyH * 0.48, L.rearZ - 0.005 * S);
  animGroup.add(battHatch);
  battHatchGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.042 * S], [0.017 * S, -0.042 * S], [0.017 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = -Math.PI * 0.5;
    knuckle.position.set(sx * (L.lidW * 0.32), L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 6. Optional Stereo X/Y Condenser Microphones + Protective Roll Guard (Front-Mounted, Zero Lid Clipping)
  if (hasStereoMics) {
    const micBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.064 * S, 0.044 * S, 0.010 * S, 2, 2.4));
    const micStemGeo = makeLatheProfile([
      [0, 0], [L.rMic * 0.58, 0], [L.rMic * 0.62, 0.048 * S], [L.rMic * 0.78, 0.056 * S], [0, 0.056 * S]
    ], 14);
    const micCapsuleGeo = makeLatheProfile([
      [0, 0], [L.rMic * 0.88, 0], [L.rMic, 0.020 * S], [L.rMic, 0.068 * S],
      [L.rMic * 0.82, 0.094 * S], [L.rMic * 0.40, 0.106 * S], [0, 0.108 * S]
    ], 16);
    const micRingGeo = makeLatheProfile([
      [0, 0], [L.rMic * 1.04, 0], [L.rMic * 1.04, 0.012 * S], [0, 0.012 * S]
    ], 16);

    for (const [tag, sx] of [['l', -1], ['r', 1]]) {
      const baseX = sx * (L.bodyW * 0.34);
      const baseY = L.footH + L.bodyH * 0.86;
      const baseZ = L.frontZ + 0.012 * S;

      const micBase = markNamedPart(makeMesh(`stereo_mic_mount_${tag}`, micBaseGeo, matTrim));
      micBase.position.set(baseX, baseY, baseZ);
      animGroup.add(micBase);

      const micPod = new THREE.Group();
      micPod.name = `stereo_mic_pod_${tag}`;
      micPod.position.set(baseX, baseY + 0.010 * S, baseZ + 0.014 * S);
      micPod.rotation.set(Math.PI * 0.38, -sx * 0.36, 0);
      animGroup.add(micPod);

      micPod.add(makeMesh(`stereo_mic_stem_${tag}`, micStemGeo, matTrim));
      const capsule = makeMesh(`stereo_mic_capsule_${tag}`, micCapsuleGeo, matMetal);
      capsule.position.set(0, 0.050 * S, 0);
      micPod.add(capsule);
      const ring = makeMesh(`stereo_mic_ring_${tag}`, micRingGeo, matBrass);
      ring.position.set(0, 0.096 * S, 0);
      micPod.add(ring);

      const guardArc = makeStrutBetween(
        `mic_guard_bar_${tag}`,
        [baseX + sx * 0.044 * S, baseY + 0.014 * S, baseZ + 0.008 * S],
        [baseX - sx * 0.028 * S, baseY + 0.056 * S, baseZ + 0.148 * S],
        0.0075 * S,
        matMetal,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      guardArc.castShadow = true;
    }
    micBaseGeo.dispose(); micStemGeo.dispose(); micCapsuleGeo.dispose(); micRingGeo.dispose();
  }

  // 7. Hinged Framed Cassette Deck Lid (lid_pivot -> lid_open_offset, opens upward around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const railW = 0.058 * S;
  const frontRailD = 0.092 * S;
  const rearRailD = 0.056 * S;
  const sideRailD = L.lidD - frontRailD - rearRailD + 0.012 * S;
  const innerWindowW = L.lidW - railW * 2 + 0.012 * S;
  const innerWindowD = L.lidD - frontRailD - rearRailD + 0.012 * S;
  const windowCenterZ = rearRailD + innerWindowD * 0.5 - 0.006 * S;

  const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, frontRailD, 0.008 * S, 2, 2.5));
  const frontRail = markNamedPart(makeMesh('lid_front_rail', frontRailGeo, matMetal));
  frontRail.position.set(0, L.lidH * 0.5, L.lidD - frontRailD * 0.5);
  lidOffset.add(frontRail);
  frontRailGeo.dispose();

  mountSurfaceDecal('lid_brand_strip', frontRail, matTopDecal, [L.lidW * 0.66, frontRailD * 0.62], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, rearRailD, 0.008 * S, 2, 2.5));
  const rearRail = makeMesh('lid_rear_rail', rearRailGeo, matMetal);
  rearRail.position.set(0, L.lidH * 0.5, rearRailD * 0.5);
  lidOffset.add(rearRail);
  rearRailGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, L.lidH - 0.004 * S, sideRailD, 0.007 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const sRail = makeMesh(`lid_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matMetal);
    sRail.position.set(sx * (L.lidW * 0.5 - railW * 0.5), L.lidH * 0.5, windowCenterZ);
    lidOffset.add(sRail);
  }
  sideRailGeo.dispose();

  const lidGlassGeo = makeRoundedBox(innerWindowW, 0.010 * S, innerWindowD, 0.003 * S, 1, 2.2);
  const lidGlass = markNamedPart(makeMesh('lid_window_glass', lidGlassGeo, matGlass, false));
  lidGlass.position.set(0, L.lidH * 0.52, windowCenterZ);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  const lidLatch = makeMesh('lid_thumb_latch', latchGeo, matBrass);
  lidLatch.position.set(0, L.lidH * 0.42, L.lidD + 0.008 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayFloorY + 0.032 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.038 * S, L.footH + L.bodyH * 0.52, 0.04 * S], [0, Math.PI * 0.5, 0], {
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