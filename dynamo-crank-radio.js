// Asset: dynamo_crank_radio | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'dynamo_crank_radio',
  name: 'Dynamo Crank Radio',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_crank', 'emergency_light', 'customizable_colorway'],
  sceneTags: ['camping', 'survival', 'radio', 'dynamo', 'emergency', 'prop', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface above solar panel or utility deck for small camping props',
    interior_socket: 'Upper lamp bay anchor for status signifiers or reading beam VFX',
    slot_1: 'Side LED flashlight emitter muzzle for emergency beam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_orange',
      options: ['rescue_orange', 'ranger_olive', 'arctic_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    radioWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.52,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rescue Emergency Radio',
      values: { colorway: 'rescue_orange', accentColor: '', radioWidth: 0.44, hasSolarPanel: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Radio',
      values: { colorway: 'ranger_olive', accentColor: '', radioWidth: 0.36, hasSolarPanel: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Expedition Base Radio',
      values: { colorway: 'arctic_yellow', accentColor: '', radioWidth: 0.52, hasSolarPanel: true, openAmount: 0.7, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Beacon Crank Radio',
      values: { colorway: 'rescue_orange', accentColor: '#00E5FF', radioWidth: 0.46, hasSolarPanel: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rugged Tactical Radio',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', radioWidth: 0.48, hasSolarPanel: false, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'camping_storm_lantern',
    'survival_first_aid_kit',
    'portable_solar_powerbank',
    'insulated_camp_thermos'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_orange', 'ranger_olive', 'arctic_yellow'], 'rescue_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const radioWidth = clamp(options.radioWidth, 0.36, 0.52, 0.44);
  const hasSolarPanel = options.hasSolarPanel !== undefined ? Boolean(options.hasSolarPanel) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, radioWidth, hasSolarPanel, openAmount, nightMode, scale: scaleVal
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
    rescue_orange: { body: '#E65C2E', rubber: '#2B3038', panel: '#39414C', metal: '#B8C4D0', brass: '#D4A24C', sos: '#D9383A', glow: '#FF9E2C' },
    ranger_olive:  { body: '#4D6B46', rubber: '#262B30', panel: '#363E3A', metal: '#AEB9C4', brass: '#CFA052', sos: '#D94336', glow: '#FFAE38' },
    arctic_yellow: { body: '#E5B536', rubber: '#282E36', panel: '#353D48', metal: '#C2CDD8', brass: '#D89E38', sos: '#CF3636', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = radioWidth * S;
  const bodyH = 0.245 * S;
  const bodyD = 0.155 * S;
  const footH = 0.022 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const bodyHalfW = bodyW * 0.5;
  const bodyFrontZ = bodyD * 0.5;
  const bodyRearZ = -bodyD * 0.5;
  const solarW = bodyW * 0.64;
  const solarD = bodyD * 0.64;
  const solarH = 0.018 * S;
  const rSpeaker = bodyH * 0.30;
  const rKnob = 0.022 * S;
  const rFlash = 0.036 * S;
  const rHub = 0.034 * S;
  const rAnt = 0.0065 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, bodyTopY, bodyHalfW,
    bodyFrontZ, bodyRearZ, solarW, solarD, solarH,
    rSpeaker, rKnob, rFlash, rHub, rAnt,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.55, 2.35),
    hasSolarPanel
  });

  const matBody = makeMat('mat_radio_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_radio_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matPanel = makeMat('mat_radio_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.58, metalness: 0.06, microTexture: true, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_radio_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_radio_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSos = makeMat('mat_radio_sos', 'cloth_accent', {
    color: pal.sos, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_radio_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matGlow = makeMat('mat_radio_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_radio_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#526A7E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#E8F1F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FM', 24, 52, 60);
    ctx2d.fillStyle = '#FFB347';
    ctx2d.fillText('AM', 24, 118, 60);
    ctx2d.fillStyle = '#58D68D';
    ctx2d.fillText('WB', 24, 184, 60);

    for (let i = 0; i <= 16; i++) {
      const tx = 104 + i * 23;
      const major = i % 4 === 0;
      ctx2d.strokeStyle = major ? '#EEF5FB' : '#7C93A6';
      ctx2d.lineWidth = major ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 34);
      ctx2d.lineTo(tx, major ? 62 : 52);
      ctx2d.moveTo(tx, 100);
      ctx2d.lineTo(tx, major ? 128 : 118);
      ctx2d.moveTo(tx, 166);
      ctx2d.lineTo(tx, major ? 194 : 184);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#C9D7E3';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('88   96   104   108 MHz', 104, 84, 380);
    ctx2d.fillText('530  800  1200  1700 kHz', 104, 150, 380);
    ctx2d.fillText('CH1  CH3  CH5   CH7 NOAA', 104, 218, 380);

    ctx2d.strokeStyle = '#FF4D3D';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(286, 20);
    ctx2d.lineTo(286, h - 20);
    ctx2d.stroke();
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.28, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matSpeakerDecal = makeCanvasDecal('mat_radio_speaker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#0B0E12';
    for (let ring = 1; ring <= 6; ring++) {
      const r = ring * 18;
      const count = ring * 8;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5 + Math.cos(a) * r, h * 0.5 + Math.sin(a) * r, 4.8, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.strokeStyle = '#4B5563';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.64, metalness: 0.22 });

  const matRearDecal = makeCanvasDecal('mat_radio_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(10, 10, w - 20, 44);
    ctx2d.fillStyle = '#1B2026';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('DYNAMO EMERGENCY UNIT', 26, 41, w - 52);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HAND CRANK: 120 RPM = 15 MIN', 26, 92, w - 52);
    ctx2d.fillText('SOLAR + USB-C 5V / 2000mAh', 26, 128, w - 52);
    ctx2d.fillText('NOAA WEATHER · IPX4 RUGGED', 26, 164, w - 52);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('CAUTION: SEAL PORT COVER', 26, 214, w - 52);
  }, { width: 512, height: 256, transparent: false, roughness: 0.55, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_radio_body) matByName.mat_radio_body.color.set(p.body);
    if (matByName.mat_radio_rubber) matByName.mat_radio_rubber.color.set(p.rubber);
    if (matByName.mat_radio_panel) matByName.mat_radio_panel.color.set(p.panel);
    if (matByName.mat_radio_metal) matByName.mat_radio_metal.color.set(p.metal);
    if (matByName.mat_radio_brass) matByName.mat_radio_brass.color.set(p.brass);
    if (matByName.mat_radio_sos) matByName.mat_radio_sos.color.set(p.sos);
    if (matByName.mat_radio_glow) {
      matByName.mat_radio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_radio_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_radio_glow, gHex, 1.45);
    }
    if (matByName.mat_radio_dial_decal) {
      setDayEmissive(matByName.mat_radio_dial_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_radio_dial_decal, gHex, 0.85);
    }
  });

  // 1. Main Housing, Corner Shock Bumpers & Anti-Slip Feet
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, {
    segments: 3, smoothness: L.smoothness, taper: 0.96
  });
  const bodyMesh = markNamedPart(makeMesh('radio_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.008 * S, 0.044 * S, 0.008 * S, 2, 2.4);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.bodyH + 0.010 * S, 0.042 * S, 0.012 * S, 2, 2.4));
  const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, lodSeg(6, 6));
  boltGeo.rotateX(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`radio_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyHalfW - 0.044 * S), L.footH * 0.5 + 0.002 * S, sz * (L.bodyD * 0.5 - 0.032 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`radio_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyHalfW - 0.012 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      const bolt = makeMesh(`radio_bolt_${tag}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.bodyHalfW - 0.014 * S), L.bodyCenterY + L.bodyH * 0.34, sz * (L.bodyD * 0.5 + 0.009 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); bumperGeo.dispose(); boltGeo.dispose();

  // 2. Front Control Bay (+Z): Recessed Faceplate, Speaker Grille, Analog Dial, Knobs, SOS
  const frontBayW = L.bodyW * 0.80;
  const frontBayH = L.bodyH * 0.78;
  const frontBayGeo = makeRecessedPanel(frontBayW, frontBayH, 0.020 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
  const frontBayMesh = markNamedPart(makeMesh('front_control_bezel', frontBayGeo, matPanel));
  frontBayMesh.position.set(0, L.bodyCenterY, L.bodyFrontZ + 0.002 * S);
  animGroup.add(frontBayMesh);
  frontBayGeo.dispose();

  // Speaker Grille on front-left (+X)
  const spkX = L.bodyW * 0.19;
  const spkY = L.bodyCenterY;
  const spkRingGeo = makeLatheProfile([
    [0, 0],
    [L.rSpeaker * 0.86, 0],
    [L.rSpeaker * 0.86, 0.008 * S],
    [L.rSpeaker * 0.90, 0.015 * S],
    [L.rSpeaker * 1.06, 0.015 * S],
    [L.rSpeaker * 1.08, 0.002 * S],
    [0, 0]
  ], lodSeg(24, 16));
  spkRingGeo.rotateX(Math.PI * 0.5);
  const spkBezel = markNamedPart(makeMesh('speaker_bezel', spkRingGeo, matBrass));
  spkBezel.position.set(spkX, spkY, L.bodyFrontZ + 0.004 * S);
  animGroup.add(spkBezel);
  spkRingGeo.dispose();

  const spkDiscGeo = new THREE.CylinderGeometry(L.rSpeaker * 0.88, L.rSpeaker * 0.88, 0.010 * S, lodSeg(20, 14));
  spkDiscGeo.rotateX(Math.PI * 0.5);
  const spkDisc = makeMesh('speaker_cone_base', spkDiscGeo, matRubber);
  spkDisc.position.set(spkX, spkY, L.bodyFrontZ + 0.007 * S);
  animGroup.add(spkDisc);
  spkDiscGeo.dispose();

  mountSurfaceDecal('speaker_grille_decal', spkDisc, matSpeakerDecal, [L.rSpeaker * 1.62, L.rSpeaker * 1.62], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const spkCapGeo = new THREE.SphereGeometry(L.rSpeaker * 0.20, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
  spkCapGeo.rotateX(Math.PI * 0.5);
  const spkCap = makeMesh('speaker_center_cap', spkCapGeo, matMetal);
  spkCap.position.set(spkX, spkY, L.bodyFrontZ + 0.014 * S);
  animGroup.add(spkCap);
  spkCapGeo.dispose();

  // Analog Frequency Dial Window on upper front-right (-X)
  const dialW = L.bodyW * 0.36;
  const dialH = L.bodyH * 0.30;
  const dialX = -L.bodyW * 0.16;
  const dialY = L.bodyCenterY + L.bodyH * 0.17;
  const dialFrameGeo = makeRoundedBox(dialW + 0.016 * S, dialH + 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const dialFrame = markNamedPart(makeMesh('frequency_dial_frame', dialFrameGeo, matRubber));
  dialFrame.position.set(dialX, dialY, L.bodyFrontZ + 0.007 * S);
  animGroup.add(dialFrame);
  dialFrameGeo.dispose();

  mountSurfaceDecal('frequency_dial_face', dialFrame, matDialDecal, [dialW * 0.96, dialH * 0.94], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const dialGlassGeo = makeRoundedBox(dialW, dialH, 0.005 * S, 0.002 * S, 1, 2.2);
  const dialGlass = makeMesh('frequency_dial_glass', dialGlassGeo, matGlass, false);
  dialGlass.position.set(dialX, dialY, L.bodyFrontZ + 0.021 * S);
  animGroup.add(dialGlass);
  dialGlassGeo.dispose();

  // Rotary Tuning & Volume Knobs on lower front-right (-X)
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.12, 0],
    [L.rKnob * 1.06, 0.010 * S],
    [L.rKnob * 0.94, 0.014 * S],
    [L.rKnob * 0.94, 0.026 * S],
    [L.rKnob * 0.78, 0.030 * S],
    [0, 0.030 * S]
  ], lodSeg(16, 12));
  knobGeo.rotateX(Math.PI * 0.5);
  const knobCapGeo = new THREE.CylinderGeometry(L.rKnob * 0.56, L.rKnob * 0.56, 0.006 * S, lodSeg(12, 8));
  knobCapGeo.rotateX(Math.PI * 0.5);

  const knobY = L.bodyCenterY - L.bodyH * 0.18;
  for (const [kName, kx] of [['tuning_knob', -L.bodyW * 0.25], ['volume_knob', -L.bodyW * 0.09]]) {
    const knob = markNamedPart(makeMesh(kName, knobGeo, matRubber));
    knob.position.set(kx, knobY, L.bodyFrontZ + 0.004 * S);
    animGroup.add(knob);
    const cap = makeMesh(`${kName}_cap`, knobCapGeo, matMetal);
    cap.position.set(kx, knobY, L.bodyFrontZ + 0.033 * S);
    animGroup.add(cap);
  }
  knobGeo.dispose(); knobCapGeo.dispose();

  // SOS Alarm Button & 3 Status LEDs
  const sosGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const sosBtn = markNamedPart(makeMesh('sos_alarm_button', sosGeo, matSos));
  sosBtn.position.set(-L.bodyW * 0.17, L.bodyCenterY - L.bodyH * 0.01, L.bodyFrontZ + 0.012 * S);
  animGroup.add(sosBtn);
  sosGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const [idx, lx] of [[-0.022, -L.bodyW * 0.26], [0, -L.bodyW * 0.22], [0.022, -L.bodyW * 0.06]].entries()) {
    const led = makeMesh(`status_led_${idx + 1}`, ledGeo, matGlow, false);
    led.position.set(lx[1], L.bodyCenterY - L.bodyH * 0.01, L.bodyFrontZ + 0.014 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 3. Left Side (+X): Hero Dynamo Hand Crank Assembly (lever_pivot)
  const hubGeo = makeLatheProfile([
    [0, 0],
    [L.rHub * 1.18, 0],
    [L.rHub * 1.12, 0.016 * S],
    [L.rHub * 0.88, 0.026 * S],
    [L.rHub * 0.65, 0.034 * S],
    [0, 0.034 * S]
  ], lodSeg(18, 12));
  hubGeo.rotateZ(-Math.PI * 0.5);
  const crankHub = markNamedPart(makeMesh('dynamo_gearbox_hub', hubGeo, matRubber));
  crankHub.position.set(L.bodyHalfW - 0.010 * S, L.bodyCenterY, 0);
  animGroup.add(crankHub);
  hubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyHalfW + 0.022 * S, L.bodyCenterY, 0], {
    role: 'dynamo_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: openAmount,
    idleMotion: { spinRpm: 45, spinAxis: 'x' }
  }));
  const crankOffset = makeOffsetGroup(leverPivot, 'crank_spin_offset', { rot: [openAmount * Math.PI * 1.4, 0, 0] });

  const crankLen = 0.095 * S;
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016 * S, 0.018 * S],
    [0.016 * S, 0.018 * S],
    [0.012 * S, -crankLen - 0.012 * S],
    [-0.012 * S, -crankLen - 0.012 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const crankArm = markNamedPart(makeMesh('dynamo_crank_arm', armGeo, matMetal));
  crankArm.position.set(0.008 * S, 0, 0);
  crankOffset.add(crankArm);
  armGeo.dispose();

  const bossGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.018 * S, lodSeg(12, 8));
  bossGeo.rotateZ(-Math.PI * 0.5);
  const crankBoss = makeMesh('dynamo_crank_boss', bossGeo, matBrass);
  crankBoss.position.set(0.006 * S, 0, 0);
  crankOffset.add(crankBoss);
  bossGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.015 * S, 0.014 * S],
    [0.018 * S, 0.036 * S],
    [0.016 * S, 0.056 * S],
    [0.011 * S, 0.064 * S],
    [0, 0.064 * S]
  ], lodSeg(14, 10));
  handleGeo.rotateZ(-Math.PI * 0.5);
  const crankHandle = markNamedPart(makeMesh('dynamo_crank_handle', handleGeo, matSos));
  crankHandle.position.set(0.010 * S, -crankLen, 0);
  crankOffset.add(crankHandle);
  handleGeo.dispose();

  const handleCapGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const handleCap = makeMesh('dynamo_handle_cap', handleCapGeo, matBrass);
  handleCap.position.set(0.072 * S, -crankLen, 0);
  crankOffset.add(handleCap);
  handleCapGeo.dispose();

  // 4. Right Side (-X): Emergency LED Flashlight & USB Port Weather Cap
  const flashBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rFlash * 1.15, 0],
    [L.rFlash * 1.10, 0.022 * S],
    [L.rFlash * 1.00, 0.034 * S],
    [L.rFlash * 0.80, 0.034 * S],
    [L.rFlash * 0.62, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(20, 14));
  flashBezelGeo.rotateZ(Math.PI * 0.5);
  const flashBezel = markNamedPart(makeMesh('flashlight_bezel', flashBezelGeo, matRubber));
  flashBezel.position.set(-L.bodyHalfW + 0.010 * S, L.bodyCenterY + 0.020 * S, 0);
  animGroup.add(flashBezel);
  flashBezelGeo.dispose();

  const flashEmitterGeo = new THREE.CylinderGeometry(L.rFlash * 0.52, L.rFlash * 0.52, 0.008 * S, lodSeg(14, 10));
  flashEmitterGeo.rotateZ(Math.PI * 0.5);
  const flashEmitter = markNamedPart(makeMesh('flashlight_led_core', flashEmitterGeo, matGlow, false));
  flashEmitter.position.set(-L.bodyHalfW - 0.010 * S, L.bodyCenterY + 0.020 * S, 0);
  animGroup.add(flashEmitter);
  flashEmitterGeo.dispose();

  const flashLensGeo = new THREE.CylinderGeometry(L.rFlash * 0.84, L.rFlash * 0.84, 0.006 * S, lodSeg(18, 12));
  flashLensGeo.rotateZ(Math.PI * 0.5);
  const flashLens = makeMesh('flashlight_lens', flashLensGeo, matGlass, false);
  flashLens.position.set(-L.bodyHalfW - 0.024 * S, L.bodyCenterY + 0.020 * S, 0);
  animGroup.add(flashLens);
  flashLensGeo.dispose();

  const portCapGeo = makeRoundedBox(0.016 * S, 0.044 * S, 0.056 * S, 0.004 * S, 1, 2.4);
  const portCap = makeMesh('usb_weather_cap', portCapGeo, matRubber);
  portCap.position.set(-L.bodyHalfW - 0.003 * S, L.bodyCenterY - 0.055 * S, 0);
  animGroup.add(portCap);
  portCapGeo.dispose();

  // 5. Top Deck (+Y): Outer Grab Rails, Telescopic Antenna & Solar Panel / Utility Deck
  const railX = L.bodyHalfW - 0.036 * S;
  const railH = 0.036 * S;
  const railGeo = makeTaperedTube([
    [0, -0.008 * S, -L.bodyD * 0.30],
    [0, railH, -L.bodyD * 0.24],
    [0, railH, L.bodyD * 0.24],
    [0, -0.008 * S, L.bodyD * 0.30]
  ], 0.009 * S, 14, lodSeg(10, 8));
  for (const [rTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`top_grab_rail_${rTag}`, railGeo, matRubber);
    rail.position.set(sx * railX, L.bodyTopY, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  let topSocketParent = animGroup;
  let topSocketY = L.bodyTopY + 0.018 * S;

  if (L.hasSolarPanel) {
    const matSolarDecal = makeCanvasDecal('mat_radio_solar_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D2240';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6FA8DC';
      ctx2d.lineWidth = 3;
      const cols = 6;
      const rows = 3;
      for (let c = 1; c < cols; c++) {
        const x = (c / cols) * w;
        ctx2d.beginPath(); ctx2d.moveTo(x, 8); ctx2d.lineTo(x, h - 8); ctx2d.stroke();
      }
      for (let r = 1; r < rows; r++) {
        const y = (r / rows) * h;
        ctx2d.beginPath(); ctx2d.moveTo(8, y); ctx2d.lineTo(w - 8, y); ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#B8D4EE';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
    }, { width: 512, height: 256, transparent: false, roughness: 0.20, metalness: 0.35 });

    const wellGeo = makeRecessedPanel(L.solarW, 0.016 * S, L.solarD, 0.012 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' });
    const wellMesh = markNamedPart(makeMesh('solar_bay_well', wellGeo, matPanel));
    wellMesh.position.set(0, L.bodyTopY + 0.002 * S, 0);
    animGroup.add(wellMesh);
    wellGeo.dispose();

    const lampBarGeo = makeRoundedBox(L.solarW * 0.72, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.2);
    const lampBar = makeMesh('reading_lamp_bar', lampBarGeo, matGlow, false);
    lampBar.position.set(0, L.bodyTopY + 0.006 * S, 0);
    animGroup.add(lampBar);
    lampBarGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bodyTopY + 0.012 * S, -L.solarD * 0.5], {
      role: 'solar_panel_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-70, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

    const solarFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.solarW, L.solarH, L.solarD, 0.005 * S, 2, 2.4));
    const solarFrame = markNamedPart(makeMesh('solar_panel_lid', solarFrameGeo, matRubber));
    solarFrame.position.set(0, L.solarH * 0.5, L.solarD * 0.5);
    lidOffset.add(solarFrame);
    solarFrameGeo.dispose();

    mountSurfaceDecal('solar_cells_decal', solarFrame, matSolarDecal, [L.solarW * 0.88, L.solarD * 0.84], {
      face: '+y', surfaceOffset: 0.003 * S, parent: lidOffset
    });

    const solarGlassGeo = makeRoundedBox(L.solarW * 0.90, 0.004 * S, L.solarD * 0.86, 0.002 * S, 1, 2.2);
    const solarGlass = makeMesh('solar_panel_glass', solarGlassGeo, matGlass, false);
    solarGlass.position.set(0, L.solarH + 0.005 * S, L.solarD * 0.5);
    lidOffset.add(solarGlass);
    solarGlassGeo.dispose();

    topSocketParent = lidOffset;
    topSocketY = L.solarH + 0.008 * S;
  } else {
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.solarW * 0.92, 0.016 * S, L.solarD * 0.88, 0.005 * S, 2, 2.4));
    const deckMesh = markNamedPart(makeMesh('top_utility_deck', deckGeo, matPanel));
    deckMesh.position.set(0, L.bodyTopY + 0.004 * S, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_radio_compass_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#19222C';
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C'; ctx2d.lineWidth = 8;
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
      ctx2d.fillStyle = '#EEF5FB'; ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('N', w * 0.5 - 12, 54, 40);
      ctx2d.fillStyle = '#E65C2E';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 68); ctx2d.lineTo(w * 0.5 + 18, h * 0.5); ctx2d.lineTo(w * 0.5 - 18, h * 0.5);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h - 56); ctx2d.lineTo(w * 0.5 + 18, h * 0.5); ctx2d.lineTo(w * 0.5 - 18, h * 0.5);
      ctx2d.closePath(); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.20 });

    const compassRimGeo = new THREE.CylinderGeometry(0.036 * S, 0.038 * S, 0.012 * S, lodSeg(18, 12));
    const compassRim = markNamedPart(makeMesh('top_compass_housing', compassRimGeo, matBrass));
    compassRim.position.set(0, L.bodyTopY + 0.014 * S, 0);
    animGroup.add(compassRim);
    compassRimGeo.dispose();

    mountSurfaceDecal('top_compass_dial', compassRim, matCompassDecal, [0.064 * S, 0.064 * S], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });
  }

  // Telescopic Whip Antenna on rear-left shoulder (outside solar panel sweep)
  const antPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [L.bodyHalfW - 0.044 * S, L.bodyTopY - 0.004 * S, L.bodyRearZ + 0.024 * S], {
    role: 'antenna_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-75, 15] },
    defaultOpenRatio: openAmount
  }));
  const antOffset = makeOffsetGroup(antPivot, 'antenna_tilt_offset', { rot: [0, 0, -0.14 - openAmount * 0.35] });

  const antLen = (0.19 + openAmount * 0.14) * S;
  const antGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rAnt * 1.45, -0.008 * S],
    [L.rAnt * 1.45, 0.026 * S],
    [L.rAnt * 1.05, 0.028 * S],
    [L.rAnt * 0.92, antLen * 0.45],
    [L.rAnt * 0.68, antLen * 0.46],
    [L.rAnt * 0.56, antLen * 0.85],
    [L.rAnt * 0.42, antLen],
    [0, antLen]
  ], lodSeg(10, 8));
  const antMast = markNamedPart(makeMesh('telescopic_antenna', antGeo, matMetal));
  antOffset.add(antMast);
  antGeo.dispose();

  const antTipGeo = new THREE.SphereGeometry(L.rAnt * 1.35, 10, 8);
  const antTip = makeMesh('antenna_ball_tip', antTipGeo, matBrass);
  antTip.position.set(0, antLen + L.rAnt * 0.6, 0);
  antOffset.add(antTip);
  antTipGeo.dispose();

  // 6. Back Face (-Z): Battery Hatch, Spec Plate Decal & Lanyard D-Ring
  const hatchW = L.bodyW * 0.58;
  const hatchH = L.bodyH * 0.66;
  const hatchGeo = makeRoundedBox(hatchW, hatchH, 0.014 * S, 0.005 * S, 1, 2.4);
  const hatchMesh = markNamedPart(makeMesh('rear_battery_hatch', hatchGeo, matPanel));
  hatchMesh.position.set(0, L.bodyCenterY, L.bodyRearZ - 0.004 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', hatchMesh, matRearDecal, [hatchW * 0.88, hatchH * 0.78], {
    face: '-z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const rearLatch = makeMesh('rear_hatch_latch', latchGeo, matBrass);
  rearLatch.position.set(0, L.bodyCenterY + hatchH * 0.46, L.bodyRearZ - 0.010 * S);
  animGroup.add(rearLatch);
  latchGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14);
  const lanyardRing = makeMesh('rear_lanyard_ring', ringGeo, matMetal);
  lanyardRing.position.set(-L.bodyHalfW + 0.042 * S, L.bodyCenterY - L.bodyH * 0.24, L.bodyRearZ - 0.012 * S);
  animGroup.add(lanyardRing);
  ringGeo.dispose();

  // 7. Sockets & Analytical Collider
  addSocket('top_stack', topSocketParent, [0, topSocketY, L.hasSolarPanel ? L.solarD * 0.5 : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.bodyTopY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.bodyHalfW - 0.030 * S, L.bodyCenterY + 0.020 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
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