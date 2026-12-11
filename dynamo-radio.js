// Asset: dynamo_radio | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hand-crank emergency dynamo radio with flip-up solar compartment, telescoping antenna & backlit AM/FM dial

export const meta = {
  id: 'dynamo_radio',
  name: 'Hand-Crank Dynamo Radio',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rotary_crank', 'customizable_colorway'],
  sceneTags: ['radio', 'dynamo', 'crank', 'retro_tech', 'emergency', 'survival', 'solar', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface of the closed solar/hatch lid for stacking small field gear',
    interior_socket: 'Inside the top recessed charging bay for cables, batteries, or small pickups',
    slot_1: 'Left side metal D-ring loop for attaching a lanyard, carabiner, or charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_red',
      options: ['rescue_red', 'field_olive', 'arctic_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasSolarPanel: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rescue Red Dynamo',
      values: { colorway: 'rescue_red', accentColor: '', bodyWidth: 0.44, hasSolarPanel: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Scout',
      values: { colorway: 'field_olive', accentColor: '', bodyWidth: 0.34, hasSolarPanel: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Arctic Base Station',
      values: { colorway: 'arctic_amber', accentColor: '', bodyWidth: 0.56, hasSolarPanel: true, openAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Emergency Beacon',
      values: { colorway: 'rescue_red', accentColor: '#00E5FF', bodyWidth: 0.46, hasSolarPanel: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Crank Transceiver',
      values: { colorway: 'field_olive', accentColor: '#FF9E2C', bodyWidth: 0.52, hasSolarPanel: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'portable_cassette_player',
    'emergency_flare_lantern',
    'analog_field_compass',
    'rugged_walkie_talkie'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_red', 'field_olive', 'arctic_amber'], 'rescue_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.34, 0.56, 0.44);
  const hasSolarPanel = options.hasSolarPanel !== undefined ? Boolean(options.hasSolarPanel) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasSolarPanel, openAmount, nightMode, scale: scaleVal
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
    rescue_red:   { body: '#C93B4B', rubber: '#2E333B', metal: '#B8C4D0', brass: '#D4A24C', glow: '#FF9E2C', dialBg: '#232B33' },
    field_olive:  { body: '#3B8C5A', rubber: '#272C33', metal: '#A8B4BE', brass: '#C89B4B', glow: '#3FB950', dialBg: '#1F2824' },
    arctic_amber: { body: '#D98E2B', rubber: '#2B313A', metal: '#C6D1DC', brass: '#3A414A', glow: '#00E5FF', dialBg: '#1D2733' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.25 * S;
  const bodyD = 0.175 * S;
  const footH = 0.018 * S;
  const bodyCenterY = footH + bodyH * 0.5 - 0.004 * S;
  const topY = bodyCenterY + bodyH * 0.5;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;
  const rSpeaker = Math.min(bodyW * 0.19, bodyH * 0.34);
  const rDial = 0.026 * S;
  const rTorch = 0.036 * S;
  const rCrankHub = 0.030 * S;
  const rAntenna = 0.0065 * S;
  const compW = bodyW * 0.68;
  const compD = bodyD * 0.72;
  const compH = 0.026 * S;
  const lidThick = 0.018 * S;
  const lidHingeY = topY + compH - 0.006 * S;
  const lidHingeZ = -compD * 0.5;
  const crankX = bodyW * 0.16;
  const crankY = bodyCenterY;
  const crankArmLen = bodyH * 0.34;
  const dialBayW = bodyW * 0.44;
  const dialBayH = bodyH * 0.36;
  const dialBayD = 0.024 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, topY, frontZ, rearZ,
    rSpeaker, rDial, rTorch, rCrankHub, rAntenna,
    compW, compD, compH, lidThick, lidHingeY, lidHingeZ,
    crankX, crankY, crankArmLen, dialBayW, dialBayH, dialBayD
  });

  const matBody = makeMat('mat_radio_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_radio_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_radio_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_radio_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSolar = makeMat('mat_radio_solar', 'secondary_trim', {
    color: '#1A2D4A', roughness: 0.16, metalness: 0.36, hdrMetalness: 0.65
  });
  const matGlass = makeMat('mat_radio_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_radio_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_radio_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.dialBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#525964';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('FM', 24, 58, 60);
    ctx2d.fillText('AM', 24, 134, 60);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('WB', 24, 206, 60);

    const fmTicks = ['88', '92', '96', '100', '104', '108'];
    const amTicks = ['530', '700', '900', '1200', '1500', '1700'];
    ctx2d.strokeStyle = '#D4DCE6';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(96, 72);
    ctx2d.lineTo(w - 28, 72);
    ctx2d.moveTo(96, 148);
    ctx2d.lineTo(w - 28, 148);
    ctx2d.stroke();

    ctx2d.font = 'bold 22px monospace';
    for (let i = 0; i < fmTicks.length; i++) {
      const tx = 104 + (i / (fmTicks.length - 1)) * (w - 156);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillText(fmTicks[i], tx - 14, 54, 48);
      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.fillText(amTicks[i], tx - 18, 132, 54);
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 62);
      ctx2d.lineTo(tx, 84);
      ctx2d.moveTo(tx, 138);
      ctx2d.lineTo(tx, 160);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.fillRect(w * 0.56, 22, 7, h - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('DYNAMO BAND · CH 1-7', 104, 206, w - 140);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.05, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matSpeakerDecal = makeCanvasDecal('mat_radio_speaker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#0F1217';
    const cx = w * 0.5;
    const cy = h * 0.5;
    const step = 22;
    for (let y = 26; y < h - 22; y += step) {
      for (let x = 26; x < w - 22; x += step) {
        const dx = x - cx;
        const dy = y - cy;
        if (Math.hypot(dx, dy) < w * 0.42) {
          ctx2d.beginPath();
          ctx2d.arc(x, y, 6.2, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
    }
    ctx2d.strokeStyle = '#525964';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256, height: 256, roughness: 0.72, metalness: 0.22, clipCircle: true
  });

  const matSpecDecal = makeCanvasDecal('mat_radio_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('DYNAMO-500', 22, 46, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('5V HAND CRANK · IPX5', 22, 82, w - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('AM / FM / NOAA WB', 22, 112, w - 44);
  }, {
    width: 256, height: 128, roughness: 0.42, metalness: 0.30
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_radio_body) matByName.mat_radio_body.color.set(p.body);
    if (matByName.mat_radio_rubber) matByName.mat_radio_rubber.color.set(p.rubber);
    if (matByName.mat_radio_metal) matByName.mat_radio_metal.color.set(p.metal);
    if (matByName.mat_radio_brass) matByName.mat_radio_brass.color.set(p.brass);
    if (matByName.mat_radio_glow) {
      matByName.mat_radio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_radio_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_radio_glow, gHex, 1.45);
    }
    if (matByName.mat_radio_dial_decal) {
      setDayEmissive(matByName.mat_radio_dial_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_radio_dial_decal, gHex, 0.85);
    }
  });

  // Primary Chassis + Corner Rubber Bumpers + Feet
  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, {
    segments: 2, smoothness: 2.35, taper: 0.96
  });
  const chassisMesh = markNamedPart(makeMesh('radio_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH, 0.052 * S, 0.006 * S, 1, 2.4);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH + 0.012 * S, L.bodyD + 0.014 * S, 0.014 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    const bumper = markNamedPart(makeMesh(`radio_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber));
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.010 * S), L.bodyCenterY, 0);
    animGroup.add(bumper);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`radio_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.038 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // Front Speaker Bezel & Circular Grille Decal (+X viewer-left)
  const speakerX = L.bodyW * 0.24;
  const speakerY = L.bodyCenterY - 0.006 * S;
  const speakerGeo = makeLatheProfile([
    [0, 0],
    [L.rSpeaker * 1.04, 0],
    [L.rSpeaker * 1.04, 0.010 * S],
    [L.rSpeaker * 0.96, 0.018 * S],
    [L.rSpeaker * 0.86, 0.018 * S],
    [0, 0.018 * S]
  ], 24);
  const speakerMesh = markNamedPart(makeMesh('radio_speaker_bezel', speakerGeo, matRubber));
  speakerMesh.rotation.x = Math.PI * 0.5;
  speakerMesh.position.set(speakerX, speakerY, L.frontZ - 0.005 * S);
  animGroup.add(speakerMesh);
  speakerGeo.dispose();

  mountSurfaceDecal('radio_speaker_grille', speakerMesh, matSpeakerDecal, [L.rSpeaker * 1.54, L.rSpeaker * 1.54], {
    face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const speakerRingGeo = new THREE.TorusGeometry(L.rSpeaker * 0.91, 0.0055 * S, 8, 24);
  const speakerRing = makeMesh('radio_speaker_trim_ring', speakerRingGeo, matMetal);
  speakerRing.position.set(speakerX, speakerY, L.frontZ + 0.014 * S);
  animGroup.add(speakerRing);
  speakerRingGeo.dispose();

  // Front Recessed AM/FM/WB Frequency Dial Bay + Glass Window (-X viewer-right)
  const dialBayX = -L.bodyW * 0.17;
  const dialBayY = L.bodyCenterY + L.bodyH * 0.18;
  const dialBayGeo = makeRecessedPanel(L.dialBayW, L.dialBayH, L.dialBayD, 0.012 * S, 0.013 * S, 0.004 * S, { face: '+z' });
  const dialBayMesh = markNamedPart(makeMesh('radio_dial_bay', dialBayGeo, matRubber));
  dialBayMesh.position.set(dialBayX, dialBayY, L.frontZ + L.dialBayD * 0.5 - 0.008 * S);
  animGroup.add(dialBayMesh);
  dialBayGeo.dispose();

  mountSurfaceDecal('radio_dial_scale', dialBayMesh, matDialDecal, [L.dialBayW - 0.028 * S, L.dialBayH - 0.028 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.013 * S, surfaceOffset: 0.002 * S, parent: animGroup
  });

  const dialGlassGeo = makeRoundedBox(L.dialBayW - 0.022 * S, L.dialBayH - 0.022 * S, 0.004 * S, 0.002 * S, 1, 2.2);
  const dialGlass = makeMesh('radio_dial_glass', dialGlassGeo, matGlass, false);
  dialGlass.position.set(dialBayX, dialBayY, L.frontZ + L.dialBayD - 0.010 * S);
  animGroup.add(dialGlass);
  dialGlassGeo.dispose();

  // Rotary Tuning Knob (dial_pivot), Volume Knob, Band Switch & Status LEDs
  const ctrlY = L.bodyCenterY - L.bodyH * 0.22;
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.08, 0],
    [L.rDial * 1.08, 0.008 * S],
    [L.rDial * 0.96, 0.012 * S],
    [L.rDial * 0.90, 0.028 * S],
    [L.rDial * 0.78, 0.032 * S],
    [0, 0.032 * S]
  ], 18);

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [dialBayX - L.dialBayW * 0.30, ctrlY, L.frontZ - 0.004 * S], {
    role: 'tuning_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-150, 150] }
  }));
  const dialMesh = makeMesh('radio_tuning_knob', knobGeo, matMetal);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialMesh);

  const dialPipGeo = makeRoundedBox(0.005 * S, 0.012 * S, 0.005 * S, 0.002 * S, 1, 2.2);
  const dialPip = makeMesh('radio_tuning_pip', dialPipGeo, matGlow, false);
  dialPip.position.set(0, L.rDial * 0.48, 0.033 * S);
  dialPivot.add(dialPip);
  dialPipGeo.dispose();

  const volKnob = makeMesh('radio_volume_knob', knobGeo, matBrass);
  volKnob.rotation.x = Math.PI * 0.5;
  volKnob.scale.set(0.76, 0.85, 0.76);
  volKnob.position.set(dialBayX + L.dialBayW * 0.04, ctrlY, L.frontZ - 0.004 * S);
  animGroup.add(volKnob);
  knobGeo.dispose();

  const switchTrackGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const switchTrack = makeMesh('radio_band_switch_track', switchTrackGeo, matRubber);
  switchTrack.position.set(dialBayX + L.dialBayW * 0.34, ctrlY, L.frontZ + 0.002 * S);
  animGroup.add(switchTrack);
  switchTrackGeo.dispose();

  const switchTabGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  const switchTab = makeMesh('radio_band_switch_tab', switchTabGeo, matMetal);
  switchTab.position.set(dialBayX + L.dialBayW * 0.31, ctrlY, L.frontZ + 0.008 * S);
  animGroup.add(switchTab);
  switchTabGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const [li, lx] of [[1, -0.026], [2, 0], [3, 0.026]]) {
    const led = makeMesh(`radio_status_led_${li}`, ledGeo, matGlow, false);
    led.position.set(dialBayX + lx * S, ctrlY + 0.034 * S, L.frontZ + 0.002 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // Left Side (+X): Emergency LED Flashlight Pod + Metal D-Ring Lanyard Loop
  const torchBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rTorch * 1.05, 0],
    [L.rTorch * 1.05, 0.016 * S],
    [L.rTorch * 1.14, 0.024 * S],
    [L.rTorch * 1.14, 0.036 * S],
    [L.rTorch * 0.88, 0.036 * S],
    [L.rTorch * 0.78, 0.022 * S],
    [0, 0.022 * S]
  ], 20);
  const torchBezel = markNamedPart(makeMesh('radio_flashlight_bezel', torchBezelGeo, matRubber));
  torchBezel.rotation.z = -Math.PI * 0.5;
  torchBezel.position.set(L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY + 0.018 * S, 0);
  animGroup.add(torchBezel);
  torchBezelGeo.dispose();

  const torchEmitterGeo = new THREE.SphereGeometry(L.rTorch * 0.56, 12, 8);
  const torchEmitter = makeMesh('radio_flashlight_emitter', torchEmitterGeo, matGlow, false);
  torchEmitter.scale.set(0.35, 1, 1);
  torchEmitter.position.set(L.bodyW * 0.5 + 0.018 * S, L.bodyCenterY + 0.018 * S, 0);
  animGroup.add(torchEmitter);
  torchEmitterGeo.dispose();

  const torchLensGeo = new THREE.CylinderGeometry(L.rTorch * 0.84, L.rTorch * 0.84, 0.005 * S, 18);
  const torchLens = makeMesh('radio_flashlight_lens', torchLensGeo, matGlass, false);
  torchLens.rotation.z = Math.PI * 0.5;
  torchLens.position.set(L.bodyW * 0.5 + 0.030 * S, L.bodyCenterY + 0.018 * S, 0);
  animGroup.add(torchLens);
  torchLensGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14);
  const lugGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.024 * S, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`radio_strap_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
    lug.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY - 0.056 * S, 0);
    animGroup.add(lug);

    const dRing = makeMesh(`radio_d_ring_${sx > 0 ? 'l' : 'r'}`, dRingGeo, matMetal);
    dRing.rotation.x = Math.PI * 0.5;
    dRing.position.set(sx * (L.bodyW * 0.5 + 0.022 * S), L.bodyCenterY - 0.056 * S, 0);
    animGroup.add(dRing);
  }
  dRingGeo.dispose();
  lugGeo.dispose();

  // Right Side (-X): Waterproof Rubber USB/DC Port Flap
  const portFlapGeo = makeRoundedBox(0.014 * S, 0.072 * S, 0.044 * S, 0.005 * S, 1, 2.4);
  const portFlap = markNamedPart(makeMesh('radio_port_cover', portFlapGeo, matRubber));
  portFlap.position.set(-L.bodyW * 0.5 - 0.005 * S, L.bodyCenterY + 0.022 * S, 0);
  animGroup.add(portFlap);
  portFlapGeo.dispose();

  // Rear Face (-Z): Hand-Crank Dynamo Lever (lever_pivot) + Spec Plate Decal
  const crankCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rCrankHub * 1.18, 0],
    [L.rCrankHub * 1.18, 0.012 * S],
    [L.rCrankHub * 0.85, 0.020 * S],
    [0, 0.020 * S]
  ], 18);
  const crankCollar = makeMesh('radio_crank_collar', crankCollarGeo, matRubber);
  crankCollar.rotation.x = -Math.PI * 0.5;
  crankCollar.position.set(L.crankX, L.crankY, L.rearZ + 0.006 * S);
  animGroup.add(crankCollar);
  crankCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.crankX, L.crankY, L.rearZ - 0.014 * S], {
    role: 'dynamo_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_crank_offset', { rot: [0, 0, openAmount * Math.PI * 1.35] });

  const crankShaftGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.030 * S, 12);
  const crankShaft = makeMesh('radio_crank_shaft', crankShaftGeo, matMetal);
  crankShaft.rotation.x = Math.PI * 0.5;
  crankShaft.position.set(0, 0, 0.004 * S);
  leverOffset.add(crankShaft);
  crankShaftGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.015 * S, -0.016 * S],
    [0.015 * S, -0.016 * S],
    [0.012 * S, L.crankArmLen + 0.014 * S],
    [-0.012 * S, L.crankArmLen + 0.014 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const crankArm = markNamedPart(makeMesh('radio_crank_arm', crankArmGeo, matMetal));
  crankArm.position.set(0, 0, -0.012 * S);
  leverOffset.add(crankArm);
  crankArmGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0],
    [0.014 * S, 0.012 * S],
    [0.016 * S, 0.036 * S],
    [0.013 * S, 0.056 * S],
    [0, 0.060 * S]
  ], 16);
  const crankHandle = markNamedPart(makeMesh('radio_crank_handle', handleGeo, matRubber));
  crankHandle.rotation.x = -Math.PI * 0.5;
  crankHandle.position.set(0, L.crankArmLen, -0.012 * S);
  leverOffset.add(crankHandle);
  handleGeo.dispose();

  const capGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const crankCap = makeMesh('radio_crank_hub_cap', capGeo, matBrass);
  crankCap.position.set(0, 0, -0.018 * S);
  leverOffset.add(crankCap);
  capGeo.dispose();

  mountSurfaceDecal('radio_rear_spec_plate', chassisMesh, matSpecDecal, [0.135 * S, 0.068 * S], {
    face: '-z', offsetUV: [-L.bodyW * 0.22, -0.010 * S], surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Top Face (+Y): Recessed Charging Bay + Hinged Solar/Hatch Lid (lid_pivot) + Telescopic Antenna
  const compBayGeo = makeRecessedPanel(L.compW, L.compH, L.compD, 0.018 * S, L.compH * 0.68, 0.005 * S, { upAxis: '+y' });
  const compBay = markNamedPart(makeMesh('radio_top_compartment', compBayGeo, matRubber));
  compBay.position.set(0, L.topY + L.compH * 0.5 - 0.006 * S, 0);
  animGroup.add(compBay);
  compBayGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-L.compW * 0.24, 0, -0.018 * S],
    [0, 0, -0.026 * S],
    [L.compW * 0.24, 0, 0],
    [0, 0, 0.026 * S],
    [-L.compW * 0.24, 0, 0.018 * S]
  ], 0.0055 * S, 18, 8, { closed: true });
  const cableMesh = makeMesh('radio_usb_cable_coil', cableGeo, matBrass);
  cableMesh.position.set(0, L.topY + 0.006 * S, 0);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'solar_lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.compW + 0.008 * S, L.lidThick, L.compD + 0.008 * S, 0.006 * S, 1, 2.4));
  const lidShell = markNamedPart(makeMesh('radio_top_lid', lidShellGeo, matRubber));
  lidShell.position.set(0, L.lidThick * 0.5, L.compD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.036 * S, 10);
  for (const hx of [-L.compW * 0.30, L.compW * 0.30]) {
    const knuckle = makeMesh(`radio_lid_hinge_${hx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  if (hasSolarPanel) {
    const solarFrameGeo = makeRoundedBox(L.compW - 0.018 * S, 0.008 * S, L.compD - 0.018 * S, 0.003 * S, 1, 2.2);
    const solarFrame = markNamedPart(makeMesh('radio_solar_array', solarFrameGeo, matSolar));
    solarFrame.position.set(0, L.lidThick + 0.002 * S, L.compD * 0.5);
    lidOffset.add(solarFrame);
    solarFrameGeo.dispose();

    const gridBarGeo = makeRoundedBox(0.004 * S, 0.004 * S, L.compD - 0.024 * S, 0.001 * S, 1, 2.0);
    for (let ci = -2; ci <= 2; ci++) {
      const bar = makeMesh(`radio_solar_grid_${ci + 3}`, gridBarGeo, matMetal);
      bar.position.set(ci * ((L.compW - 0.036 * S) / 5.5), L.lidThick + 0.006 * S, L.compD * 0.5);
      lidOffset.add(bar);
    }
    gridBarGeo.dispose();
  } else {
    const ribGeo = makeRoundedBox(L.compW - 0.032 * S, 0.007 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    for (const [ri, rz] of [[1, 0.28], [2, 0.50], [3, 0.72]]) {
      const rib = makeMesh(`radio_lid_rib_${ri}`, ribGeo, matMetal);
      rib.position.set(0, L.lidThick + 0.002 * S, L.compD * rz);
      lidOffset.add(rib);
    }
    ribGeo.dispose();
  }

  // Telescoping Whip Antenna (antenna_pivot) positioned strictly outside lid width
  const antX = L.bodyW * 0.42;
  const antZ = -L.bodyD * 0.30;
  const antBaseGeo = new THREE.CylinderGeometry(0.011 * S, 0.014 * S, 0.018 * S, 12);
  const antBase = makeMesh('radio_antenna_base', antBaseGeo, matBrass);
  antBase.position.set(antX, L.topY + 0.005 * S, antZ);
  animGroup.add(antBase);
  antBaseGeo.dispose();

  const antennaPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [antX, L.topY + 0.012 * S, antZ], {
    role: 'telescopic_antenna',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-40, 40], z: [-15, 75] }
  }));
  const antOffset = makeOffsetGroup(antennaPivot, 'antenna_tilt_offset', { rot: [-0.08, 0, -0.18] });

  const segHeights = [0.11 * S, 0.10 * S, 0.09 * S];
  let curY = 0;
  for (let si = 0; si < segHeights.length; si++) {
    const rSeg = L.rAntenna * (1 - si * 0.24);
    const hSeg = segHeights[si];
    const segGeo = new THREE.CylinderGeometry(rSeg * 0.88, rSeg, hSeg, 10);
    const segMesh = makeMesh(`radio_antenna_seg_${si + 1}`, segGeo, matMetal);
    segMesh.position.set(0, curY + hSeg * 0.5 - 0.004 * S, 0);
    antOffset.add(segMesh);
    segGeo.dispose();
    curY += hSeg - 0.004 * S;
  }
  const antTipGeo = new THREE.SphereGeometry(L.rAntenna * 1.15, 10, 8);
  const antTip = makeMesh('radio_antenna_tip', antTipGeo, matBrass);
  antTip.position.set(0, curY + 0.002 * S, 0);
  antOffset.add(antTip);
  antTipGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('top_stack', lidOffset, [0, L.lidThick + (hasSolarPanel ? 0.008 * S : 0.006 * S), L.compD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.topY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.036 * S, L.bodyCenterY - 0.056 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_radio_body',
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