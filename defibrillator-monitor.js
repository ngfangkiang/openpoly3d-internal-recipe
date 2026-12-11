// Asset: defibrillator_monitor | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Blueprint: A clinical, portable stylized medical defibrillator/monitor unit.
// Features a high-contrast telemetry screen, ECG waveform canvas decal, a rotary dials interface,
// a status indicator LED, and coiled silicone pacing paddles mounted on the left and right sides.

export const meta = {
  id: 'defibrillator_monitor',
  name: 'Defibrillator Monitor',
  pack: 'emergency_rescue',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'customizable_colorway', 'emissive_indicator'],
  sceneTags: ['medical', 'hospital', 'rescue', 'electronics', 'sci_fi', 'prop'],
  region: [],
  cameraPreset: { fov: 32, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Top center mounting for medical accessories, IV stands, or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'paramedic_amber',
      options: ['paramedic_amber', 'clinical_teal', 'tactical_grey']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    monitorScale: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasMountedPaddles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    isActive: {
      type: 'boolean',
      group: 'state',
      default: true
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
      label: 'Paramedic Amber Defibrillator',
      values: { colorway: 'paramedic_amber', accentColor: '', monitorScale: 0.95, hasMountedPaddles: true, isActive: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hospital Monitor',
      values: { colorway: 'clinical_teal', accentColor: '', monitorScale: 0.75, hasMountedPaddles: false, isActive: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Trauma Unit Rescue Station',
      values: { colorway: 'paramedic_amber', accentColor: '#FF3B6B', monitorScale: 1.25, hasMountedPaddles: true, isActive: true, nightMode: true, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Rescue Defib',
      values: { colorway: 'tactical_grey', accentColor: '#00E5FF', monitorScale: 1.00, hasMountedPaddles: true, isActive: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tactical Combat Defibrillator',
      values: { colorway: 'tactical_grey', accentColor: '#FF9E2C', monitorScale: 1.10, hasMountedPaddles: true, isActive: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'emergency_gurney_bed',
    'oxygen_cylinder_tank',
    'first_aid_kit_box',
    'trauma_iv_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['paramedic_amber', 'clinical_teal', 'tactical_grey'], 'paramedic_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const monitorScale = clamp(options.monitorScale, 0.75, 1.25, 0.95);
  const hasMountedPaddles = options.hasMountedPaddles !== undefined ? Boolean(options.hasMountedPaddles) : true;
  const isActive = options.isActive !== undefined ? Boolean(options.isActive) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, monitorScale, hasMountedPaddles, isActive, nightMode, scale: scaleVal
  });

  const PALETTES = {
    paramedic_amber: { body: '#C86400', trim: '#2E333B', screen: '#121A16', lead: '#FFC800', signal: '#56A846' },
    clinical_teal:   { body: '#0A7075', trim: '#EBF4F6', screen: '#101416', lead: '#00E5FF', signal: '#FF3B6B' },
    tactical_grey:   { body: '#3A414A', trim: '#1E2229', screen: '#080C0A', lead: '#E2C285', signal: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.paramedic_amber;
  const signalHex = resolveHex(accentColor, pal.signal);

  const S = scaleVal * monitorScale;
  const mainW = 0.44 * S;
  const mainH = 0.36 * S;
  const mainD = 0.34 * S;
  const baseLipH = 0.03 * S;
  const handleW = 0.22 * S;
  const L = strictLayout({ S, mainW, mainH, mainD, baseLipH, handleW });

  const matBody = makeMat('mat_defib_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.05 });
  const matTrim = makeMat('mat_defib_trim', 'secondary_trim', { color: pal.trim, roughness: 0.35, metalness: 0.12 });
  const matMetal = makeMat('mat_defib_metal', 'metal_hardware', { color: '#B8C4D0', roughness: 0.28, metalness: 0.58 });
  const matScreen = makeMat('mat_defib_screen', 'glass_clear', { color: pal.screen, roughness: 0.12, metalness: 0.10 });
  const matIndicator = makeMat('mat_defib_led', 'emissive_core', {
    color: signalHex, roughness: 0.15, metalness: 0.10,
    emissive: signalHex, emissiveIntensity: (isActive || nightMode) ? 1.45 : 0.05,
    dayEmissive: signalHex, dayEmissiveIntensity: isActive ? 0.85 : 0.05,
    nightEmissive: signalHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPaddleCable = makeMat('mat_defib_cable', 'organic_skin', { color: pal.lead, roughness: 0.65, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.paramedic_amber;
    const sHex = rHex(applied.accentColor, p.signal);
    if (matByName.mat_defib_body) matByName.mat_defib_body.color.set(p.body);
    if (matByName.mat_defib_trim) matByName.mat_defib_trim.color.set(p.trim);
    if (matByName.mat_defib_screen) matByName.mat_defib_screen.color.set(p.screen);
    if (matByName.mat_defib_cable) matByName.mat_defib_cable.color.set(p.lead);
    if (matByName.mat_defib_led) {
      matByName.mat_defib_led.color.set(sHex);
      const isCurrentlyActive = applied.isActive !== undefined ? Boolean(applied.isActive) : true;
      setDayEmissive(matByName.mat_defib_led, sHex, isCurrentlyActive ? 0.85 : 0.05);
      setNightEmissive(matByName.mat_defib_led, sHex, 1.45);
    }
  });

  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainW, L.mainH, L.mainD, 0.024 * S, 1, 3.2));
  const chassis = markNamedPart(makeMesh('defib_chassis', chassisGeo, matBody));
  chassis.position.set(0, L.mainH * 0.5 + 0.005 * S, 0);
  animGroup.add(chassis);
  chassisGeo.dispose();

  const facePanelGeo = makeRecessedPanel(L.mainW * 0.90, L.mainH * 0.82, 0.018 * S, 0.02 * S, L.mainH * 0.72, 0.008 * S, { upAxis: '+z' });
  const facePanel = markNamedPart(makeMesh('defib_interface_face', facePanelGeo, matTrim));
  facePanel.position.set(0, L.mainH * 0.5, L.mainD * 0.5 + 0.004 * S);
  animGroup.add(facePanel);
  facePanelGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW, 0.028 * S, 0.028 * S, 0.008 * S, 1, 3.0));
  const handleBar = makeMesh('defib_top_handle', handleBarGeo, matTrim);
  handleBar.position.set(0, L.mainH + 0.024 * S, 0);
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  const handleSupportGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.02 * S, 0.044 * S, 0.03 * S, 0.004 * S, 1, 3.0));
  for (const hx of [-L.handleW * 0.44, L.handleW * 0.44]) {
    const support = makeMesh(`defib_handle_support_${hx > 0 ? 'l' : 'r'}`, handleSupportGeo, matMetal);
    support.position.set(hx, L.mainH + 0.012 * S, 0);
    animGroup.add(support);
  }
  handleSupportGeo.dispose();

  const baseLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainW + 0.016 * S, L.baseLipH, L.mainD + 0.016 * S, 0.008 * S, 1, 3.0));
  const baseLip = makeMesh('defib_base_bumper', baseLipGeo, matTrim);
  baseLip.position.set(0, L.baseLipH * 0.5, 0);
  animGroup.add(baseLip);
  baseLipGeo.dispose();

  const screenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainW * 0.48, L.mainH * 0.54, 0.012 * S, 0.008 * S, 1, 3.0));
  const screenMesh = markNamedPart(makeMesh('defib_screen_lens', screenGeo, matScreen));
  screenMesh.position.set(-L.mainW * 0.16, L.mainH * 0.52, L.mainD * 0.5 + 0.012 * S);
  animGroup.add(screenMesh);
  screenGeo.dispose();

  const matTelemetryDecal = makeCanvasDecal('mat_defib_telemetry_decal', (ctx, w, h) => {
    ctx.fillStyle = '#060F0C';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#152C25';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 16) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 16) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    if (isActive) {
      ctx.strokeStyle = '#00FF66';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.6);
      for (let x = 0; x < w; x++) {
        let y = h * 0.6;
        if (x > w * 0.15 && x < w * 0.22) {
          y -= Math.sin((x - w * 0.15) * Math.PI / (w * 0.07)) * (h * 0.35);
        } else if (x >= w * 0.22 && x < w * 0.26) {
          y += Math.sin((x - w * 0.22) * Math.PI / (w * 0.04)) * (h * 0.18);
        } else if (x > w * 0.55 && x < w * 0.62) {
          y -= Math.sin((x - w * 0.55) * Math.PI / (w * 0.07)) * (h * 0.35);
        } else if (x >= w * 0.62 && x < w * 0.66) {
          y += Math.sin((x - w * 0.62) * Math.PI / (w * 0.04)) * (h * 0.18);
        }
        ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = '#00FF66';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('HR: 72 bpm', 12, 30, w - 24);
      ctx.fillStyle = '#00E5FF';
      ctx.fillText('SPO2: 98%', 12, 58, w - 24);
      ctx.fillStyle = '#FF9E2C';
      ctx.fillText('150 JOULES', 12, 86, w - 24);
    } else {
      ctx.strokeStyle = '#FF3B6B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(12, h * 0.55);
      ctx.lineTo(w - 12, h * 0.55);
      ctx.stroke();

      ctx.fillStyle = '#FF3B6B';
      ctx.font = 'bold 22px monospace';
      ctx.fillText('DISCONNECTED', w * 0.5 - 75, h * 0.42, w - 24);
    }
  }, { width: 256, height: 256, roughness: 0.18, metalness: 0.08, transparent: false });

  mountSurfaceDecal('defib_screen_graphics', screenMesh, matTelemetryDecal, [L.mainW * 0.44, L.mainH * 0.50], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, 0.016 * S, 0.008 * S, 1, 3.0));
  const knob = makeMesh('defib_control_dial', knobGeo, matTrim);
  knob.position.set(L.mainW * 0.24, L.mainH * 0.62, L.mainD * 0.5 + 0.015 * S);
  knob.rotation.x = Math.PI / 2;
  animGroup.add(knob);
  knobGeo.dispose();

  const dialIndicatorGeo = new THREE.BoxGeometry(0.008 * S, 0.024 * S, 0.004 * S);
  const dialIndicator = makeMesh('defib_control_dial_marker', dialIndicatorGeo, matMetal);
  dialIndicator.position.set(L.mainW * 0.24, L.mainH * 0.62 + 0.014 * S, L.mainD * 0.5 + 0.019 * S);
  animGroup.add(dialIndicator);
  dialIndicatorGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.010 * S, 8, 8);
  const statusLed = makeMesh('defib_status_led', ledGeo, matIndicator, false);
  statusLed.position.set(L.mainW * 0.24, L.mainH * 0.42, L.mainD * 0.5 + 0.014 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const smallButtonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 3.0));
  for (let i = 0; i < 3; i++) {
    const btn = makeMesh(`defib_keypad_btn_${i}`, smallButtonGeo, matMetal);
    btn.position.set(L.mainW * (0.15 + i * 0.08), L.mainH * 0.26, L.mainD * 0.5 + 0.013 * S);
    animGroup.add(btn);
  }
  smallButtonGeo.dispose();

  if (hasMountedPaddles) {
    const paddleMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.12 * S, 0.08 * S, 0.012 * S, 1, 3.0));
    const paddleGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.075 * S, 0.028 * S, 0.006 * S, 1, 3.0));

    for (const sx of [-1, 1]) {
      const isLeft = sx < 0;
      const paddleSideName = isLeft ? 'left' : 'right';

      const mountOffset = makeOffsetGroup(animGroup, `paddle_mount_${paddleSideName}`, {
        pos: [sx * (L.mainW * 0.5 + 0.026 * S), L.mainH * 0.48, 0],
        rot: [0, 0, isLeft ? -0.06 : 0.06]
      });

      const bodyMesh = markNamedPart(makeMesh(`defib_paddle_body_${paddleSideName}`, paddleMainGeo, matBody));
      mountOffset.add(bodyMesh);

      const plateMesh = makeMesh(`defib_paddle_contact_${paddleSideName}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.124 * S, 0.006 * S, 0.002 * S, 1, 3.0)), matMetal);
      plateMesh.position.set(-sx * 0.008 * S, 0, 0);
      plateMesh.rotation.y = Math.PI / 2;
      mountOffset.add(plateMesh);

      const gripMesh = makeMesh(`defib_paddle_grip_${paddleSideName}`, paddleGripGeo, matTrim);
      gripMesh.position.set(sx * 0.038 * S, 0, 0);
      mountOffset.add(gripMesh);

      const steps = 18;
      const coilRadius = 0.018 * S;
      const segmentLen = 0.015 * S;
      const points = [];
      for (let j = 0; j <= steps; j++) {
        const theta = (j / steps) * Math.PI * 9.0;
        const cx = Math.sin(theta) * coilRadius;
        const cy = -L.mainH * 0.28 + (j / steps) * (L.mainH * 0.42);
        const cz = Math.cos(theta) * coilRadius - L.mainD * 0.24;
        points.push(new THREE.Vector3(cx + sx * (L.mainW * 0.42), cy, cz));
      }

      if (points.length > 1) {
        const path = new THREE.CatmullRomCurve3(points);
        const cableGeo = new THREE.TubeGeometry(path, 36, 0.009 * S, 6, false);
        const cableMesh = makeMesh(`defib_cable_coil_${paddleSideName}`, cableGeo, matPaddleCable);
        animGroup.add(cableMesh);
      }
    }
    paddleMainGeo.dispose();
    paddleGripGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.mainH + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_defib_body',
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