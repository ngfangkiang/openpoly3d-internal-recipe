// Asset: photoelectric_smoke_alarm | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Photoelectric smoke alarm with 360-degree intake louvers, hinged optical service dome,
// internal photoelectric labyrinth chamber, 9V backup battery bay, piezo disc, and LED alarm ring.

export const meta = {
  id: 'photoelectric_smoke_alarm',
  name: 'Photoelectric Smoke Alarm',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'alarm_trigger', 'customizable_colorway'],
  sceneTags: ['safety', 'smoke_alarm', 'photoelectric', 'sensor', 'trigger', 'smart_home', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside optical service cavity for battery pack or diagnostic module',
    top_stack: 'Center crown of alarm dome for status VFX or ceiling mount adapter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'matte_graphite', 'industrial_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    alarmDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.56,
      step: 0.02
    },
    hasConduitMount: {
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
      label: 'Clinical White Alarm',
      values: { colorway: 'clinical_white', accentColor: '', alarmDiameter: 0.46, hasConduitMount: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Graphite Detector',
      values: { colorway: 'matte_graphite', accentColor: '', alarmDiameter: 0.38, hasConduitMount: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Industrial Service Open',
      values: { colorway: 'industrial_red', accentColor: '', alarmDiameter: 0.56, hasConduitMount: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Alarm Night',
      values: { colorway: 'clinical_white', accentColor: '#FF3B30', alarmDiameter: 0.48, hasConduitMount: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Flush Open Inspection',
      values: { colorway: 'matte_graphite', accentColor: '#00E5FF', alarmDiameter: 0.50, hasConduitMount: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_fire_alarm_pull_station',
    'carbon_monoxide_sensor_unit',
    'emergency_strobe_beacon',
    'wall_mounted_fire_extinguisher'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'matte_graphite', 'industrial_red'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const alarmDiameter = clamp(options.alarmDiameter, 0.38, 0.56, 0.46);
  const hasConduitMount = options.hasConduitMount !== undefined ? Boolean(options.hasConduitMount) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, alarmDiameter, hasConduitMount, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    clinical_white: { shell: '#EEF2F6', trim: '#2E343E', metal: '#B8C4D0', led: '#FF3B30', conduit: '#5C6573' },
    matte_graphite: { shell: '#3C434E', trim: '#1F242C', metal: '#9AA6B4', led: '#00E5FF', conduit: '#2C313A' },
    industrial_red: { shell: '#C93B4B', trim: '#282D35', metal: '#C4CDD6', led: '#FF9E2C', conduit: '#3A414A' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const rOuter = alarmDiameter * 0.5 * S;
  const rInner = rOuter * 0.78;
  const rCrown = rOuter * 0.62;
  const rBtn = rOuter * 0.28;
  const rMount = rOuter * 0.84;
  const mountH = hasConduitMount ? 0.048 * S : 0.018 * S;
  const chassisH = 0.068 * S;
  const chassisTopY = mountH + chassisH;
  const cavityFloorY = mountH + 0.014 * S;
  const pcbTopY = cavityFloorY + 0.008 * S;
  const lidH = 0.056 * S;
  const lidHingeY = chassisTopY;
  const lidHingeZ = -rOuter * 0.92;
  const lidCenterZ = rOuter * 0.92;

  const L = strictLayout({
    S, rOuter, rInner, rCrown, rBtn, rMount, mountH, chassisH, chassisTopY,
    cavityFloorY, pcbTopY, lidH, lidHingeY, lidHingeZ, lidCenterZ,
    smoothness: roleProfile.smoothness
  });

  const matShell = makeMat('mat_alarm_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.35, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_alarm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matConduit = makeMat('mat_alarm_conduit', 'secondary_trim', {
    color: pal.conduit, roughness: 0.72, metalness: 0.14
  });
  const matMetal = makeMat('mat_alarm_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_alarm_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPcb = makeMat('mat_alarm_pcb', 'cloth_accent', {
    color: '#2B6E47', roughness: 0.68, metalness: 0.08
  });
  const matLens = makeMat('mat_alarm_lens', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.56, depthWrite: false
  });
  const matLed = makeMat('mat_alarm_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPowerLed = makeMat('mat_alarm_power_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.12, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 0.95 : 0.30,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.30,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_alarm_shell) matByName.mat_alarm_shell.color.set(p.shell);
    if (matByName.mat_alarm_trim) matByName.mat_alarm_trim.color.set(p.trim);
    if (matByName.mat_alarm_conduit) matByName.mat_alarm_conduit.color.set(p.conduit);
    if (matByName.mat_alarm_metal) matByName.mat_alarm_metal.color.set(p.metal);
    if (matByName.mat_alarm_led) {
      matByName.mat_alarm_led.color.set(lHex);
      setDayEmissive(matByName.mat_alarm_led, lHex, 0.22);
      setNightEmissive(matByName.mat_alarm_led, lHex, 1.45);
    }
    if (matByName.mat_alarm_power_led) {
      setDayEmissive(matByName.mat_alarm_power_led, '#3FB950', 0.30);
      setNightEmissive(matByName.mat_alarm_power_led, '#3FB950', 0.95);
    }
  });

  // 1. Mounting Backplate or Junction Conduit Collar
  if (hasConduitMount) {
    const jboxGeo = makeLatheProfile([
      [0, 0],
      [L.rMount * 0.96, 0],
      [L.rMount, 0.008 * S],
      [L.rMount, L.mountH - 0.008 * S],
      [L.rMount * 0.94, L.mountH],
      [0, L.mountH]
    ], 28);
    const jbox = markNamedPart(makeMesh('alarm_conduit_plinth', jboxGeo, matConduit));
    animGroup.add(jbox);
    jboxGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.036 * S, 0.005 * S, 2, L.smoothness));
    const screwGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const lx = Math.cos(ang) * (L.rMount + 0.008 * S);
      const lz = Math.sin(ang) * (L.rMount + 0.008 * S);
      const lug = makeMesh(`alarm_mount_lug_${i + 1}`, lugGeo, matConduit);
      lug.position.set(lx, 0.009 * S, lz);
      lug.rotation.y = -ang;
      animGroup.add(lug);

      const screw = makeMesh(`alarm_mount_screw_${i + 1}`, screwGeo, matMetal);
      screw.position.set(Math.cos(ang) * (L.rMount + 0.014 * S), 0.020 * S, Math.sin(ang) * (L.rMount + 0.014 * S));
      animGroup.add(screw);
    }
    lugGeo.dispose();
    screwGeo.dispose();

    // Asymmetric side conduit gland + stub on -X
    const glandGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.022 * S, 0.014 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const gland = markNamedPart(makeMesh('alarm_conduit_gland', glandGeo, matMetal));
    gland.rotation.z = Math.PI * 0.5;
    gland.position.set(-(L.rMount - 0.010 * S), L.mountH * 0.52, 0);
    animGroup.add(gland);
    glandGeo.dispose();

    const pipeGeo = makeTaperedTube([
      [-(L.rMount + 0.012 * S), L.mountH * 0.52, 0],
      [-(L.rMount + 0.056 * S), L.mountH * 0.52, 0],
      [-(L.rMount + 0.072 * S), L.mountH * 0.42, 0],
      [-(L.rMount + 0.076 * S), 0.006 * S, 0]
    ], 0.013 * S, 14, 10, { capEnds: true });
    const pipe = makeMesh('alarm_conduit_stub', pipeGeo, matConduit);
    animGroup.add(pipe);
    pipeGeo.dispose();

    // Front tamper-lock clip on +Z
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.022 * S, 0.005 * S, 2, L.smoothness));
    const clip = makeMesh('alarm_tamper_clip', clipGeo, matBrass);
    clip.position.set(0, L.mountH * 0.62, L.rMount + 0.006 * S);
    animGroup.add(clip);
    clipGeo.dispose();
  } else {
    const plateGeo = makeLatheProfile([
      [0, 0],
      [L.rOuter * 0.88, 0],
      [L.rOuter * 0.90, 0.006 * S],
      [L.rOuter * 0.88, L.mountH],
      [0, L.mountH]
    ], 28);
    const plate = markNamedPart(makeMesh('alarm_twist_backplate', plateGeo, matTrim));
    animGroup.add(plate);
    plateGeo.dispose();
  }

  // 2. Main Lower Chassis with True Hollow Interior Optical Bay
  const chassisGeo = makeLatheProfile([
    [0, L.mountH - 0.006 * S],
    [L.rOuter * 0.94, L.mountH - 0.006 * S],
    [L.rOuter, L.mountH + 0.010 * S],
    [L.rOuter, L.chassisTopY - 0.006 * S],
    [L.rOuter * 0.97, L.chassisTopY],
    [L.rInner + 0.010 * S, L.chassisTopY],
    [L.rInner, L.chassisTopY - 0.008 * S],
    [L.rInner, L.cavityFloorY],
    [0, L.cavityFloorY]
  ], 32);
  const chassisMesh = markNamedPart(makeMesh('alarm_lower_chassis', chassisGeo, matShell));
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Dark inner smoke-intake screen band seated around lower chassis perimeter
  const intakeBandGeo = makeLatheProfile([
    [L.rOuter * 0.955, L.mountH + 0.018 * S],
    [L.rOuter * 0.972, L.mountH + 0.020 * S],
    [L.rOuter * 0.972, L.chassisTopY - 0.010 * S],
    [L.rOuter * 0.955, L.chassisTopY - 0.008 * S]
  ], 32);
  const intakeBand = makeMesh('alarm_intake_screen', intakeBandGeo, matTrim);
  animGroup.add(intakeBand);
  intakeBandGeo.dispose();

  // 16 Radial Photoelectric Smoke-Intake Louver Fins
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.chassisH * 0.56, 0.026 * S, 0.003 * S, 1, L.smoothness));
  const finCount = 16;
  for (let i = 0; i < finCount; i++) {
    const ang = (i / finCount) * Math.PI * 2;
    const fin = makeMesh(`alarm_intake_louver_${i + 1}`, finGeo, matShell);
    fin.position.set(
      Math.cos(ang) * (L.rOuter * 0.985),
      L.mountH + L.chassisH * 0.52,
      Math.sin(ang) * (L.rOuter * 0.985)
    );
    fin.rotation.y = -ang + 0.28;
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 3. Internal Photoelectric Electronics Cavity (Visible when lid opens)
  const pcbGeo = makeLatheProfile([
    [0, L.cavityFloorY],
    [L.rInner * 0.93, L.cavityFloorY],
    [L.rInner * 0.93, L.pcbTopY],
    [0, L.pcbTopY]
  ], 24);
  const pcbMesh = markNamedPart(makeMesh('alarm_pcb_board', pcbGeo, matPcb));
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  // Photoelectric Optical Labyrinth Chamber (-X, +Z quadrant)
  const rChamber = L.rInner * 0.34;
  const chamberH = 0.028 * S;
  const chamberGeo = makeLatheProfile([
    [0, L.pcbTopY - 0.002 * S],
    [rChamber, L.pcbTopY - 0.002 * S],
    [rChamber, L.pcbTopY + chamberH],
    [rChamber * 0.84, L.pcbTopY + chamberH],
    [rChamber * 0.84, L.pcbTopY + 0.006 * S],
    [0, L.pcbTopY + 0.006 * S]
  ], 20);
  const chamberMesh = markNamedPart(makeMesh('alarm_optical_chamber', chamberGeo, matTrim));
  chamberMesh.position.set(-L.rInner * 0.24, 0, L.rInner * 0.14);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  // IR Emitter & Photodiode Lenses inside optical labyrinth
  const diodeGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const irEmitter = makeMesh('alarm_ir_emitter', diodeGeo, matLed, false);
  irEmitter.position.set(-L.rInner * 0.24 - rChamber * 0.42, L.pcbTopY + 0.016 * S, L.rInner * 0.14 + rChamber * 0.22);
  const photoDiode = makeMesh('alarm_photodiode_lens', diodeGeo, matLens, false);
  photoDiode.position.set(-L.rInner * 0.24 + rChamber * 0.38, L.pcbTopY + 0.016 * S, L.rInner * 0.14 - rChamber * 0.26);
  animGroup.add(irEmitter, photoDiode);
  diodeGeo.dispose();

  // 9V Backup Battery Bay (+X quadrant)
  const battW = L.rInner * 0.42;
  const battH = 0.026 * S;
  const battD = L.rInner * 0.72;
  const battBodyGeo = makeRoundedBox(battW, battH, battD, 0.005 * S, 2, L.smoothness);
  const battBody = markNamedPart(makeMesh('alarm_battery_cell', battBodyGeo, matTrim));
  battBody.position.set(L.rInner * 0.32, L.pcbTopY + battH * 0.5 - 0.002 * S, -L.rInner * 0.04);
  animGroup.add(battBody);
  battBodyGeo.dispose();

  const battBandGeo = makeRoundedBox(battW + 0.004 * S, battH + 0.002 * S, battD * 0.26, 0.004 * S, 1, L.smoothness);
  const battBand = makeMesh('alarm_battery_cap', battBandGeo, matBrass);
  battBand.position.set(L.rInner * 0.32, L.pcbTopY + battH * 0.5 - 0.002 * S, -L.rInner * 0.04 + battD * 0.32);
  animGroup.add(battBand);
  battBandGeo.dispose();

  const termGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.012 * S, 8);
  for (const [ti, tx] of [[1, -0.014 * S], [2, 0.014 * S]]) {
    const term = makeMesh(`alarm_battery_terminal_${ti}`, termGeo, matMetal);
    term.rotation.x = Math.PI * 0.5;
    term.position.set(L.rInner * 0.32 + tx, L.pcbTopY + battH * 0.5, -L.rInner * 0.04 + battD * 0.52);
    animGroup.add(term);
  }
  termGeo.dispose();

  // Piezo Acoustic Buzzer Disc (-Z quadrant)
  const rPiezo = L.rInner * 0.23;
  const piezoGeo = makeLatheProfile([
    [0, L.pcbTopY - 0.001 * S],
    [rPiezo, L.pcbTopY - 0.001 * S],
    [rPiezo, L.pcbTopY + 0.009 * S],
    [rPiezo * 0.65, L.pcbTopY + 0.012 * S],
    [0, L.pcbTopY + 0.012 * S]
  ], 18);
  const piezoMesh = markNamedPart(makeMesh('alarm_piezo_buzzer', piezoGeo, matBrass));
  piezoMesh.position.set(-L.rInner * 0.14, 0, -L.rInner * 0.44);
  animGroup.add(piezoMesh);
  piezoGeo.dispose();

  // Rear Hinge Knuckle Base (-Z rim)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.022 * S, 0.026 * S, 0.006 * S, 2, L.smoothness));
  const hingeBase = makeMesh('alarm_hinge_knuckle_base', hingeBaseGeo, matMetal);
  hingeBase.position.set(0, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.006 * S);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  // Front Spec Rating Plaque on lower chassis (+Z)
  const specPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.012 * S, 0.003 * S, 1, L.smoothness));
  const specPlaque = markNamedPart(makeMesh('alarm_spec_plaque', specPlaqueGeo, matTrim));
  specPlaque.position.set(0, L.mountH + L.chassisH * 0.52, L.rOuter + 0.002 * S);
  animGroup.add(specPlaque);
  specPlaqueGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_alarm_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PHOTOELECTRIC · 85dB', w * 0.5, h * 0.5, w - 40);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('alarm_spec_label', specPlaque, matSpecDecal, [0.104 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Hinged Upper Dome Cover (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  // Sculpted G2 Dome Cap (hollow underside so it clears interior cavity cleanly)
  const domeGeo = makeLatheProfile([
    [0, 0.016 * S],
    [L.rInner * 0.96, 0.016 * S],
    [L.rInner * 0.98, 0],
    [L.rOuter * 0.99, 0],
    [L.rOuter * 0.98, 0.014 * S],
    [L.rOuter * 0.88, 0.036 * S],
    [L.rCrown * 1.04, L.lidH - 0.005 * S],
    [L.rCrown, L.lidH],
    [0, L.lidH]
  ], 32);
  const domeMesh = markNamedPart(makeMesh('alarm_upper_dome', domeGeo, matShell));
  domeMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(domeMesh);
  domeGeo.dispose();

  // Hinge pin collar on lid rear
  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.082 * S, 10);
  const hingePin = makeMesh('alarm_hinge_pin', hingePinGeo, matMetal);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, 0.004 * S, -0.004 * S);
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  // Brushed Stainless Crown Bezel Collar
  const bezelGeo = new THREE.TorusGeometry(L.rCrown * 0.96, 0.008 * S, 10, 32);
  const bezelMesh = markNamedPart(makeMesh('alarm_crown_bezel', bezelGeo, matMetal));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.lidH - 0.002 * S, L.lidCenterZ);
  lidOffset.add(bezelMesh);
  bezelGeo.dispose();

  // Glowing Status LED Halo Ring (localized <= 10% accent area)
  const rLedRing = L.rOuter * 0.74;
  const ledRingGeo = new THREE.TorusGeometry(rLedRing, 0.0065 * S, 10, 32);
  const ledRing = markNamedPart(makeMesh('alarm_status_led_ring', ledRingGeo, matLed, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.lidH * 0.84, L.lidCenterZ);
  lidOffset.add(ledRing);
  ledRingGeo.dispose();

  // Clear Diffuser Ring over LED Halo
  const diffuserGeo = new THREE.TorusGeometry(rLedRing, 0.0095 * S, 10, 32);
  const diffuserMesh = makeMesh('alarm_led_diffuser', diffuserGeo, matLens, false);
  diffuserMesh.rotation.x = Math.PI * 0.5;
  diffuserMesh.position.set(0, L.lidH * 0.845, L.lidCenterZ);
  lidOffset.add(diffuserMesh);
  diffuserGeo.dispose();

  // Central Tactile TEST / HUSH Button + Circular 512px Canvas Decal
  const btnH = 0.015 * S;
  const btnGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rBtn * 1.04, -0.004 * S],
    [L.rBtn, btnH - 0.004 * S],
    [L.rBtn * 0.92, btnH],
    [0, btnH]
  ], 28);
  const btnMesh = markNamedPart(makeMesh('alarm_test_button', btnGeo, matShell));
  btnMesh.position.set(0, L.lidH, L.lidCenterZ);
  lidOffset.add(btnMesh);
  btnGeo.dispose();

  const matBtnDecal = makeCanvasDecal('mat_alarm_test_btn_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 68px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TEST', w * 0.5, h * 0.41, w * 0.68);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.fillText('HUSH', w * 0.5, h * 0.62, w * 0.64);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.08 });

  const decalDiam = L.rBtn * 1.66;
  mountSurfaceDecal('alarm_test_button_label', btnMesh, matBtnDecal, [decalDiam, decalDiam], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  // Acoustic Siren Grille Slots (6 radial speaker vents on upper shoulder)
  const slotGeo = makeRoundedBox(0.042 * S, 0.008 * S, 0.011 * S, 0.003 * S, 1, L.smoothness);
  const slotAngles = [-0.85, -0.55, -0.25, 0.25, 0.55, 0.85];
  for (let i = 0; i < slotAngles.length; i++) {
    const a = slotAngles[i];
    const rSlot = L.rCrown * 0.72;
    const slot = makeMesh(`alarm_siren_vent_${i + 1}`, slotGeo, matTrim);
    slot.position.set(Math.sin(a) * rSlot, L.lidH - 0.001 * S, L.lidCenterZ - Math.cos(a) * rSlot);
    slot.rotation.y = a;
    lidOffset.add(slot);
  }
  slotGeo.dispose();

  // Dual Front Status Indicator Bezels & Lenses (Power Green + Smoke Alert)
  const indBezelGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.008 * S, 12);
  const indDotGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  for (const [tag, xSign, indMat] of [['power', -1, matPowerLed], ['alert', 1, matLed]]) {
    const ix = xSign * L.rCrown * 0.44;
    const iz = L.lidCenterZ + L.rCrown * 0.64;
    const ib = makeMesh(`alarm_ind_bezel_${tag}`, indBezelGeo, matMetal);
    ib.position.set(ix, L.lidH - 0.001 * S, iz);
    lidOffset.add(ib);

    const idot = makeMesh(`alarm_ind_led_${tag}`, indDotGeo, indMat, false);
    idot.position.set(ix, L.lidH + 0.003 * S, iz);
    lidOffset.add(idot);
  }
  indBezelGeo.dispose();
  indDotGeo.dispose();

  // Front Cover Release Latch Tab (+Z rim of lid)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, L.smoothness));
  const latchMesh = makeMesh('alarm_cover_latch', latchGeo, matMetal);
  latchMesh.position.set(0, 0.008 * S, L.lidCenterZ + L.rOuter * 0.96);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 5. Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + btnH + 0.004 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_smoke_alarm_body',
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