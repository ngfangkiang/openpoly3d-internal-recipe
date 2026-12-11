// Asset: interval_wall_clock | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted gym/studio LED interval timer clock with recessed display, rear mount, optional top beacon & wire guard.

export const meta = {
  id: 'interval_wall_clock',
  name: 'Interval Wall Clock',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'led_display', 'interval_timer', 'customizable_colorway'],
  sceneTags: ['clock', 'timer', 'interval', 'gym', 'wall', 'signage', 'led', 'fitness'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear mounting anchor flush with the wall surface',
    top_stack: 'Top chassis accessory mount for an external beacon, sensor, or strobe'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_gym_obsidian',
      options: ['pro_gym_obsidian', 'boxing_crimson', 'studio_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.10,
      step: 0.06
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopBeacon: {
      type: 'boolean',
      group: 'structure',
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Gym Interval Clock',
      values: {
        colorway: 'pro_gym_obsidian',
        accentColor: '',
        clockWidth: 0.86,
        hasProtectiveCage: true,
        hasTopBeacon: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Studio Timer',
      values: {
        colorway: 'studio_silver',
        accentColor: '',
        clockWidth: 0.68,
        hasProtectiveCage: false,
        hasTopBeacon: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Arena Boxing Timer',
      values: {
        colorway: 'boxing_crimson',
        accentColor: '',
        clockWidth: 1.10,
        hasProtectiveCage: true,
        hasTopBeacon: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night HIIT Session',
      values: {
        colorway: 'pro_gym_obsidian',
        accentColor: '#00E5FF',
        clockWidth: 0.92,
        hasProtectiveCage: false,
        hasTopBeacon: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Caged Wall Timer',
      values: {
        colorway: 'boxing_crimson',
        accentColor: '#FF9E2C',
        clockWidth: 0.80,
        hasProtectiveCage: true,
        hasTopBeacon: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'gym_wall_scoreboard',
    'wall_mounted_boxing_bell',
    'digital_stopwatch_console',
    'fitness_zone_signboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_gym_obsidian', 'boxing_crimson', 'studio_silver'], 'pro_gym_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clockWidth = clamp(options.clockWidth, 0.68, 1.10, 0.86);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const hasTopBeacon = options.hasTopBeacon !== undefined ? Boolean(options.hasTopBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, clockWidth, hasProtectiveCage, hasTopBeacon, nightMode, scale: scaleVal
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
    pro_gym_obsidian: { body: '#2C313A', trim: '#1F232A', rubber: '#181B20', hardware: '#B8C4D0', glow: '#FF3B4E', digit: '#FF3B4E', round: '#00E5FF' },
    boxing_crimson:   { body: '#8C2632', trim: '#2A2D34', rubber: '#1C1E22', hardware: '#D4A24C', glow: '#FF9E2C', digit: '#FF9E2C', round: '#FFF2A6' },
    studio_silver:    { body: '#8E99A8', trim: '#3A414A', rubber: '#262B33', hardware: '#D6DFE8', glow: '#00E5FF', digit: '#00E5FF', round: '#56E39F' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_gym_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = clockWidth * S;
  const bodyH = 0.28 * S;
  const bodyD = 0.105 * S;
  const bezelBorder = 0.032 * S;
  const recessDepth = 0.026 * S;
  const screenW = bodyW - bezelBorder * 2 - 0.010 * S;
  const screenH = bodyH - bezelBorder * 2 - 0.010 * S;
  const mountPlateW = bodyW * 0.72;
  const mountPlateH = bodyH * 0.62;
  const mountPlateD = 0.016 * S;
  const chassisCenterZ = mountPlateD + bodyD * 0.5 - 0.006 * S;
  const frontFaceZ = chassisCenterZ + bodyD * 0.5;
  const recessBackZ = frontFaceZ - recessDepth;
  const bumperW = 0.044 * S;
  const speakerW = 0.062 * S;
  const speakerH = bodyH * 0.66;
  const speakerD = bodyD * 0.72;
  const beaconW = bodyW * 0.44;
  const beaconH = 0.046 * S;
  const beaconD = bodyD * 0.58;
  const guardZ = frontFaceZ + 0.024 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, bezelBorder, recessDepth,
    screenW, screenH, mountPlateW, mountPlateH, mountPlateD,
    chassisCenterZ, frontFaceZ, recessBackZ, bumperW,
    speakerW, speakerH, speakerD, beaconW, beaconH, beaconD, guardZ
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matBody = makeMat('mat_clock_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_clock_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_clock_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_clock_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_clock_led_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#090C12';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#1B2230';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#141B26';
    for (let gx = 20; gx < w - 16; gx += 18) {
      for (let gy = 20; gy < h - 16; gy += 18) {
        ctx2d.fillRect(gx, gy, 3, 3);
      }
    }

    ctx2d.fillStyle = pal.round;
    ctx2d.fillRect(24, 24, 96, 30);
    ctx2d.fillStyle = '#090C12';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIIT', 72, 40, 88);

    ctx2d.fillStyle = pal.round;
    ctx2d.font = 'bold 56px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('R04', 24, 108, 130);

    ctx2d.fillStyle = pal.digit;
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('01:30', w - 28, 96, 310);

    const barCount = 12;
    const barGap = 8;
    const barStartX = 24;
    const barTotalW = w - 48;
    const segW = (barTotalW - barGap * (barCount - 1)) / barCount;
    for (let i = 0; i < barCount; i++) {
      ctx2d.fillStyle = i < 8 ? pal.digit : (i < 10 ? pal.round : '#1E2634');
      ctx2d.fillRect(barStartX + i * (segW + barGap), h - 30, segW, 14);
    }
  }, {
    width: 512,
    height: 192,
    roughness: 0.24,
    metalness: 0.06,
    transparent: false,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.42,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_gym_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clock_body) matByName.mat_clock_body.color.set(p.body);
    if (matByName.mat_clock_trim) matByName.mat_clock_trim.color.set(p.trim);
    if (matByName.mat_clock_rubber) matByName.mat_clock_rubber.color.set(p.rubber);
    if (matByName.mat_clock_hardware) matByName.mat_clock_hardware.color.set(p.hardware);
    if (matByName.mat_clock_glow) {
      matByName.mat_clock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clock_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_clock_glow, gHex, 1.45);
    }
    if (matByName.mat_clock_led_decal) {
      setDayEmissive(matByName.mat_clock_led_decal, '#FFFFFF', 0.42);
      setNightEmissive(matByName.mat_clock_led_decal, '#FFFFFF', 1.25);
    }
  });

  // Primary chassis housing with true recessed display bay
  const housingGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.bezelBorder, L.recessDepth, 0.012 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('clock_main_housing', housingGeo, matBody));
  housingMesh.position.set(0, 0, L.chassisCenterZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Recessed opaque LED screen panel + 512px display decal + front acrylic lens
  const displayGeo = makeRoundedBox(L.screenW, L.screenH, 0.010 * S, 0.003 * S, 1, smooth);
  const displayMesh = markNamedPart(makeMesh('clock_display_backing', displayGeo, matRubber, false));
  displayMesh.position.set(0, 0, L.recessBackZ + 0.004 * S);
  animGroup.add(displayMesh);
  displayGeo.dispose();

  mountSurfaceDecal('clock_led_display_decal', displayMesh, matDisplayDecal, [L.screenW * 0.96, L.screenH * 0.92], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW + 0.004 * S, L.screenH + 0.004 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('clock_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, 0, L.frontFaceZ - 0.005 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4 chunky corner shock bumpers + hex bolts
  const bumperGeo = makeRoundedBox(L.bumperW, L.bumperW, L.bodyD + 0.012 * S, 0.010 * S, 2, 2.35);
  const boltGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.006 * S], [0.005 * S, 0.009 * S], [0, 0.009 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
      const bx = sx * (L.bodyW * 0.5 - L.bumperW * 0.34);
      const by = sy * (L.bodyH * 0.5 - L.bumperW * 0.34);
      const bumper = markNamedPart(makeMesh(`clock_bumper_${tag}`, bumperGeo, matRubber));
      bumper.position.set(bx, by, L.chassisCenterZ);
      animGroup.add(bumper);

      const bolt = makeMesh(`clock_bezel_bolt_${tag}`, boltGeo, matHardware);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(bx, by, L.frontFaceZ + 0.005 * S);
      animGroup.add(bolt);
    }
  }
  bumperGeo.dispose();
  boltGeo.dispose();

  // Bottom control chin pod (IR sensor + 3 tactile buttons + status pip)
  const chinGeo = makeRoundedBox(L.bodyW * 0.44, 0.028 * S, L.bodyD * 0.68, 0.008 * S, 2, smooth);
  const chinMesh = markNamedPart(makeMesh('clock_control_chin', chinGeo, matTrim));
  chinMesh.position.set(0, -L.bodyH * 0.5 - 0.008 * S, L.chassisCenterZ + 0.006 * S);
  animGroup.add(chinMesh);
  chinGeo.dispose();

  const irGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const irMesh = makeMesh('clock_ir_sensor', irGeo, matRubber);
  irMesh.position.set(-L.bodyW * 0.13, -L.bodyH * 0.5 - 0.009 * S, L.chassisCenterZ + L.bodyD * 0.35);
  animGroup.add(irMesh);
  irGeo.dispose();

  const btnGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const [idx, ox] of [[-0.02, -0.025], [0, 0.015], [1, 0.055]].entries()) {
    const btn = makeMesh(`clock_ctrl_btn_${idx + 1}`, btnGeo, idx === 0 ? matGlow : matHardware, false);
    btn.position.set(ox[1] * S, -L.bodyH * 0.5 - 0.009 * S, L.chassisCenterZ + L.bodyD * 0.35);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Top cooling louver fins for top-down silhouette interest
  const ventGeo = makeRoundedBox(L.bodyW * 0.14, 0.010 * S, L.bodyD * 0.42, 0.003 * S, 1, 2.5);
  for (const [vIdx, vx] of [-L.bodyW * 0.31, L.bodyW * 0.31].entries()) {
    const vent = makeMesh(`clock_top_vent_${vIdx + 1}`, ventGeo, matTrim);
    vent.position.set(vx, L.bodyH * 0.5 + 0.002 * S, L.chassisCenterZ);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // Rear wall-mount bracket, heat-sink ribs, anchor ears & power inlet (Back 3/4 detail)
  const mountGeo = makeRecessedPanel(L.mountPlateW, L.mountPlateH, L.mountPlateD, 0.022 * S, 0.007 * S, 0.004 * S, { upAxis: '-z' });
  const mountMesh = markNamedPart(makeMesh('clock_rear_mount_plate', mountGeo, matTrim));
  mountMesh.position.set(0, 0, L.mountPlateD * 0.5);
  animGroup.add(mountMesh);
  mountGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const rearFinGeo = makeRoundedBox(0.018 * S, L.bodyH * 0.52, 0.016 * S, 0.004 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ear = makeMesh(`clock_wall_ear_${tag}`, earGeo, matHardware);
    ear.position.set(sgn * (L.mountPlateW * 0.5 + 0.012 * S), 0, L.mountPlateD * 0.45);
    animGroup.add(ear);

    const fin = makeMesh(`clock_rear_heatsink_${tag}`, rearFinGeo, matTrim);
    fin.position.set(sgn * (L.bodyW * 0.41), 0, L.mountPlateD + 0.004 * S);
    animGroup.add(fin);
  }
  earGeo.dispose();
  rearFinGeo.dispose();

  // Asymmetric rear power junction box + rubber strain relief + tucked cable stub
  const pwrBoxGeo = makeRoundedBox(0.072 * S, 0.048 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const pwrBox = markNamedPart(makeMesh('clock_rear_power_box', pwrBoxGeo, matRubber));
  pwrBox.position.set(-L.bodyW * 0.24, -L.bodyH * 0.22, L.mountPlateD + 0.002 * S);
  animGroup.add(pwrBox);
  pwrBoxGeo.dispose();

  const grommetGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.009 * S, 0.022 * S], [0, 0.022 * S]], 8);
  const grommet = makeMesh('clock_power_grommet', grommetGeo, matTrim);
  grommet.rotation.x = Math.PI;
  grommet.position.set(-L.bodyW * 0.24, -L.bodyH * 0.22 - 0.020 * S, L.mountPlateD + 0.004 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.bodyW * 0.24, -L.bodyH * 0.22 - 0.036 * S, L.mountPlateD + 0.004 * S],
    [-L.bodyW * 0.24 - 0.012 * S, -L.bodyH * 0.48, L.mountPlateD + 0.002 * S],
    [-L.bodyW * 0.24 - 0.036 * S, -L.bodyH * 0.56, L.mountPlateD + 0.006 * S]
  ], 0.006 * S, 10, 6);
  const cordMesh = makeMesh('clock_power_lead_stub', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // Structure Knob 1: Top interval phase strobe / status light bar
  if (hasTopBeacon) {
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beaconW, L.beaconH * 0.48, L.beaconD, 0.008 * S, 2, smooth));
    const beaconBase = markNamedPart(makeMesh('clock_beacon_housing', baseGeo, matTrim));
    beaconBase.position.set(0, L.bodyH * 0.5 + L.beaconH * 0.14, L.chassisCenterZ);
    animGroup.add(beaconBase);
    baseGeo.dispose();

    const lensGeo = makeRoundedBox(L.beaconW - 0.044 * S, L.beaconH * 0.62, L.beaconD * 0.72, 0.010 * S, 2, 2.25);
    const beaconLens = markNamedPart(makeMesh('clock_beacon_lens', lensGeo, matGlow, false));
    beaconLens.position.set(0, L.bodyH * 0.5 + L.beaconH * 0.56, L.chassisCenterZ);
    animGroup.add(beaconLens);
    lensGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.beaconH * 0.88, L.beaconD * 0.88, 0.006 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const cap = makeMesh(`clock_beacon_endcap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matHardware);
      cap.position.set(sgn * (L.beaconW * 0.5 - 0.012 * S), L.bodyH * 0.5 + L.beaconH * 0.46, L.chassisCenterZ);
      animGroup.add(cap);
    }
    capGeo.dispose();

    const ribGeo = makeRoundedBox(0.012 * S, L.beaconH * 0.68, L.beaconD * 0.78, 0.003 * S, 1, 2.6);
    for (const [rIdx, rx] of [-L.beaconW * 0.14, L.beaconW * 0.14].entries()) {
      const rib = makeMesh(`clock_beacon_divider_${rIdx + 1}`, ribGeo, matTrim);
      rib.position.set(rx, L.bodyH * 0.5 + L.beaconH * 0.56, L.chassisCenterZ);
      animGroup.add(rib);
    }
    ribGeo.dispose();
  }

  // Structure Knob 2: Side buzzer speaker pods + front gym impact wire guard
  if (hasProtectiveCage) {
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const spkGeo = makeRecessedPanel(L.speakerW, L.speakerH, L.speakerD, 0.012 * S, 0.014 * S, 0.006 * S, {
        upAxis: sgn > 0 ? '+x' : '-x'
      });
      const spk = markNamedPart(makeMesh(`clock_speaker_pod_${tag}`, spkGeo, matTrim));
      spk.position.set(sgn * (L.bodyW * 0.5 + L.speakerW * 0.5 - 0.008 * S), 0, L.chassisCenterZ);
      animGroup.add(spk);
      spkGeo.dispose();

      const slatGeo = makeRoundedBox(0.008 * S, 0.010 * S, L.speakerD - 0.028 * S, 0.002 * S, 1, 2.5);
      for (const [sIdx, sy] of [-L.speakerH * 0.22, 0, L.speakerH * 0.22].entries()) {
        const slat = makeMesh(`clock_speaker_slat_${tag}_${sIdx + 1}`, slatGeo, matHardware);
        slat.position.set(sgn * (L.bodyW * 0.5 + L.speakerW - 0.014 * S), sy, L.chassisCenterZ);
        animGroup.add(slat);
      }
      slatGeo.dispose();
    }

    const gx = L.bodyW * 0.5 - L.bumperW * 0.34;
    const gy = L.bodyH * 0.5 - L.bumperW * 0.34;
    const rWire = 0.0065 * S;

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const tag = `${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
        makeStrutBetween(
          `clock_guard_standoff_${tag}`,
          [sx * gx, sy * gy, L.frontFaceZ - 0.004 * S],
          [sx * gx, sy * gy, L.guardZ],
          0.009 * S,
          matHardware,
          { parent: animGroup, embed: 0.008 * S, radialSeg: 8 }
        );
      }
    }

    makeStrutBetween('clock_guard_rail_top', [-gx, gy, L.guardZ], [gx, gy, L.guardZ], rWire, matHardware, { parent: animGroup, embed: 0.006 * S, radialSeg: 8 });
    makeStrutBetween('clock_guard_rail_bot', [-gx, -gy, L.guardZ], [gx, -gy, L.guardZ], rWire, matHardware, { parent: animGroup, embed: 0.006 * S, radialSeg: 8 });
    makeStrutBetween('clock_guard_rail_l', [gx, -gy, L.guardZ], [gx, gy, L.guardZ], rWire, matHardware, { parent: animGroup, embed: 0.006 * S, radialSeg: 8 });
    makeStrutBetween('clock_guard_rail_r', [-gx, -gy, L.guardZ], [-gx, gy, L.guardZ], rWire, matHardware, { parent: animGroup, embed: 0.006 * S, radialSeg: 8 });

    // Twin framing guard bars flanking the round/time divider (keeping digits unobstructed)
    for (const [bIdx, bx] of [-L.screenW * 0.24, L.screenW * 0.44].entries()) {
      makeStrutBetween(
        `clock_guard_rib_${bIdx + 1}`,
        [bx, -gy, L.guardZ],
        [bx, gy, L.guardZ],
        rWire * 0.85,
        matHardware,
        { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
      );
    }
  }

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.bodyH * 0.5 + (hasTopBeacon ? L.beaconH : 0), L.chassisCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_interval_wall_clock',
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