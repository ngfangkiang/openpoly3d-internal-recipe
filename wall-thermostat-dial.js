// Asset: wall_thermostat_dial | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted rotary dial thermostat with articulated knurled dial, mode/fan levers, and optional conduit.
// Zeroed rest pose pivots (dial_rotor_pivot, lever_pivot, fan_switch_pivot), 512px dial decal, and day/night backlight.

export const meta = {
  id: 'wall_thermostat_dial',
  name: 'Wall Thermostat Dial',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'rotary_dial', 'toggle_switch', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'thermostat', 'dial', 'wall', 'gauge', 'hvac', 'control', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall contact center for flush architectural wall attachment',
    port_a: 'Top conduit entry port for vertical electrical pipe runs',
    slot_1: 'Front status indicator focal point for temperature or alert VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_brass',
      options: ['cream_brass', 'brushed_steel', 'sage_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.10,
      max: 0.18,
      step: 0.01
    },
    hasConduitPipe: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dialSetting: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cream & Brass',
      values: { colorway: 'cream_brass', accentColor: '', dialRadius: 0.14, hasConduitPipe: true, dialSetting: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flush Steel',
      values: { colorway: 'brushed_steel', accentColor: '', dialRadius: 0.10, hasConduitPipe: false, dialSetting: 0.25, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sage Industrial',
      values: { colorway: 'sage_retro', accentColor: '', dialRadius: 0.18, hasConduitPipe: true, dialSetting: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Backlit Night Control',
      values: { colorway: 'brushed_steel', accentColor: '#00E5FF', dialRadius: 0.14, hasConduitPipe: true, dialSetting: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Cordless Warm Dial',
      values: { colorway: 'cream_brass', accentColor: '#FF6B35', dialRadius: 0.16, hasConduitPipe: false, dialSetting: 0.15, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_wall_breaker_box',
    'retro_radiator_heater',
    'analog_wall_hygrometer',
    'brass_wall_light_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_brass', 'brushed_steel', 'sage_retro'], 'cream_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialRadius = clamp(options.dialRadius, 0.10, 0.18, 0.14);
  const hasConduitPipe = options.hasConduitPipe !== undefined ? Boolean(options.hasConduitPipe) : true;
  const dialSetting = clamp(options.dialSetting, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dialRadius, hasConduitPipe, dialSetting, nightMode, scale: scaleVal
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
    cream_brass:   { housing: '#EFE7D6', trim: '#3D434D', metal: '#D4A24C', iron: '#3A414A', accent: '#FF9E2C', glass: '#B8E4FA' },
    brushed_steel: { housing: '#D4DCE4', trim: '#2E343D', metal: '#B8C4D0', iron: '#383F48', accent: '#00E5FF', glass: '#A8DCFA' },
    sage_retro:    { housing: '#8BA692', trim: '#353D3A', metal: '#D4A858', iron: '#3D4442', accent: '#FF7A3D', glass: '#BCE6F5' }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_brass;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rDial = dialRadius * S;
  const rBezel = rDial * 1.12;
  const rFace = rDial * 0.80;
  const plateW = rDial * 2.62;
  const plateH = rDial * 3.36;
  const plateD = 0.044 * S;
  const dialCenterY = rDial * 0.42;
  const drumDepth = 0.040 * S;
  const dialDepth = 0.044 * S;
  const dialHubZ = plateD + drumDepth - 0.006 * S;
  const bayW = plateW * 0.78;
  const bayH = rDial * 0.48;
  const bayD = 0.024 * S;
  const bayY = -rDial * 1.16;
  const bayZ = plateD + bayD * 0.5 - 0.004 * S;
  const rConduit = 0.015 * S;
  const conduitLen = 0.17 * S;
  const dialAngleRad = (0.5 - dialSetting) * (Math.PI * 1.22);
  const leverAngleRad = (dialSetting - 0.5) * 0.88;
  const fanAngleRad = dialSetting > 0.65 ? -0.32 : 0.32;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.35);

  const L = strictLayout({
    S, rDial, rBezel, rFace, plateW, plateH, plateD,
    dialCenterY, drumDepth, dialDepth, dialHubZ,
    bayW, bayH, bayD, bayY, bayZ, rConduit, conduitLen,
    dialAngleRad, leverAngleRad, fanAngleRad, smoothness
  });

  const matHousing = makeMat('mat_thermostat_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.46, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_thermostat_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_thermostat_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matIron = makeMat('mat_thermostat_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_thermostat_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_thermostat_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_thermostat_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;

    ctx2d.fillStyle = '#FAF7F0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D8D2C5';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    // Cool-to-warm thermal arc
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    ctx2d.strokeStyle = '#3B9AE1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.82, Math.PI * 0.82, Math.PI * 1.48);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E86A33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.82, Math.PI * 1.52, Math.PI * 2.18);
    ctx2d.stroke();

    // Degree tick marks & labels (16C to 30C)
    const ticks = 15;
    for (let i = 0; i < ticks; i++) {
      const t = i / (ticks - 1);
      const ang = Math.PI * 0.82 + t * Math.PI * 1.36;
      const isMajor = i % 2 === 0;
      const rIn = rad * (isMajor ? 0.62 : 0.69);
      const rOut = rad * 0.75;
      ctx2d.strokeStyle = '#2B3038';
      ctx2d.lineWidth = isMajor ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx2d.stroke();

      if (isMajor) {
        const temp = 16 + i;
        const rTxt = rad * 0.49;
        ctx2d.fillStyle = '#262B33';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`${temp}`, cx + Math.cos(ang) * rTxt, cy + Math.sin(ang) * rTxt, 48);
      }
    }

    ctx2d.fillStyle = '#525A66';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('°C · AUTO', cx, cy + rad * 0.50, w * 0.42);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.34, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.04,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  const matBayDecal = makeCanvasDecal('mat_thermostat_bay_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2C323B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COOL  ·  HEAT', w * 0.27, h * 0.5, w * 0.44);
    ctx2d.fillText('AUTO  ·  FAN', w * 0.75, h * 0.5, w * 0.42);
  }, { width: 256, height: 64, roughness: 0.45, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_brass;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_thermostat_housing) matByName.mat_thermostat_housing.color.set(p.housing);
    if (matByName.mat_thermostat_trim) matByName.mat_thermostat_trim.color.set(p.trim);
    if (matByName.mat_thermostat_metal) matByName.mat_thermostat_metal.color.set(p.metal);
    if (matByName.mat_thermostat_iron) matByName.mat_thermostat_iron.color.set(p.iron);
    if (matByName.mat_thermostat_glass) matByName.mat_thermostat_glass.color.set(p.glass);
    if (matByName.mat_thermostat_emissive) {
      matByName.mat_thermostat_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_thermostat_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_thermostat_emissive, gHex, 1.45);
    }
    if (matByName.mat_thermostat_dial_decal) {
      setDayEmissive(matByName.mat_thermostat_dial_decal, '#FFFFFF', 0.04);
      setNightEmissive(matByName.mat_thermostat_dial_decal, gHex, 0.45);
    }
  });

  // 1. Primary Wall Backplate & Rear Mounting Detail
  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.018 * S, 2, L.smoothness));
  const backplateMesh = markNamedPart(makeMesh('thermostat_backplate', backplateGeo, matHousing));
  backplateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const rearBossGeo = makeRoundedBox(L.plateW * 0.56, L.plateH * 0.48, 0.010 * S, 0.004 * S, 1, 2.4);
  const rearBossMesh = makeMesh('back_wiring_boss', rearBossGeo, matTrim);
  rearBossMesh.position.set(0, 0, 0.005 * S);
  animGroup.add(rearBossMesh);
  rearBossGeo.dispose();

  // Top and bottom cooling vent louvers for top-down and underside polish
  const louverGeo = makeRoundedBox(L.plateW * 0.54, 0.005 * S, 0.007 * S, 0.0018 * S, 1, 2.6);
  for (const [syIdx, sy] of [-1, 1].entries()) {
    for (let li = -1; li <= 1; li++) {
      const louver = makeMesh(`vent_louver_${syIdx === 0 ? 'bot' : 'top'}_${li + 2}`, louverGeo, matTrim);
      louver.position.set(0, sy * (L.plateH * 0.5 - 0.001 * S), L.plateD * 0.5 + li * 0.010 * S);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  // 4 corner domed mounting screws
  const screwGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`plate_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matIron);
      screw.scale.set(1, 1, 0.45);
      screw.position.set(sx * (L.plateW * 0.5 - 0.024 * S), sy * (L.plateH * 0.5 - 0.024 * S), L.plateD + 0.002 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 2. Lower Recessed Control Bay + Articulated Mode Lever & Fan Switch
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.011 * S, L.bayD * 0.52, 0.005 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('control_bay_frame', bayGeo, matTrim));
  bayMesh.position.set(0, L.bayY, L.bayZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bayFloorZ = L.bayZ + L.bayD * 0.5 - L.bayD * 0.52;

  // Mandatory hinge_mechanism lever_pivot (Heat / Off / Cool selector)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.bayW * 0.28, L.bayY, bayFloorZ], {
    role: 'mode_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-32, 32] },
    defaultOpenRatio: dialSetting
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [0, 0, L.leverAngleRad] });

  const switchBaseGeo = makeLatheProfile([
    [0, -0.004 * S], [0.014 * S, -0.004 * S], [0.014 * S, 0.006 * S], [0.009 * S, 0.010 * S], [0, 0.010 * S]
  ], 16);
  const leverBase = makeMesh('mode_lever_collar', switchBaseGeo, matMetal);
  leverBase.rotation.x = Math.PI * 0.5;
  leverPivot.add(leverBase);

  const leverStemGeo = makeRoundedBox(0.009 * S, 0.026 * S, 0.022 * S, 0.003 * S, 1, 2.4);
  const leverStem = markNamedPart(makeMesh('mode_lever_handle', leverStemGeo, matMetal));
  leverStem.position.set(0, 0.010 * S, 0.014 * S);
  leverOffset.add(leverStem);

  const leverTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const leverTip = makeMesh('mode_lever_tip', leverTipGeo, matHousing);
  leverTip.position.set(0, 0.022 * S, 0.022 * S);
  leverOffset.add(leverTip);

  // Secondary fan toggle pivot (Auto / On)
  const fanPivot = markNamedPart(mountPivotAtLocal('fan_switch_pivot', animGroup, [L.bayW * 0.28, L.bayY, bayFloorZ], {
    role: 'fan_toggle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-25, 25] }
  }));
  const fanOffset = makeOffsetGroup(fanPivot, 'fan_pose_offset', { rot: [0, 0, L.fanAngleRad] });

  const fanBase = makeMesh('fan_switch_collar', switchBaseGeo, matMetal);
  fanBase.rotation.x = Math.PI * 0.5;
  fanPivot.add(fanBase);

  const fanStem = markNamedPart(makeMesh('fan_switch_handle', leverStemGeo, matMetal));
  fanStem.position.set(0, 0.009 * S, 0.013 * S);
  fanOffset.add(fanStem);

  const fanTip = makeMesh('fan_switch_tip', leverTipGeo, matIron);
  fanTip.position.set(0, 0.020 * S, 0.020 * S);
  fanOffset.add(fanTip);

  switchBaseGeo.dispose(); leverStemGeo.dispose(); leverTipGeo.dispose();

  // Central status LED jewel
  const ledBezelGeo = makeLatheProfile([
    [0, -0.004 * S], [0.013 * S, -0.004 * S], [0.013 * S, 0.007 * S], [0.009 * S, 0.010 * S], [0, 0.010 * S]
  ], 18);
  const ledBezel = makeMesh('status_led_bezel', ledBezelGeo, matMetal);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(0, L.bayY, bayFloorZ);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCoreGeo = new THREE.SphereGeometry(0.0085 * S, 12, 10);
  const ledCore = markNamedPart(makeMesh('status_led_core', ledCoreGeo, matEmissive, false));
  ledCore.position.set(0, L.bayY, bayFloorZ + 0.009 * S);
  animGroup.add(ledCore);
  ledCoreGeo.dispose();

  mountSurfaceDecal('control_bay_labels', backplateMesh, matBayDecal, [L.bayW * 0.96, 0.026 * S], {
    face: '+z',
    offsetUV: [0, L.bayY - L.bayH * 0.5 - 0.018 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 3. Static Circular Drum Housing, Outer Bezel & Backlit Halo Ring
  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rBezel, -0.012 * S],
    [L.rBezel, 0.010 * S],
    [L.rBezel * 0.96, L.drumDepth * 0.55],
    [L.rDial * 1.03, L.drumDepth],
    [0, L.drumDepth]
  ], 32));
  const drumMesh = markNamedPart(makeMesh('thermostat_drum_housing', drumGeo, matHousing));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumMesh.position.set(0, L.dialCenterY, L.plateD);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBezel * 1.015, 0],
    [L.rBezel * 1.015, 0.012 * S],
    [L.rBezel * 0.985, 0.018 * S],
    [L.rDial * 1.02, 0.018 * S],
    [0, 0.018 * S]
  ], 32));
  const bezelMesh = markNamedPart(makeMesh('thermostat_bezel_collar', bezelGeo, matMetal));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.dialCenterY, L.plateD - 0.002 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const haloGeo = new THREE.TorusGeometry(L.rDial * 0.97, 0.0055 * S, 10, 32);
  const haloMesh = markNamedPart(makeMesh('backlit_halo_ring', haloGeo, matEmissive, false));
  haloMesh.position.set(0, L.dialCenterY, L.plateD + L.drumDepth - 0.003 * S);
  animGroup.add(haloMesh);
  haloGeo.dispose();

  // 12 o'clock static temperature reference index marker
  const indexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, 0.016 * S], [0.012 * S, 0.016 * S], [0, -0.006 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const indexMesh = markNamedPart(makeMesh('top_index_marker', indexGeo, matMetal));
  indexMesh.position.set(0, L.dialCenterY + L.rDial + 0.012 * S, L.dialHubZ + L.dialDepth * 0.55);
  animGroup.add(indexMesh);
  indexGeo.dispose();

  // 4. Articulated Rotary Dial Assembly (Zeroed Rest Pose + Offset Sink)
  const dialRotorPivot = markNamedPart(mountPivotAtLocal('dial_rotor_pivot', animGroup, [0, L.dialCenterY, L.dialHubZ], {
    role: 'dial_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-120, 120] },
    defaultOpenRatio: dialSetting
  }));
  const dialTurnOffset = makeOffsetGroup(dialRotorPivot, 'dial_turn_offset', { rot: [0, 0, L.dialAngleRad] });

  const dialRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDial * 0.96, 0],
    [L.rDial, 0.008 * S],
    [L.rDial, L.dialDepth - 0.007 * S],
    [L.rDial * 0.95, L.dialDepth],
    [L.rFace * 1.01, L.dialDepth],
    [L.rFace * 0.99, L.dialDepth - 0.010 * S],
    [0, L.dialDepth - 0.010 * S]
  ], 32));
  const dialRingMesh = markNamedPart(makeMesh('dial_knurled_ring', dialRingGeo, matMetal));
  dialRingMesh.rotation.x = Math.PI * 0.5;
  dialTurnOffset.add(dialRingMesh);
  dialRingGeo.dispose();

  // 12 chunky tactile grip ribs around the rotary collar
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.011 * S, L.dialDepth * 0.66, 0.003 * S, 1, 2.5));
  for (let ri = 0; ri < 12; ri++) {
    const a = (ri / 12) * Math.PI * 2;
    const rib = makeMesh(`dial_grip_rib_${ri + 1}`, ribGeo, matMetal);
    rib.position.set(Math.cos(a) * (L.rDial - 0.001 * S), Math.sin(a) * (L.rDial - 0.001 * S), L.dialDepth * 0.52);
    rib.rotation.z = a;
    dialTurnOffset.add(rib);
  }
  ribGeo.dispose();

  // Inner flat dial face disc + 512px circular temperature decal
  const faceDiscGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rFace, 0.004 * S],
    [L.rFace, L.dialDepth - 0.010 * S],
    [0, L.dialDepth - 0.010 * S]
  ], 32);
  const faceDiscMesh = markNamedPart(makeMesh('dial_inner_face', faceDiscGeo, matHousing));
  faceDiscMesh.rotation.x = Math.PI * 0.5;
  dialTurnOffset.add(faceDiscMesh);
  faceDiscGeo.dispose();

  const dialFaceDiameter = L.rFace * 1.78;
  mountSurfaceDecal('dial_scale_decal', faceDiscMesh, matDialDecal, [dialFaceDiameter, dialFaceDiameter], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: dialTurnOffset
  });

  // Central pointer hub & sculpted needle
  const hubGeo = makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.015 * S, 0.009 * S],
    [0.010 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 20);
  const hubMesh = markNamedPart(makeMesh('dial_pointer_hub', hubGeo, matIron));
  hubMesh.rotation.x = Math.PI * 0.5;
  hubMesh.position.set(0, 0, L.dialDepth - 0.008 * S);
  dialTurnOffset.add(hubMesh);
  hubGeo.dispose();

  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.007 * S, -0.018 * S], [0.007 * S, -0.018 * S], [0.003 * S, L.rFace * 0.72], [0, L.rFace * 0.80], [-0.003 * S, L.rFace * 0.72]],
    0.0045 * S, 0.0012 * S, { axis: 'z', cornerRadius: 0.001 * S, bevelSegments: 1 }
  ));
  const needleMesh = markNamedPart(makeMesh('dial_pointer_needle', needleGeo, matEmissive, false));
  needleMesh.position.set(0, 0, L.dialDepth - 0.002 * S);
  dialTurnOffset.add(needleMesh);
  needleGeo.dispose();

  // Protective domed crystal glass lens
  const glassGeo = makeLatheProfile([
    [0, L.dialDepth + 0.012 * S],
    [L.rFace * 0.45, L.dialDepth + 0.010 * S],
    [L.rFace * 0.82, L.dialDepth + 0.005 * S],
    [L.rFace * 1.01, L.dialDepth - 0.002 * S],
    [L.rFace * 1.01, L.dialDepth - 0.005 * S],
    [0, L.dialDepth - 0.005 * S]
  ], 32);
  const glassMesh = markNamedPart(makeMesh('dial_glass_lens', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  dialTurnOffset.add(glassMesh);
  glassGeo.dispose();

  // 5. Optional Industrial Conduit Pipe & Side Thermistor Sensor Pod (Structure Knob)
  if (hasConduitPipe) {
    const glandGeo = new THREE.CylinderGeometry(L.rConduit * 1.48, L.rConduit * 1.56, 0.022 * S, 6);
    const glandMesh = markNamedPart(makeMesh('conduit_gland_nut', glandGeo, matMetal));
    glandMesh.position.set(0, L.plateH * 0.5 + 0.006 * S, L.plateD * 0.52);
    animGroup.add(glandMesh);
    glandGeo.dispose();

    const pipeGeo = makeTaperedTube([
      [0, L.plateH * 0.5 - 0.010 * S, L.plateD * 0.52],
      [0, L.plateH * 0.5 + L.conduitLen * 0.48, L.plateD * 0.52],
      [0, L.plateH * 0.5 + L.conduitLen, L.plateD * 0.52]
    ], [L.rConduit, L.rConduit, L.rConduit], 10, 14, { capEnds: true });
    const pipeMesh = markNamedPart(makeMesh('conduit_pipe_run', pipeGeo, matIron));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rConduit * 4.4, 0.022 * S, L.plateD * 0.72, 0.004 * S, 1, 2.5));
    const clampMesh = makeMesh('conduit_wall_clamp', clampGeo, matMetal);
    clampMesh.position.set(0, L.plateH * 0.5 + L.conduitLen * 0.62, L.plateD * 0.36);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    // Asymmetric right-flank ambient thermistor sensor pod
    const sensorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.024 * S, 0.006 * S, 1, 2.4));
    const sensorMesh = markNamedPart(makeMesh('side_thermistor_pod', sensorGeo, matTrim));
    sensorMesh.position.set(L.plateW * 0.5 + 0.006 * S, L.dialCenterY - 0.012 * S, L.plateD * 0.52);
    animGroup.add(sensorMesh);
    sensorGeo.dispose();

    const sensorPinGeo = makeLatheProfile([
      [0, -0.004 * S], [0.006 * S, -0.004 * S], [0.006 * S, 0.012 * S], [0.003 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const sensorPin = makeMesh('side_thermistor_probe', sensorPinGeo, matMetal);
    sensorPin.rotation.z = -Math.PI * 0.5;
    sensorPin.position.set(L.plateW * 0.5 + 0.015 * S, L.dialCenterY - 0.012 * S, L.plateD * 0.52);
    animGroup.add(sensorPin);
    sensorPinGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('port_a', animGroup, [0, L.plateH * 0.5 + (hasConduitPipe ? L.conduitLen : 0), L.plateD * 0.52], [-Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('slot_1', animGroup, [0, L.bayY, bayFloorZ + 0.018 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_thermostat_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}