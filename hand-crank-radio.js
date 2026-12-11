// Asset: hand_crank_radio | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Rugged vinyl-chibi emergency hand-crank survival radio with dynamo crank, tilting solar reading lamp,
// telescoping whip antenna, backlit AM/FM/WB tuning dial, side LED flashlight, and optional roll-bar handle.

export const meta = {
  id: 'hand_crank_radio',
  name: 'Emergency Hand Crank Radio',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'interactive_crank', 'portable_light', 'customizable_colorway'],
  sceneTags: ['camping', 'survival', 'radio', 'hand_crank', 'emergency', 'outdoor', 'prop', 'solar'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of solar panel lid for small compasses, glow sticks, or camp trinkets',
    slot_1: 'Side carabiner loop for lanyards, keychains, or signal whistles',
    interior_socket: 'Side LED flashlight emitter origin for volumetric beam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_red',
      options: ['rescue_red', 'ranger_olive', 'arctic_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    radioWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasRollBar: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rescue Emergency Radio',
      values: { colorway: 'rescue_red', accentColor: '', radioWidth: 0.36, hasRollBar: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Field Radio',
      values: { colorway: 'ranger_olive', accentColor: '', radioWidth: 0.28, hasRollBar: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Base Radio',
      values: { colorway: 'arctic_amber', accentColor: '', radioWidth: 0.48, hasRollBar: true, openAmount: 0.7, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night SOS Beacon',
      values: { colorway: 'rescue_red', accentColor: '#00E5FF', radioWidth: 0.38, hasRollBar: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Camp Receiver',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', radioWidth: 0.42, hasRollBar: false, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'solar_camp_lantern',
    'field_first_aid_kit',
    'brass_pocket_compass',
    'insulated_trail_thermos'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_red', 'ranger_olive', 'arctic_amber'], 'rescue_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const radioWidth = clamp(options.radioWidth, 0.28, 0.48, 0.36);
  const hasRollBar = options.hasRollBar !== undefined ? Boolean(options.hasRollBar) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, radioWidth, hasRollBar, openAmount, nightMode, scale: scaleVal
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
    rescue_red:   { body: '#C93B4B', rubber: '#2D333C', metal: '#B8C4D0', brass: '#D4A24C', led: '#FF9E2C', sos: '#FF3B4E' },
    ranger_olive: { body: '#3B7A57', rubber: '#272D2A', metal: '#A9B6C2', brass: '#D9A74A', led: '#FFCA3A', sos: '#E0483E' },
    arctic_amber: { body: '#D98A2B', rubber: '#2F3640', metal: '#C4CFD9', brass: '#E2B454', led: '#00E5FF', sos: '#D93B3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = radioWidth * S;
  const bodyH = 0.21 * S;
  const bodyD = 0.145 * S;
  const footH = 0.018 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;

  const rSpeaker = Math.min(bodyH * 0.34, bodyW * 0.20);
  const speakerX = bodyW * 0.22;
  const speakerY = bodyCenterY + 0.004 * S;

  const dialW = bodyW * 0.40;
  const dialH = bodyH * 0.33;
  const dialX = -bodyW * 0.21;
  const dialY = bodyCenterY + bodyH * 0.22;

  const rKnob = 0.022 * S;
  const tuneKnobX = -bodyW * 0.14;
  const tuneKnobY = bodyCenterY - bodyH * 0.20;
  const volKnobX = -bodyW * 0.33;
  const volKnobY = bodyCenterY - bodyH * 0.20;

  const rCrankHub = 0.028 * S;
  const hubDepth = 0.018 * S;
  const crankY = bodyCenterY + 0.005 * S;
  const crankZ = -0.008 * S;
  const crankArmLen = 0.088 * S;
  const crankHandleLen = 0.058 * S;

  const rFlashlight = 0.036 * S;
  const flashY = bodyCenterY + 0.018 * S;
  const flashZ = 0.004 * S;

  const solarW = bodyW * 0.54;
  const solarD = bodyD * 0.60;
  const solarH = 0.018 * S;
  const solarHingeZ = -bodyD * 0.34;

  const antX = -bodyW * 0.39;
  const antZ = -bodyD * 0.30;
  const rAntennaBase = 0.013 * S;
  const antLen = (0.20 + openAmount * 0.16) * S;

  const barHalfX = bodyW * 0.41;
  const barZ = bodyD * 0.22;
  const barHeight = 0.068 * S;
  const rBar = 0.011 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, bodyTopY, frontZ, rearZ,
    rSpeaker, speakerX, speakerY,
    dialW, dialH, dialX, dialY,
    rKnob, tuneKnobX, tuneKnobY, volKnobX, volKnobY,
    rCrankHub, hubDepth, crankY, crankZ, crankArmLen, crankHandleLen,
    rFlashlight, flashY, flashZ,
    solarW, solarD, solarH, solarHingeZ,
    antX, antZ, rAntennaBase, antLen,
    barHalfX, barZ, barHeight, rBar
  });

  const matBody = makeMat('mat_radio_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_radio_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_radio_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_radio_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSos = makeMat('mat_radio_sos', 'cloth_accent', {
    color: pal.sos,
    roughness: 0.36,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_radio_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_radio_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_radio_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3E5260';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#E8F3EE';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FM', 24, 54, 60);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('WB', 24, 118, 60);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.fillText('AM', 24, 182, 60);

    for (let i = 0; i <= 20; i++) {
      const tx = 104 + (i / 20) * (w - 134);
      const major = i % 5 === 0;
      ctx2d.strokeStyle = major ? '#FFF6E5' : '#7D95A3';
      ctx2d.lineWidth = major ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 34);
      ctx2d.lineTo(tx, major ? 66 : 54);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 152);
      ctx2d.lineTo(tx, major ? 184 : 172);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(104, 108);
    ctx2d.lineTo(w - 30, 108);
    ctx2d.stroke();

    ctx2d.fillStyle = '#CFDCE3';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('88   94   100   104  108', 102, 92, w - 132);
    ctx2d.fillText('530  700  1000  1400 1710', 102, 218, w - 132);

    const needleX = 104 + (0.28 + openAmount * 0.48) * (w - 134);
    ctx2d.strokeStyle = '#FF3B4E';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(needleX, 20);
    ctx2d.lineTo(needleX, h - 20);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.28,
    metalness: 0.05,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 0.85 : 0.06,
    dayEmissive: '#FFF6E5',
    dayEmissiveIntensity: 0.06,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matSolarDecal = makeCanvasDecal('mat_radio_solar_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14243B';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 6;
    const rows = 3;
    const pad = 10;
    const cellW = (w - pad * 2) / cols;
    const cellH = (h - pad * 2) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#1B3458' : '#172E4E';
        ctx2d.fillRect(pad + c * cellW + 3, pad + r * cellH + 3, cellW - 6, cellH - 6);
        ctx2d.strokeStyle = '#6D8EB5';
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(pad + c * cellW + 3, pad + r * cellH + 3, cellW - 6, cellH - 6);
      }
    }
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 3;
    for (let r = 0; r < rows; r++) {
      const cy = pad + (r + 0.5) * cellH;
      ctx2d.beginPath();
      ctx2d.moveTo(pad, cy);
      ctx2d.lineTo(w - pad, cy);
      ctx2d.stroke();
    }
  }, { width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.36 });

  const matRearDecal = makeCanvasDecal('mat_radio_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('DYNAMO 5V · NOAA WB', 20, 48, w - 40);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('CRANK 1 MIN = 15 MIN RX', 20, 82, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('IPX4 WEATHER RESISTANT', 20, 110, w - 40);
  }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_radio_body) matByName.mat_radio_body.color.set(p.body);
    if (matByName.mat_radio_rubber) matByName.mat_radio_rubber.color.set(p.rubber);
    if (matByName.mat_radio_metal) matByName.mat_radio_metal.color.set(p.metal);
    if (matByName.mat_radio_brass) matByName.mat_radio_brass.color.set(p.brass);
    if (matByName.mat_radio_sos) matByName.mat_radio_sos.color.set(p.sos);
    if (matByName.mat_radio_led) {
      matByName.mat_radio_led.color.set(lHex);
      setDayEmissive(matByName.mat_radio_led, lHex, 0.16);
      setNightEmissive(matByName.mat_radio_led, lHex, 1.45);
    }
    if (matByName.mat_radio_dial_decal) {
      setDayEmissive(matByName.mat_radio_dial_decal, '#FFF6E5', 0.06);
      setNightEmissive(matByName.mat_radio_dial_decal, lHex, 0.85);
    }
  });

  // 1. Primary Chassis & Corner Bumpers
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, 2, 2.35, 0.96);
  const bodyMesh = markNamedPart(makeMesh('radio_chassis', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.025 * S, L.footH * 0.55], [0.020 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.86, 0.036 * S, 0.010 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`radio_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.038 * S), 0, sz * (L.bodyD * 0.5 - 0.032 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`radio_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.008 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`radio_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.018 * S), L.bodyCenterY + L.bodyH * 0.34, sz * (L.bodyD * 0.5 + 0.009 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // 2. Front Face (+Z): Speaker Grille, Recessed Illuminated Tuning Dial, Knobs & SOS Buttons
  const spkBezelGeo = makeLatheProfile([
    [0, 0], [L.rSpeaker + 0.010 * S, 0], [L.rSpeaker + 0.012 * S, 0.010 * S],
    [L.rSpeaker + 0.002 * S, 0.015 * S], [L.rSpeaker - 0.005 * S, 0.011 * S],
    [L.rSpeaker - 0.005 * S, 0.005 * S], [0, 0.005 * S]
  ], 18);
  const spkBezel = markNamedPart(makeMesh('radio_speaker_bezel', spkBezelGeo, matRubber));
  spkBezel.rotation.x = Math.PI * 0.5;
  spkBezel.position.set(L.speakerX, L.speakerY, L.frontZ - 0.003 * S);
  animGroup.add(spkBezel);
  spkBezelGeo.dispose();

  const spkCoreGeo = makeLatheProfile([
    [0, 0], [L.rSpeaker - 0.006 * S, 0], [L.rSpeaker - 0.008 * S, 0.006 * S], [0, 0.006 * S]
  ], 16);
  const spkCore = makeMesh('radio_speaker_cone', spkCoreGeo, matMetal);
  spkCore.rotation.x = Math.PI * 0.5;
  spkCore.position.set(L.speakerX, L.speakerY, L.frontZ + 0.002 * S);
  animGroup.add(spkCore);
  spkCoreGeo.dispose();

  for (let i = -2; i <= 2; i++) {
    const barY = i * (L.rSpeaker * 0.30);
    const halfChord = Math.sqrt(Math.max(0.0001, (L.rSpeaker - 0.006 * S) ** 2 - barY * barY));
    const ribGeo = makeRoundedBox(halfChord * 1.92, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const rib = makeMesh(`radio_speaker_rib_${i + 3}`, ribGeo, matRubber);
    rib.position.set(L.speakerX, L.speakerY + barY, L.frontZ + 0.010 * S);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  const dialBezelD = 0.018 * S;
  const dialRecessD = 0.008 * S;
  const dialFrameGeo = makeRecessedPanel(L.dialW, L.dialH, dialBezelD, 0.010 * S, dialRecessD, 0.004 * S, { upAxis: '+z' });
  const dialFrame = markNamedPart(makeMesh('radio_dial_frame', dialFrameGeo, matRubber));
  dialFrame.position.set(L.dialX, L.dialY, L.frontZ + 0.005 * S);
  animGroup.add(dialFrame);
  dialFrameGeo.dispose();

  mountSurfaceDecal('radio_dial_scale', dialFrame, matDialDecal, [L.dialW - 0.022 * S, L.dialH - 0.022 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: dialRecessD,
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const dialGlassGeo = makeRoundedBox(L.dialW - 0.016 * S, L.dialH - 0.016 * S, 0.003 * S, 0.001 * S, 1, 2.0);
  const dialGlass = makeMesh('radio_dial_glass', dialGlassGeo, matGlass, false);
  dialGlass.position.set(L.dialX, L.dialY, L.frontZ + 0.0145 * S);
  animGroup.add(dialGlass);
  dialGlassGeo.dispose();

  // Rotary Tuning Knob (dial_pivot)
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.tuneKnobX, L.tuneKnobY, L.frontZ + 0.004 * S], {
    role: 'tuning_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_turn_offset', { rot: [0, 0, -openAmount * 2.2] });

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.05, 0], [L.rKnob * 1.05, 0.006 * S],
    [L.rKnob * 0.92, 0.009 * S], [L.rKnob * 0.88, 0.022 * S],
    [L.rKnob * 0.72, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const tuneKnob = makeMesh('radio_tuning_knob', knobGeo, matRubber);
  tuneKnob.rotation.x = Math.PI * 0.5;
  dialOffset.add(tuneKnob);

  const knobCapGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.64, 0], [L.rKnob * 0.58, 0.005 * S], [0, 0.005 * S]
  ], 12);
  const tuneCap = makeMesh('radio_tuning_cap', knobCapGeo, matBrass);
  tuneCap.rotation.x = Math.PI * 0.5;
  tuneCap.position.set(0, 0, 0.024 * S);
  dialOffset.add(tuneCap);

  const knobMarkerGeo = makeRoundedBox(0.004 * S, L.rKnob * 0.45, 0.004 * S, 0.001 * S, 1, 2.0);
  const knobMarker = makeMesh('radio_tuning_marker', knobMarkerGeo, matSos);
  knobMarker.position.set(0, L.rKnob * 0.30, 0.028 * S);
  dialOffset.add(knobMarker);
  knobMarkerGeo.dispose();

  // Secondary Volume Knob
  const volKnob = makeMesh('radio_volume_knob', knobGeo, matRubber);
  volKnob.rotation.x = Math.PI * 0.5;
  volKnob.scale.set(0.76, 0.85, 0.76);
  volKnob.position.set(L.volKnobX, L.volKnobY, L.frontZ + 0.004 * S);
  animGroup.add(volKnob);

  const volCap = makeMesh('radio_volume_cap', knobCapGeo, matMetal);
  volCap.rotation.x = Math.PI * 0.5;
  volCap.scale.set(0.74, 0.85, 0.74);
  volCap.position.set(L.volKnobX, L.volKnobY, L.frontZ + 0.024 * S);
  animGroup.add(volCap);
  knobGeo.dispose();
  knobCapGeo.dispose();

  // Tactile Band Switch, SOS Button & Charge Status LED
  const sosBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.2));
  const sosBtn = markNamedPart(makeMesh('radio_sos_button', sosBtnGeo, matSos));
  sosBtn.position.set(L.dialX + L.dialW * 0.28, L.bodyCenterY - L.bodyH * 0.01, L.frontZ + 0.005 * S);
  animGroup.add(sosBtn);
  sosBtnGeo.dispose();

  const bandBtnGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const bandBtn = makeMesh('radio_band_switch', bandBtnGeo, matMetal);
  bandBtn.position.set(L.dialX - L.dialW * 0.24, L.bodyCenterY - L.bodyH * 0.01, L.frontZ + 0.005 * S);
  animGroup.add(bandBtn);
  bandBtnGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const statusLed = makeMesh('radio_charge_led', statusLedGeo, matLed, false);
  statusLed.position.set(L.dialX + 0.004 * S, L.bodyCenterY - L.bodyH * 0.01, L.frontZ + 0.006 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // 3. Left (+X) Side: Dynamo Hub & Folding Hand Crank (lever_pivot)
  const hubGeo = makeLatheProfile([
    [0, 0], [L.rCrankHub * 1.15, 0], [L.rCrankHub * 1.10, L.hubDepth * 0.6],
    [L.rCrankHub * 0.85, L.hubDepth], [L.rCrankHub * 0.55, L.hubDepth + 0.008 * S],
    [0, L.hubDepth + 0.008 * S]
  ], 16);
  const crankHub = markNamedPart(makeMesh('radio_dynamo_hub', hubGeo, matRubber));
  crankHub.rotation.z = -Math.PI * 0.5;
  crankHub.position.set(L.bodyW * 0.5 - 0.004 * S, L.crankY, L.crankZ);
  animGroup.add(crankHub);
  hubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5 + L.hubDepth, L.crankY, L.crankZ], {
    role: 'hand_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_crank_offset', {
    rot: [openAmount * Math.PI * 1.25, 0, 0]
  });

  const crankShaftGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.011 * S, 0.020 * S], [0, 0.020 * S]
  ], 10);
  const crankShaft = makeMesh('crank_shaft_collar', crankShaftGeo, matBrass);
  crankShaft.rotation.z = -Math.PI * 0.5;
  crankShaft.position.set(-0.006 * S, 0, 0);
  leverOffset.add(crankShaft);
  crankShaftGeo.dispose();

  const armPts = [
    [-0.012 * S, -0.014 * S], [0.012 * S, -0.014 * S],
    [0.009 * S, L.crankArmLen + 0.012 * S], [-0.009 * S, L.crankArmLen + 0.012 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.013 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const crankArm = markNamedPart(makeMesh('crank_arm', armGeo, matMetal));
  crankArm.position.set(0.010 * S, 0, 0);
  leverOffset.add(crankArm);
  armGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.012 * S, 0.008 * S],
    [0.015 * S, L.crankHandleLen * 0.35], [0.013 * S, L.crankHandleLen * 0.65],
    [0.016 * S, L.crankHandleLen * 0.90], [0.010 * S, L.crankHandleLen],
    [0, L.crankHandleLen]
  ], 12);
  const crankGrip = markNamedPart(makeMesh('crank_handle_grip', gripGeo, matRubber));
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankGrip.position.set(0.014 * S, L.crankArmLen, 0);
  leverOffset.add(crankGrip);
  gripGeo.dispose();

  const gripCap = makeMesh('crank_grip_cap', rivetGeo, matBrass);
  gripCap.position.set(0.014 * S + L.crankHandleLen + 0.002 * S, L.crankArmLen, 0);
  leverOffset.add(gripCap);

  // 4. Right (-X) Side: Integrated LED Flashlight Shroud & USB Port Flap
  const flashShroudGeo = makeLatheProfile([
    [0, 0], [L.rFlashlight * 1.12, 0], [L.rFlashlight * 1.06, 0.018 * S],
    [L.rFlashlight * 0.98, 0.028 * S], [L.rFlashlight * 0.84, 0.028 * S],
    [L.rFlashlight * 0.78, 0.014 * S], [0, 0.014 * S]
  ], 16);
  const flashShroud = markNamedPart(makeMesh('radio_flashlight_shroud', flashShroudGeo, matRubber));
  flashShroud.rotation.z = Math.PI * 0.5;
  flashShroud.position.set(-L.bodyW * 0.5 + 0.004 * S, L.flashY, L.flashZ);
  animGroup.add(flashShroud);
  flashShroudGeo.dispose();

  const flashCoreGeo = makeLatheProfile([
    [0, 0], [L.rFlashlight * 0.54, 0], [L.rFlashlight * 0.38, 0.009 * S], [0, 0.011 * S]
  ], 12);
  const flashCore = makeMesh('radio_flashlight_led', flashCoreGeo, matLed, false);
  flashCore.rotation.z = Math.PI * 0.5;
  flashCore.position.set(-L.bodyW * 0.5 - 0.010 * S, L.flashY, L.flashZ);
  animGroup.add(flashCore);
  flashCoreGeo.dispose();

  const flashLensGeo = makeLatheProfile([
    [0, 0], [L.rFlashlight * 0.80, 0], [L.rFlashlight * 0.76, 0.004 * S], [0, 0.005 * S]
  ], 14);
  const flashLens = makeMesh('radio_flashlight_lens', flashLensGeo, matGlass, false);
  flashLens.rotation.z = Math.PI * 0.5;
  flashLens.position.set(-L.bodyW * 0.5 - 0.022 * S, L.flashY, L.flashZ);
  animGroup.add(flashLens);
  flashLensGeo.dispose();

  const usbFlapGeo = makeRoundedBox(0.010 * S, 0.036 * S, 0.056 * S, 0.003 * S, 1, 2.2);
  const usbFlap = makeMesh('radio_usb_port_flap', usbFlapGeo, matRubber);
  usbFlap.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY - L.bodyH * 0.25, L.flashZ);
  animGroup.add(usbFlap);
  usbFlapGeo.dispose();

  // Carabiner / Lanyard Loop on -X Rear Edge
  const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 14);
  const dRing = markNamedPart(makeMesh('radio_lanyard_ring', dRingGeo, matMetal));
  dRing.position.set(-L.bodyW * 0.5 - 0.008 * S, L.bodyCenterY + L.bodyH * 0.28, -L.bodyD * 0.30);
  animGroup.add(dRing);
  dRingGeo.dispose();

  // 5. Rear Face (-Z): Recessed Battery Bay & Spec Nameplate
  const rearBayW = L.bodyW * 0.66;
  const rearBayH = L.bodyH * 0.58;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.014 * S, 0.010 * S, 0.006 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('radio_battery_door', rearBayGeo, matRubber));
  rearBay.position.set(0, L.bodyCenterY - 0.006 * S, L.rearZ - 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  mountSurfaceDecal('radio_rear_nameplate', rearBay, matRearDecal, [rearBayW - 0.026 * S, rearBayH - 0.026 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.006 * S,
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });
  rivetGeo.dispose();

  // 6. Top (+Y): Tilting Solar Panel / Reading Lamp (lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bodyTopY, L.solarHingeZ], {
    role: 'solar_lamp_lid',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.018 * S], [0.009 * S, -0.018 * S], [0.009 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  for (const hx of [-L.solarW * 0.30, L.solarW * 0.30]) {
    const knuckle = makeMesh(`solar_hinge_${hx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0.002 * S, 0);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const solarFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.solarW, L.solarH, L.solarD, 0.005 * S, 1, 2.3));
  const solarFrame = markNamedPart(makeMesh('radio_solar_lid', solarFrameGeo, matRubber));
  solarFrame.position.set(0, L.solarH * 0.5, L.solarD * 0.5);
  lidOffset.add(solarFrame);
  solarFrameGeo.dispose();

  mountSurfaceDecal('radio_solar_cells', solarFrame, matSolarDecal, [L.solarW - 0.018 * S, L.solarD - 0.018 * S], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const readingLampGeo = makeRoundedBox(L.solarW * 0.72, 0.006 * S, L.solarD * 0.42, 0.002 * S, 1, 2.0);
  const readingLamp = makeMesh('radio_reading_lamp', readingLampGeo, matLed, false);
  readingLamp.position.set(0, -0.001 * S, L.solarD * 0.52);
  lidOffset.add(readingLamp);
  readingLampGeo.dispose();

  // 7. Top-Rear Corner (-X): Telescoping Whip Antenna (antenna_pivot)
  const antTurretGeo = makeLatheProfile([
    [0, 0], [L.rAntennaBase * 1.35, 0], [L.rAntennaBase * 1.25, 0.012 * S],
    [L.rAntennaBase * 0.90, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const antTurret = makeMesh('radio_antenna_base', antTurretGeo, matBrass);
  antTurret.position.set(L.antX, L.bodyTopY - 0.006 * S, L.antZ);
  animGroup.add(antTurret);
  antTurretGeo.dispose();

  const antennaPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [L.antX, L.bodyTopY + 0.010 * S, L.antZ], {
    role: 'antenna_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-15, 75], z: [-15, 85] },
    defaultOpenRatio: openAmount
  }));
  const antOffset = makeOffsetGroup(antennaPivot, 'antenna_tilt_offset', {
    rot: [-0.08, 0, -0.16 - openAmount * 0.22]
  });

  const segHeights = [L.antLen * 0.34, L.antLen * 0.28, L.antLen * 0.22, L.antLen * 0.16];
  const segRadii = [0.0062 * S, 0.0048 * S, 0.0036 * S, 0.0025 * S];
  let curY = 0;
  for (let i = 0; i < segHeights.length; i++) {
    const sh = segHeights[i];
    const sr = segRadii[i];
    const segGeo = makeLatheProfile([
      [0, 0], [sr, 0], [sr * 0.96, sh], [0, sh]
    ], 10);
    const segMesh = makeMesh(`radio_antenna_seg_${i + 1}`, segGeo, matMetal);
    segMesh.position.set(0, curY - 0.004 * S, 0);
    antOffset.add(segMesh);
    segGeo.dispose();
    curY += sh - 0.004 * S;
  }

  const antTipGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const antTip = markNamedPart(makeMesh('radio_antenna_tip', antTipGeo, matSos));
  antTip.position.set(0, curY + 0.002 * S, 0);
  antOffset.add(antTip);
  antTipGeo.dispose();

  // 8. Optional Structural Roll-Bar Carrying Handle (hasRollBar)
  if (hasRollBar) {
    const archPts = [
      [-L.barHalfX, L.bodyTopY - 0.010 * S, L.barZ],
      [-L.barHalfX, L.bodyTopY + L.barHeight * 0.85, L.barZ + 0.012 * S],
      [-L.barHalfX * 0.62, L.bodyTopY + L.barHeight, L.barZ + 0.016 * S],
      [L.barHalfX * 0.62, L.bodyTopY + L.barHeight, L.barZ + 0.016 * S],
      [L.barHalfX, L.bodyTopY + L.barHeight * 0.85, L.barZ + 0.012 * S],
      [L.barHalfX, L.bodyTopY - 0.010 * S, L.barZ]
    ];
    const archGeo = makeTaperedTube(archPts, L.rBar, 24, 10, { profile: 'round', capEnds: true });
    const rollBar = markNamedPart(makeMesh('radio_rollbar_handle', archGeo, matMetal));
    animGroup.add(rollBar);
    archGeo.dispose();

    const gripSleeveGeo = makeRoundedBox(L.barHalfX * 0.92, L.rBar * 2.55, L.rBar * 2.55, L.rBar * 0.7, 1, 2.2);
    const gripSleeve = makeMesh('radio_handle_sleeve', gripSleeveGeo, matRubber);
    gripSleeve.position.set(0, L.bodyTopY + L.barHeight, L.barZ + 0.016 * S);
    animGroup.add(gripSleeve);
    gripSleeveGeo.dispose();

    const mountCollarGeo = makeLatheProfile([
      [0, 0], [L.rBar * 1.85, 0], [L.rBar * 1.55, 0.014 * S], [0, 0.014 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const collar = makeMesh(`radio_rollbar_collar_${sx > 0 ? 'l' : 'r'}`, mountCollarGeo, matRubber);
      collar.position.set(sx * L.barHalfX, L.bodyTopY - 0.004 * S, L.barZ);
      animGroup.add(collar);
    }
    mountCollarGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, L.solarH + 0.002 * S, L.solarD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - 0.022 * S, L.bodyCenterY + L.bodyH * 0.28, -L.bodyD * 0.30], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [-L.bodyW * 0.5 - 0.028 * S, L.flashY, L.flashZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_radio_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(crankGrip, {
    name: 'col_radio_crank',
    type: 'capsule',
    parentNode: leverOffset,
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