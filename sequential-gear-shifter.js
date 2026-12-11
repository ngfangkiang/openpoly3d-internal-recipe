// Asset: sequential_gear_shifter | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'sequential_gear_shifter',
  name: 'Sequential Gear Shifter',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'tactile_control', 'customizable_colorway'],
  sceneTags: ['racing', 'shifter', 'sequential', 'lever', 'motorsport', 'cockpit', 'trigger', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip_top: 'Top center of the sequential shift knob for hand IK or custom knob toppers',
    cable_port: 'Rear aviation telemetry connector port for cockpit wiring harness',
    top_stack: 'Front upper deck behind the shift gate for small status markers or tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'motorsport_carbon',
      options: ['motorsport_carbon', 'rally_anodized', 'titanium_billet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    leverHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.44,
      step: 0.02
    },
    hasTelemetryDisplay: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shiftState: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.25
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
      label: 'GT3 Carbon Shifter',
      values: { colorway: 'motorsport_carbon', accentColor: '', leverHeight: 0.34, hasTelemetryDisplay: true, shiftState: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Short-Throw Billet',
      values: { colorway: 'titanium_billet', accentColor: '', leverHeight: 0.24, hasTelemetryDisplay: false, shiftState: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall WRC Rally Lever',
      values: { colorway: 'rally_anodized', accentColor: '', leverHeight: 0.44, hasTelemetryDisplay: true, shiftState: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Endurance Downshift',
      values: { colorway: 'motorsport_carbon', accentColor: '#00E5FF', leverHeight: 0.36, hasTelemetryDisplay: true, shiftState: -0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mechanical Strip Shifter',
      values: { colorway: 'rally_anodized', accentColor: '#FF9E2C', leverHeight: 0.30, hasTelemetryDisplay: false, shiftState: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hydraulic_handbrake_lever',
    'sim_racing_pedal_set',
    'motorsport_button_box',
    'gt_steering_wheel_hub'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['motorsport_carbon', 'rally_anodized', 'titanium_billet'], 'motorsport_carbon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const leverHeight = clamp(options.leverHeight, 0.24, 0.44, 0.34);
  const hasTelemetryDisplay = options.hasTelemetryDisplay !== undefined ? Boolean(options.hasTelemetryDisplay) : true;
  const shiftState = clamp(options.shiftState, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, leverHeight, hasTelemetryDisplay, shiftState, nightMode, scale: scaleVal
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
    motorsport_carbon: { body: '#2E333B', billet: '#AEB9C6', anodized: '#C93B4B', brass: '#D4A24C', rubber: '#23272E', led: '#FF3B6B' },
    rally_anodized:    { body: '#363D47', billet: '#B8C4D0', anodized: '#2F6FD6', brass: '#D4A24C', rubber: '#252930', led: '#00E5FF' },
    titanium_billet:   { body: '#525964', billet: '#C8D2DC', anodized: '#D4A24C', brass: '#9CA6B2', rubber: '#262B32', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.motorsport_carbon;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const padH = 0.014 * S;
  const plateW = 0.24 * S;
  const plateH = 0.022 * S;
  const plateD = 0.34 * S;
  const bodyW = 0.175 * S;
  const bodyH = 0.155 * S;
  const bodyD = 0.255 * S;
  const bodyBaseY = padH + plateH;
  const deckTopY = bodyBaseY + bodyH;
  const pivotY = bodyBaseY + bodyH * 0.56;
  const shaftLen = leverHeight * S;
  const rShaft = 0.014 * S;
  const rKnob = 0.031 * S;
  const knobH = 0.105 * S;
  const knobTopY = shaftLen + knobH * 0.62;
  const rDial = 0.028 * S;
  const cableY = bodyBaseY + bodyH * 0.42;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, padH, plateW, plateH, plateD, bodyW, bodyH, bodyD,
    bodyBaseY, deckTopY, pivotY, shaftLen, rShaft, rKnob, knobH, knobTopY, rDial, cableY, smooth
  });

  const matBody = makeMat('mat_shifter_body', 'primary_surface', {
    color: pal.body, roughness: 0.58, metalness: 0.16, microTexture: true, microKind: 'carbon_weave', normalScale: 0.35
  });
  const matRubber = makeMat('mat_shifter_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber', normalScale: 0.4
  });
  const matGrip = makeMat('mat_shifter_grip', 'secondary_trim', {
    color: '#2B3038', roughness: 0.74, metalness: 0.06, microTexture: true, microKind: 'knurled_grip', normalScale: 0.55
  });
  const matBillet = makeMat('mat_shifter_billet', 'metal_hardware', {
    color: pal.billet, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAnodized = makeMat('mat_shifter_anodized', 'metal_hardware', {
    color: pal.anodized, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_shifter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92, microTexture: true, microKind: 'knurled_grip', normalScale: 0.4
  });
  const matGlass = makeMat('mat_shifter_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
  });
  const matLed = makeMat('mat_shifter_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const gearDigit = shiftState < -0.35 ? '2' : shiftState > 0.35 ? '4' : '3';
  const matTelemetryDecal = makeCanvasDecal('mat_shifter_telemetry', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1117';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#30363D';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    const barColors = ['#3FB950', '#3FB950', '#F2B83B', '#FF9E2C', '#FF3B6B'];
    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(36 + i * 38, 28, 26, 16);
    }
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 138px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(gearDigit, w * 0.5, h * 0.58, w - 48);
    ctx2d.fillStyle = '#8B949E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SEQ-6', w * 0.5, h - 30, w - 48);
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.08, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matGateDecal = makeCanvasDecal('mat_shifter_gate_label', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DOWN -', w * 0.5, 42, w - 24);
    ctx2d.fillText('UP +', w * 0.5, h - 42, w - 24);
    ctx2d.strokeStyle = '#AEB9C6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });

  const matSerialDecal = makeCanvasDecal('mat_shifter_serial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F0F4F8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D-SEQ', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('BILLET CNC', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });

  const matKnobCapDecal = makeCanvasDecal('mat_shifter_knob_cap', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('-', w * 0.5, h * 0.27, w * 0.6);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('SEQ', w * 0.5, h * 0.51, w * 0.65);
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('+', w * 0.5, h * 0.76, w * 0.6);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.motorsport_carbon;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_shifter_body) matByName.mat_shifter_body.color.set(p.body);
    if (matByName.mat_shifter_rubber) matByName.mat_shifter_rubber.color.set(p.rubber);
    if (matByName.mat_shifter_billet) matByName.mat_shifter_billet.color.set(p.billet);
    if (matByName.mat_shifter_anodized) matByName.mat_shifter_anodized.color.set(p.anodized);
    if (matByName.mat_shifter_brass) matByName.mat_shifter_brass.color.set(p.brass);
    if (matByName.mat_shifter_led) {
      matByName.mat_shifter_led.color.set(lHex);
      setDayEmissive(matByName.mat_shifter_led, lHex, 0.24);
      setNightEmissive(matByName.mat_shifter_led, lHex, 1.40);
    }
    if (matByName.mat_shifter_telemetry) {
      setDayEmissive(matByName.mat_shifter_telemetry, lHex, 0.32);
      setNightEmissive(matByName.mat_shifter_telemetry, lHex, 1.15);
    }
  });

  const baseColliderNodes = [];

  const padGeo = makeRoundedBox(0.052 * S, L.padH, 0.052 * S, 0.008 * S, 2, L.smooth);
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`shifter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
      pad.position.set(sx * (L.plateW * 0.5 - 0.032 * S), L.padH * 0.5, sz * (L.plateD * 0.5 - 0.036 * S));
      animGroup.add(pad);

      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBillet);
      bolt.position.set(sx * (L.plateW * 0.5 - 0.026 * S), L.bodyBaseY + 0.004 * S, sz * (L.plateD * 0.5 - 0.030 * S));
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.008 * S, 2, L.smooth));
  const plateMesh = markNamedPart(makeMesh('shifter_baseplate', plateGeo, matBillet));
  plateMesh.position.set(0, L.padH + L.plateH * 0.5, 0);
  animGroup.add(plateMesh);
  baseColliderNodes.push(plateMesh);
  plateGeo.dispose();

  const housingGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.044 * S, L.bodyH * 0.52, 0.012 * S, { upAxis: '+y' });
  const housingMesh = markNamedPart(makeMesh('shifter_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(housingMesh);
  baseColliderNodes.push(housingMesh);
  housingGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.014 * S, L.bodyD - 0.016 * S, 0.005 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`gate_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matBillet);
    rail.position.set(sx * (L.bodyW * 0.5 - 0.028 * S), L.deckTopY + 0.006 * S, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.018 * S, 0.014 * S, 0.042 * S, 0.005 * S, 2, L.smooth));
  const frontGateCap = markNamedPart(makeMesh('gate_cap_front', endCapGeo, matBillet));
  frontGateCap.position.set(0, L.deckTopY + 0.007 * S, L.bodyD * 0.5 - 0.026 * S);
  animGroup.add(frontGateCap);

  const rearGateCap = markNamedPart(makeMesh('gate_cap_rear', endCapGeo, matBillet));
  rearGateCap.position.set(0, L.deckTopY + 0.007 * S, -L.bodyD * 0.5 + 0.026 * S);
  animGroup.add(rearGateCap);
  endCapGeo.dispose();

  const smallBoltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 6);
  for (const sx of [-1, 1]) {
    for (const [bi, bz] of [[1, -0.092 * S], [2, 0], [3, 0.092 * S]]) {
      const b = makeMesh(`deck_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, smallBoltGeo, matAnodized);
      b.position.set(sx * (L.bodyW * 0.5 - 0.022 * S), L.deckTopY + 0.014 * S, bz);
      animGroup.add(b);
    }
  }
  smallBoltGeo.dispose();

  mountSurfaceDecal('gate_top_legend', frontGateCap, matGateDecal, [0.068 * S, 0.032 * S], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.095 * S, -0.055 * S], [0.095 * S, -0.055 * S], [0.075 * S, 0.055 * S], [-0.075 * S, 0.055 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const cheekL = markNamedPart(makeMesh('side_cheek_l', cheekGeo, matAnodized));
  cheekL.position.set(L.bodyW * 0.5 + 0.005 * S, L.bodyBaseY + L.bodyH * 0.48, 0);
  animGroup.add(cheekL);

  const cheekR = markNamedPart(makeMesh('side_cheek_r', cheekGeo, matBillet));
  cheekR.position.set(-L.bodyW * 0.5 - 0.005 * S, L.bodyBaseY + L.bodyH * 0.48, 0);
  animGroup.add(cheekR);
  cheekGeo.dispose();

  mountSurfaceDecal('side_serial_badge', cheekR, matSerialDecal, [0.11 * S, 0.052 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const dialProfile = [
    [0, 0],
    [L.rDial * 0.72, 0],
    [L.rDial * 0.72, 0.018 * S],
    [L.rDial * 1.0, 0.022 * S],
    [L.rDial * 1.0, 0.044 * S],
    [L.rDial * 0.84, 0.050 * S],
    [0, 0.050 * S]
  ];
  const dialGeo = makeLatheProfile(dialProfile, 16);
  const tensionDial = markNamedPart(makeMesh('tension_adjuster_dial', dialGeo, matBrass));
  tensionDial.rotation.z = -Math.PI * 0.5;
  tensionDial.position.set(L.bodyW * 0.5 + 0.006 * S, L.pivotY, 0.012 * S);
  animGroup.add(tensionDial);
  dialGeo.dispose();

  const tensionCollar = makeMesh('tension_lock_ring', new THREE.TorusGeometry(L.rDial * 0.80, 0.005 * S, 8, 16), matLed, false);
  tensionCollar.rotation.y = Math.PI * 0.5;
  tensionCollar.position.set(L.bodyW * 0.5 + 0.025 * S, L.pivotY, 0.012 * S);
  animGroup.add(tensionCollar);

  const damperStub = makeStrutBetween(
    'side_damper_barrel',
    [-L.bodyW * 0.5 - 0.020 * S, L.bodyBaseY + 0.032 * S, -0.058 * S],
    [-L.bodyW * 0.5 - 0.020 * S, L.bodyBaseY + 0.032 * S, 0.058 * S],
    [0.015 * S, 0.015 * S],
    matRubber,
    { embed: 0.0, radialSeg: 12, parent: animGroup }
  );
  markNamedPart(damperStub);

  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.76, L.bodyH * 0.62, 0.020 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_connector_bulkhead', rearPanelGeo, matBillet));
  rearPanel.position.set(0, L.cableY, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const plugProfile = [
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.016 * S],
    [0.019 * S, 0.018 * S],
    [0.019 * S, 0.030 * S],
    [0.012 * S, 0.036 * S],
    [0, 0.036 * S]
  ];
  const plugGeo = makeLatheProfile(plugProfile, 12);
  const rearPlug = markNamedPart(makeMesh('rear_aviation_plug', plugGeo, matAnodized));
  rearPlug.rotation.x = -Math.PI * 0.5;
  rearPlug.position.set(0, L.cableY, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearPlug);
  plugGeo.dispose();

  const cableGeo = makeTaperedTube(
    [
      [0, L.cableY, -L.bodyD * 0.5 - 0.028 * S],
      [0, L.cableY - 0.012 * S, -L.bodyD * 0.5 - 0.056 * S],
      [0.018 * S, L.bodyBaseY + 0.014 * S, -L.bodyD * 0.5 - 0.072 * S]
    ],
    [0.009 * S, 0.008 * S, 0.007 * S],
    10,
    8
  );
  const cableStub = makeMesh('rear_harness_stub', cableGeo, matRubber);
  animGroup.add(cableStub);
  cableGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.bodyH * 0.56, 0.018 * S, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`rear_cooling_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matBody);
    fin.position.set(sx * (L.bodyW * 0.34), L.cableY, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  if (hasTelemetryDisplay) {
    const podGroup = markNamedPart(makeOffsetGroup(animGroup, 'telemetry_pod_mount', {
      rot: [-0.34, 0, 0],
      pos: [0, L.bodyBaseY + L.bodyH * 0.64, L.bodyD * 0.5 + 0.012 * S]
    }));

    const podGeo = makeRecessedPanel(0.112 * S, 0.096 * S, 0.036 * S, 0.012 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
    const podMesh = markNamedPart(makeMesh('telemetry_display_pod', podGeo, matBody));
    podGroup.add(podMesh);
    baseColliderNodes.push(podMesh);
    podGeo.dispose();

    mountSurfaceDecal('telemetry_gear_screen', podMesh, matTelemetryDecal, [0.082 * S, 0.068 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.012 * S,
      surfaceOffset: 0.002 * S,
      parent: podGroup
    });

    const lensGeo = makeRoundedBox(0.088 * S, 0.072 * S, 0.004 * S, 0.002 * S, 1, 2.2);
    const lensMesh = makeMesh('telemetry_glass_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, 0, 0.014 * S);
    podGroup.add(lensMesh);
    lensGeo.dispose();

    const stripGeo = makeRoundedBox(0.092 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const ledStrip = makeMesh('telemetry_rpm_bar', stripGeo, matLed, false);
    ledStrip.position.set(0, 0.044 * S, 0.016 * S);
    podGroup.add(ledStrip);
    stripGeo.dispose();
  } else {
    const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.68, L.bodyH * 0.52, 0.024 * S, 0.007 * S, 2, L.smooth));
    const nosePlate = markNamedPart(makeMesh('front_billet_noseplate', noseGeo, matBillet));
    nosePlate.position.set(0, L.bodyBaseY + L.bodyH * 0.52, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(nosePlate);
    noseGeo.dispose();

    for (const sx of [-1, 1]) {
      const nb = makeMesh(`nose_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matAnodized);
      nb.rotation.x = Math.PI * 0.5;
      nb.position.set(sx * 0.042 * S, L.bodyBaseY + L.bodyH * 0.52, L.bodyD * 0.5 + 0.018 * S);
      animGroup.add(nb);
    }
  }
  boltGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 22] },
    defaultOpenRatio: (shiftState + 1) * 0.5
  }));

  const leverOffset = makeOffsetGroup(leverPivot, 'lever_shift_offset', { rot: [shiftState * 0.30, 0, 0] });

  const trunnionBall = markNamedPart(makeMesh('lever_trunnion_ball', new THREE.SphereGeometry(0.028 * S, 14, 10), matBillet));
  leverOffset.add(trunnionBall);

  const trunnionPin = makeStrutBetween(
    'lever_trunnion_pin',
    [-0.056 * S, 0, 0],
    [0.056 * S, 0, 0],
    [0.010 * S, 0.010 * S],
    matAnodized,
    { embed: 0.0, radialSeg: 10, parent: leverOffset }
  );
  markNamedPart(trunnionPin);

  const bootProfile = [
    [0, 0.016 * S],
    [0.032 * S, 0.016 * S],
    [0.022 * S, 0.034 * S],
    [0.030 * S, 0.052 * S],
    [0.019 * S, 0.068 * S],
    [0.025 * S, 0.084 * S],
    [L.rShaft * 1.25, 0.100 * S],
    [0, 0.100 * S]
  ];
  const bootGeo = makeLatheProfile(bootProfile, 16);
  const dustBoot = markNamedPart(makeMesh('lever_dust_boot', bootGeo, matRubber));
  leverOffset.add(dustBoot);
  bootGeo.dispose();

  const shaftProfile = [
    [0, 0.020 * S],
    [L.rShaft * 1.15, 0.020 * S],
    [L.rShaft * 1.05, 0.105 * S],
    [L.rShaft * 1.38, 0.112 * S],
    [L.rShaft * 1.38, 0.130 * S],
    [L.rShaft * 0.96, 0.138 * S],
    [L.rShaft * 0.88, L.shaftLen - 0.035 * S],
    [L.rShaft * 1.10, L.shaftLen],
    [0, L.shaftLen]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, 14);
  const shiftShaft = markNamedPart(makeMesh('lever_billet_shaft', shaftGeo, matBillet));
  leverOffset.add(shiftShaft);
  shaftGeo.dispose();

  const collarY = L.shaftLen - 0.042 * S;
  const collarProfile = [
    [0, 0],
    [L.rShaft * 1.55, 0],
    [L.rShaft * 1.72, 0.008 * S],
    [L.rShaft * 1.48, 0.022 * S],
    [L.rShaft * 1.62, 0.036 * S],
    [L.rShaft * 1.30, 0.042 * S],
    [0, 0.042 * S]
  ];
  const collarGeo = makeLatheProfile(collarProfile, 14);
  const lockoutCollar = markNamedPart(makeMesh('reverse_lockout_collar', collarGeo, matAnodized));
  lockoutCollar.position.set(0, collarY, 0);
  leverOffset.add(lockoutCollar);
  collarGeo.dispose();

  const collarLedRing = makeMesh('lockout_accent_ring', new THREE.TorusGeometry(L.rShaft * 1.56, 0.0038 * S, 8, 16), matLed, false);
  collarLedRing.rotation.x = Math.PI * 0.5;
  collarLedRing.position.set(0, collarY + 0.022 * S, 0);
  leverOffset.add(collarLedRing);

  const knobBaseY = L.shaftLen - 0.006 * S;
  const knobProfile = [
    [0, 0],
    [L.rKnob * 0.58, 0],
    [L.rKnob * 0.82, L.knobH * 0.16],
    [L.rKnob * 0.96, L.knobH * 0.42],
    [L.rKnob * 1.00, L.knobH * 0.68],
    [L.rKnob * 0.92, L.knobH * 0.88],
    [L.rKnob * 0.76, L.knobH],
    [0, L.knobH]
  ];
  const knobGeo = makeLatheProfile(knobProfile, 18);
  const shiftKnob = markNamedPart(makeMesh('sequential_shift_knob', knobGeo, matGrip));
  shiftKnob.position.set(0, knobBaseY, 0);
  leverOffset.add(shiftKnob);
  knobGeo.dispose();

  const capProfile = [
    [0, 0],
    [L.rKnob * 0.78, 0],
    [L.rKnob * 0.78, 0.008 * S],
    [L.rKnob * 0.68, 0.012 * S],
    [0, 0.012 * S]
  ];
  const capGeo = makeLatheProfile(capProfile, 16);
  const knobCap = markNamedPart(makeMesh('shift_knob_medallion', capGeo, matBillet));
  knobCap.position.set(0, knobBaseY + L.knobH - 0.003 * S, 0);
  leverOffset.add(knobCap);
  capGeo.dispose();

  const capDiam = L.rKnob * 0.68 * 2 * 0.90;
  mountSurfaceDecal('knob_top_pattern', knobCap, matKnobCapDecal, [capDiam, capDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: leverOffset
  });

  addSocket('grip_top', leverOffset, [0, knobBaseY + L.knobH + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('cable_port', animGroup, [0, L.cableY, -L.bodyD * 0.5 - 0.036 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.deckTopY + 0.014 * S, L.bodyD * 0.5 - 0.026 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseColliderNodes, {
    name: 'col_shifter_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(leverOffset, {
    name: 'col_shifter_lever',
    type: 'capsule',
    parentNode: leverOffset,
    axis: 'y',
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