// Asset: fog_machine_stage | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Pro stage fog machine with hinged fluid-tank hatch, articulated truss yoke, RGB nozzle ring, and rear DMX panel.
export const meta = {
  id: 'fog_machine_stage',
  name: 'Stage Fog Machine',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_container', 'stage_fx_emitter', 'customizable_colorway'],
  sceneTags: ['stage', 'concert', 'fog', 'smoke', 'music', 'dmx', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    custom_fog_nozzle: 'Front brass thermal nozzle tip emitting stage fog plumes along +Z',
    interior_socket: 'Recessed rear fluid-tank bay for fog-fluid canisters or status props',
    top_stack: 'Top truss clamp or thermal cowl mount point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_obsidian',
      options: ['tour_obsidian', 'neon_synth', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.04
    },
    hasMountingYoke: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tour Pro Fogger',
      values: { colorway: 'tour_obsidian', accentColor: '', chassisWidth: 0.42, hasMountingYoke: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Fogger',
      values: { colorway: 'vintage_brass', accentColor: '', chassisWidth: 0.34, hasMountingYoke: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Arena Heavy Fogger',
      values: { colorway: 'neon_synth', accentColor: '', chassisWidth: 0.54, hasMountingYoke: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Showtime DMX Glow',
      values: { colorway: 'neon_synth', accentColor: '#00E5FF', chassisWidth: 0.46, hasMountingYoke: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Floor Rig',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', chassisWidth: 0.50, hasMountingYoke: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_par_spotlight',
    'dmx_lighting_console',
    'concert_truss_tower',
    'stage_monitor_wedge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_obsidian', 'neon_synth', 'vintage_brass'], 'tour_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.34, 0.54, 0.42);
  const hasMountingYoke = options.hasMountingYoke !== undefined ? Boolean(options.hasMountingYoke) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasMountingYoke, openAmount, nightMode, scale: scaleVal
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
    tour_obsidian: { body: '#2C323B', rubber: '#1D2026', trim: '#B8C4D0', brass: '#D4A24C', dark: '#232830', fluid: '#38BDF8', led: '#00E5FF' },
    neon_synth:    { body: '#302A46', rubber: '#1C1929', trim: '#C6D0E0', brass: '#E2A84B', dark: '#211D32', fluid: '#EC4899', led: '#FF3B6B' },
    vintage_brass: { body: '#3B423D', rubber: '#262320', trim: '#C9B38C', brass: '#DDA343', dark: '#292D2A', fluid: '#F59E0B', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);
  const fluidHex = resolveHex(accentColor, pal.fluid);

  const S = scaleVal;
  const bodyW = chassisWidth * S;
  const bodyH = 0.24 * S;
  const bodyD = 0.54 * S;
  const footH = 0.036 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const tankBayW = bodyW * 0.58;
  const tankBayD = 0.18 * S;
  const tankBayZ = -0.13 * S;
  const lidHingeY = bodyTopY + 0.012 * S;
  const lidHingeZ = tankBayZ - tankBayD * 0.5;
  const yokeZ = 0.08 * S;
  const yokeHalfW = bodyW * 0.5 + 0.036 * S;
  const yokeTopLocalY = bodyH * 0.5 + 0.16 * S;
  const nozzleTipZ = bodyD * 0.5 + 0.105 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, bodyTopY,
    tankBayW, tankBayD, tankBayZ, lidHingeY, lidHingeZ,
    yokeZ, yokeHalfW, yokeTopLocalY, nozzleTipZ, hasMountingYoke
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matChassis = makeMat('mat_fog_chassis', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.26, hdrMetalness: 0.52, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_fog_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_fog_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_fog_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_fog_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_fog_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFluid = makeMat('mat_fog_fluid', 'emissive_core', {
    color: fluidHex, roughness: 0.14, metalness: 0.08,
    emissive: fluidHex, emissiveIntensity: nightMode ? 0.95 : 0.12,
    dayEmissive: fluidHex, dayEmissiveIntensity: 0.12,
    nightEmissive: fluidHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_fog_led', 'emissive_core', {
    color: ledHex, roughness: 0.10, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matSwitchRed = makeMat('mat_fog_power_red', 'emissive_core', {
    color: '#E53935', roughness: 0.24, metalness: 0.06,
    emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.15
  });

  const matCautionDecal = makeCanvasDecal('mat_fog_caution_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.fillRect(6, 6, w - 12, 22);
    ctx2d.fillStyle = '#14171C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION: HOT NOZZLE', w * 0.5, 17, w - 20);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 34, w - 12, h - 40);
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FOG-1500 PRO', w * 0.5, 68, w - 28);
    ctx2d.fillStyle = '#7BD8F8';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('DMX-512 STAGE FX', w * 0.5, 100, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  const matDmxDecal = makeCanvasDecal('mat_fog_dmx_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B131E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DMX: 001', 28, 72, w - 56);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('TEMP: READY', 28, 138, w - 56);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('OUT: 85%  [AUTO]', 28, 198, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: '#38BDF8', emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.28,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.15
  });

  const matGaugeDecal = makeCanvasDecal('mat_fog_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F6F4EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E53935';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.74, -Math.PI * 0.18, Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1B2026';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1B2026';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + r * 0.42, r * 1.1);
  }, { width: 128, height: 128, roughness: 0.18, metalness: 0.05, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_obsidian;
    const lHex = rHex(applied.accentColor, p.led);
    const fHex = rHex(applied.accentColor, p.fluid);
    if (matByName.mat_fog_chassis) matByName.mat_fog_chassis.color.set(p.body);
    if (matByName.mat_fog_rubber) matByName.mat_fog_rubber.color.set(p.rubber);
    if (matByName.mat_fog_trim) matByName.mat_fog_trim.color.set(p.trim);
    if (matByName.mat_fog_brass) matByName.mat_fog_brass.color.set(p.brass);
    if (matByName.mat_fog_dark) matByName.mat_fog_dark.color.set(p.dark);
    if (matByName.mat_fog_fluid) {
      matByName.mat_fog_fluid.color.set(fHex);
      setDayEmissive(matByName.mat_fog_fluid, fHex, 0.12);
      setNightEmissive(matByName.mat_fog_fluid, fHex, 0.95);
    }
    if (matByName.mat_fog_led) {
      matByName.mat_fog_led.color.set(lHex);
      setDayEmissive(matByName.mat_fog_led, lHex, 0.28);
      setNightEmissive(matByName.mat_fog_led, lHex, 1.65);
    }
    if (matByName.mat_fog_dmx_screen) {
      setDayEmissive(matByName.mat_fog_dmx_screen, '#38BDF8', 0.28);
      setNightEmissive(matByName.mat_fog_dmx_screen, '#38BDF8', 1.15);
    }
    if (matByName.mat_fog_power_red) {
      setDayEmissive(matByName.mat_fog_power_red, '#FF3B30', 0.20);
      setNightEmissive(matByName.mat_fog_power_red, '#FF3B30', 1.15);
    }
  });

  // Main chassis housing
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, 2, smooth));
  const chassisMesh = markNamedPart(makeMesh('fog_chassis_main', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Top front thermal cowling & cooling fins
  const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.022 * S, L.bodyD * 0.40, 0.008 * S, 2, 2.5));
  const cowlMesh = markNamedPart(makeMesh('fog_top_cowl', cowlGeo, matDark));
  cowlMesh.position.set(0, L.bodyTopY + 0.009 * S, L.bodyD * 0.22);
  animGroup.add(cowlMesh);
  cowlGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`fog_heat_fin_${i + 1}`, finGeo, matTrim);
    fin.position.set(0, L.bodyTopY + 0.023 * S, L.bodyD * 0.09 + i * 0.028 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('fog_caution_decal', cowlMesh, matCautionDecal, [0.16 * S, 0.072 * S], {
    face: '+y',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rubber vibration-damping feet + corner roadie bumpers
  const rFoot = 0.036 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.94, L.footH * 0.65], [rFoot * 0.72, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH * 0.84, 0.056 * S, 0.014 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`fog_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.062 * S), 0, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`fog_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.014 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`fog_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), L.bodyTopY - 0.036 * S, sz * (L.bodyD * 0.5 - 0.022 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Front recessed nozzle bay (+Z)
  const frontBayGeo = makeRecessedPanel(L.bodyW * 0.70, L.bodyH * 0.72, 0.044 * S, 0.026 * S, 0.024 * S, 0.009 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('fog_front_bezel', frontBayGeo, matDark));
  frontBay.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const rNozzle = 0.036 * S;
  const nozzleGeo = makeLatheProfile([
    [0, 0], [rNozzle * 1.45, 0], [rNozzle * 1.45, 0.018 * S],
    [rNozzle * 1.15, 0.022 * S], [rNozzle * 1.15, 0.046 * S],
    [rNozzle * 0.96, 0.052 * S], [rNozzle * 0.76, 0.088 * S],
    [rNozzle * 0.52, 0.094 * S], [rNozzle * 0.40, 0.082 * S], [0, 0.082 * S]
  ], 16);
  const nozzleMesh = markNamedPart(makeMesh('fog_nozzle_barrel', nozzleGeo, matBrass));
  nozzleMesh.rotation.x = Math.PI * 0.5;
  nozzleMesh.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.062 * S, 0.008 * S, 8, 20);
  const ledRingFrame = makeMesh('fog_led_ring_frame', ledRingGeo, matTrim);
  ledRingFrame.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.024 * S);
  animGroup.add(ledRingFrame);
  ledRingGeo.dispose();

  const rLed = 0.010 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const led = makeMesh(`fog_led_node_${i + 1}`, ledGeo, matLed, false);
    led.position.set(Math.cos(ang) * 0.062 * S, L.bodyCenterY + Math.sin(ang) * 0.062 * S, L.bodyD * 0.5 + 0.030 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // Side recessed louver intakes (+X and -X)
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, L.bodyD * 0.44, 0.004 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const intakeGeo = makeRecessedPanel(0.032 * S, L.bodyH * 0.52, L.bodyD * 0.54, 0.016 * S, 0.014 * S, 0.006 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const intake = markNamedPart(makeMesh(`fog_side_intake_${tag}`, intakeGeo, matDark));
    intake.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), L.bodyCenterY - 0.006 * S, -0.01 * S);
    animGroup.add(intake);
    intakeGeo.dispose();

    for (let li = 0; li < 3; li++) {
      const slat = makeMesh(`fog_louver_${tag}_${li + 1}`, louverGeo, matTrim);
      slat.position.set(sgn * (L.bodyW * 0.5 + 0.016 * S), L.bodyCenterY - 0.032 * S + li * 0.026 * S, -0.01 * S);
      animGroup.add(slat);
    }
  }
  louverGeo.dispose();

  // Asymmetric hero accent: side brass thermal pressure gauge on -X front
  const rGauge = 0.030 * S;
  const gaugeGeo = makeLatheProfile([
    [0, 0], [rGauge, 0], [rGauge, 0.018 * S], [rGauge * 0.88, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const gaugeMesh = markNamedPart(makeMesh('fog_pressure_gauge', gaugeGeo, matBrass));
  gaugeMesh.rotation.z = Math.PI * 0.5;
  gaugeMesh.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY + 0.036 * S, L.bodyD * 0.30);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  mountSurfaceDecal('fog_gauge_dial_decal', gaugeMesh, matGaugeDecal, [rGauge * 1.62, rGauge * 1.62], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Recessed rear-top fluid tank bay + translucent fog-fluid bottle
  const tankWellGeo = makeRecessedPanel(L.tankBayW, 0.088 * S, L.tankBayD, 0.020 * S, 0.070 * S, 0.007 * S, { upAxis: '+y' });
  const tankWell = markNamedPart(makeMesh('fog_tank_well', tankWellGeo, matDark));
  tankWell.position.set(0, L.bodyTopY - 0.032 * S, L.tankBayZ);
  animGroup.add(tankWell);
  tankWellGeo.dispose();

  const rBottle = Math.min(L.tankBayW, L.tankBayD) * 0.34;
  const bottleH = 0.072 * S;
  const bottleGeo = makeLatheProfile([
    [0, 0], [rBottle, 0], [rBottle, bottleH * 0.74], [rBottle * 0.52, bottleH * 0.90], [rBottle * 0.48, bottleH], [0, bottleH]
  ], 14);
  const bottleMesh = markNamedPart(makeMesh('fog_fluid_bottle', bottleGeo, matGlass, false));
  bottleMesh.position.set(0, L.bodyTopY - 0.062 * S, L.tankBayZ);
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const rFluid = rBottle * 0.84;
  const fluidGeo = makeLatheProfile([
    [0, 0], [rFluid, 0], [rFluid, bottleH * 0.62], [0, bottleH * 0.62]
  ], 12);
  const fluidMesh = makeMesh('fog_fluid_liquid', fluidGeo, matFluid, false);
  fluidMesh.position.set(0, L.bodyTopY - 0.056 * S, L.tankBayZ);
  animGroup.add(fluidMesh);
  fluidGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [rBottle * 0.56, 0], [rBottle * 0.56, 0.018 * S], [rBottle * 0.46, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const capMesh = makeMesh('fog_fluid_cap', capGeo, matBrass);
  capMesh.position.set(0, L.bodyTopY - 0.062 * S + bottleH - 0.004 * S, L.tankBayZ);
  animGroup.add(capMesh);
  capGeo.dispose();

  const hoseGeo = makeTaperedTube([
    [0, L.bodyTopY + 0.024 * S, L.tankBayZ],
    [0.022 * S, L.bodyTopY + 0.036 * S, L.tankBayZ + 0.048 * S],
    [0.028 * S, L.bodyTopY + 0.008 * S, L.tankBayZ + 0.115 * S]
  ], 0.0065 * S, 12, 8);
  const hoseMesh = makeMesh('fog_fluid_feed_hose', hoseGeo, matRubber);
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // Hinged top fluid-tank hatch (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tankBayW + 0.016 * S, 0.018 * S, L.tankBayD + 0.016 * S, 0.006 * S, 2, 2.5));
  const lidMesh = markNamedPart(makeMesh('fog_tank_lid', lidGeo, matTrim));
  lidMesh.position.set(0, 0.010 * S, L.tankBayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const latchMesh = makeMesh('fog_lid_latch', latchGeo, matBrass);
  latchMesh.position.set(0, 0.018 * S, L.tankBayD + 0.004 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.026 * S, 8);
  for (const hx of [-L.tankBayW * 0.34, L.tankBayW * 0.34]) {
    const knuckle = makeMesh(`fog_lid_hinge_${hx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matDark);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0.004 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Rear recessed DMX & power control panel (-Z)
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.76, L.bodyH * 0.72, 0.036 * S, 0.020 * S, 0.016 * S, 0.007 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('fog_rear_panel', rearBayGeo, matDark));
  rearBay.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const screenBezelGeo = makeRoundedBox(L.bodyW * 0.38, L.bodyH * 0.36, 0.014 * S, 0.005 * S, 1, 2.6);
  const screenBezel = markNamedPart(makeMesh('fog_dmx_screen_bezel', screenBezelGeo, matRubber));
  screenBezel.position.set(0, L.bodyCenterY + 0.022 * S, -L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('fog_dmx_screen_decal', screenBezel, matDmxDecal, [L.bodyW * 0.34, L.bodyH * 0.30], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const btnGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  for (let bi = 0; bi < 4; bi++) {
    const btn = makeMesh(`fog_dmx_btn_${bi + 1}`, btnGeo, matTrim);
    btn.position.set((-1.5 + bi) * 0.032 * S, L.bodyCenterY - 0.042 * S, -L.bodyD * 0.5 - 0.016 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const rPort = 0.016 * S;
  const xlrGeo = makeLatheProfile([
    [0, 0], [rPort, 0], [rPort, 0.018 * S], [rPort * 0.72, 0.018 * S], [rPort * 0.72, 0.008 * S], [0, 0.008 * S]
  ], 10);
  for (const [pIdx, py] of [[1, L.bodyCenterY + 0.032 * S], [2, L.bodyCenterY - 0.024 * S]]) {
    const port = makeMesh(`fog_dmx_xlr_${pIdx}`, xlrGeo, matBrass);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(-L.bodyW * 0.27, py, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(port);
  }
  xlrGeo.dispose();

  const switchMesh = makeMesh('fog_power_switch', makeRoundedBox(0.028 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.6), matSwitchRed, false);
  switchMesh.position.set(L.bodyW * 0.27, L.bodyCenterY + 0.026 * S, -L.bodyD * 0.5 - 0.016 * S);
  const iecMesh = makeMesh('fog_iec_inlet', makeRoundedBox(0.036 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.6), matRubber);
  iecMesh.position.set(L.bodyW * 0.27, L.bodyCenterY - 0.032 * S, -L.bodyD * 0.5 - 0.016 * S);
  animGroup.add(switchMesh, iecMesh);

  // Articulated U-shaped truss mounting yoke (optional structure knob)
  let yokeOffset = null;
  if (hasMountingYoke) {
    const yokePivot = markNamedPart(mountPivotAtLocal('yoke_pivot', animGroup, [0, L.bodyCenterY, L.yokeZ], {
      role: 'yoke_tilt',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-25, 35] }
    }));
    yokeOffset = makeOffsetGroup(yokePivot, 'yoke_tilt_offset', { rot: [0, 0, 0] });

    const armH = L.yokeTopLocalY + 0.014 * S;
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, armH, 0.044 * S, 0.006 * S, 2, 2.5));
    const rKnob = 0.032 * S;
    const knobGeo = makeLatheProfile([
      [0, 0], [rKnob * 0.55, 0], [rKnob * 0.55, 0.022 * S],
      [rKnob, 0.026 * S], [rKnob, 0.052 * S], [rKnob * 0.78, 0.058 * S], [0, 0.058 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const arm = makeMesh(`fog_yoke_arm_${tag}`, armGeo, matTrim);
      arm.position.set(sgn * L.yokeHalfW, armH * 0.5 - 0.016 * S, 0);
      yokeOffset.add(arm);

      const knob = makeMesh(`fog_yoke_knob_${tag}`, knobGeo, matRubber);
      knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(sgn * (L.bodyW * 0.5 - 0.006 * S), 0, 0);
      yokeOffset.add(knob);
    }
    armGeo.dispose();
    knobGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.024 * S, 0.026 * S, 0.046 * S, 0.006 * S, 2, 2.5));
    const topBar = markNamedPart(makeMesh('fog_yoke_crossbar', barGeo, matTrim));
    topBar.position.set(0, L.yokeTopLocalY, 0);
    yokeOffset.add(topBar);
    barGeo.dispose();

    // Top truss C-clamp + brass locking bolt
    const clampPts = [
      [-0.038 * S, 0], [0.038 * S, 0], [0.044 * S, 0.068 * S],
      [0.012 * S, 0.088 * S], [-0.038 * S, 0.088 * S], [-0.044 * S, 0.058 * S],
      [-0.016 * S, 0.058 * S], [-0.016 * S, 0.066 * S], [0.016 * S, 0.066 * S],
      [0.020 * S, 0.024 * S], [-0.038 * S, 0.024 * S]
    ];
    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.034 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const clampMesh = markNamedPart(makeMesh('fog_truss_clamp', clampGeo, matDark));
    clampMesh.position.set(0, L.yokeTopLocalY + 0.010 * S, 0);
    yokeOffset.add(clampMesh);
    clampGeo.dispose();

    const boltGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.008 * S, 0.036 * S], [0.024 * S, 0.038 * S], [0.024 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const boltMesh = makeMesh('fog_clamp_bolt', boltGeo, matBrass);
    boltMesh.rotation.z = Math.PI * 0.5;
    boltMesh.position.set(-0.026 * S, L.yokeTopLocalY + 0.048 * S, 0);
    yokeOffset.add(boltMesh);
    boltGeo.dispose();
  } else {
    const capGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.016 * S], [0, 0.016 * S]], 10);
    for (const sgn of [-1, 1]) {
      const cap = makeMesh(`fog_side_boss_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
      cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sgn * (L.bodyW * 0.5 - 0.004 * S), L.bodyCenterY, L.yokeZ);
      animGroup.add(cap);
    }
    capGeo.dispose();

    const handleGeo = makeTaperedTube([
      [-0.08 * S, L.bodyTopY - 0.006 * S, L.bodyD * 0.34],
      [-0.07 * S, L.bodyTopY + 0.052 * S, L.bodyD * 0.34],
      [0.07 * S, L.bodyTopY + 0.052 * S, L.bodyD * 0.34],
      [0.08 * S, L.bodyTopY - 0.006 * S, L.bodyD * 0.34]
    ], 0.011 * S, 16, 8);
    const carryHandle = markNamedPart(makeMesh('fog_floor_handle', handleGeo, matTrim));
    animGroup.add(carryHandle);
    handleGeo.dispose();
  }

  addSocket('custom_fog_nozzle', animGroup, [0, L.bodyCenterY, L.nozzleTipZ], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('interior_socket', animGroup, [0, L.bodyTopY - 0.018 * S, L.tankBayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket(
    'top_stack',
    yokeOffset || animGroup,
    yokeOffset ? [0, L.yokeTopLocalY + 0.098 * S, 0] : [0, L.bodyTopY + 0.032 * S, L.bodyD * 0.22],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_fog_machine_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (yokeOffset) {
    addAutoCollider(yokeOffset, {
      name: 'col_fog_yoke_clamp',
      type: 'box',
      parentNode: yokeOffset,
      layer: 'prop'
    });
  }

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