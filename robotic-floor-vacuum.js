// Asset: robotic_floor_vacuum | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'robotic_floor_vacuum',
  name: 'Robotic Floor Vacuum',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'smart_appliance', 'rotary_scanner', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'product', 'robot', 'vacuum', 'smart_home', 'appliance', 'saas'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout anchor above the robotic floor vacuum showcase',
    top_stack: 'Top deck accessory or status indicator mount'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_white',
      options: ['arctic_white', 'obsidian_pro', 'champagne_rose']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.25,
      max: 0.36,
      step: 0.01
    },
    hasChargingDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLidarTurret: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arctic Pro with Dock',
      values: { colorway: 'arctic_white', accentColor: '', bodyRadius: 0.30, hasChargingDock: true, hasLidarTurret: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Obsidian Puck',
      values: { colorway: 'obsidian_pro', accentColor: '', bodyRadius: 0.25, hasChargingDock: false, hasLidarTurret: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Champagne Station',
      values: { colorway: 'champagne_rose', accentColor: '', bodyRadius: 0.36, hasChargingDock: true, hasLidarTurret: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night LiDAR Patrol',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyRadius: 0.31, hasChargingDock: true, hasLidarTurret: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone LiDAR Unit',
      values: { colorway: 'arctic_white', accentColor: '#FF9E2C', bodyRadius: 0.32, hasChargingDock: false, hasLidarTurret: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'smart_air_purifier',
    'cordless_stick_vacuum',
    'smart_thermostat_hub',
    'wireless_charging_dock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_white', 'obsidian_pro', 'champagne_rose'], 'arctic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyRadius = clamp(options.bodyRadius, 0.25, 0.36, 0.30);
  const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
  const hasLidarTurret = options.hasLidarTurret !== undefined ? Boolean(options.hasLidarTurret) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyRadius, hasChargingDock, hasLidarTurret, nightMode, scale: S
  });

  const PALETTES = {
    arctic_white:   { shell: '#EEF2F6', trim: '#282E38', metal: '#B8C4D0', bristle: '#3B4654', glass: '#5FA8D3', glow: '#00E5FF' },
    obsidian_pro:   { shell: '#2C323C', trim: '#181C22', metal: '#8F9AA8', bristle: '#3B8C5A', glass: '#4A89B8', glow: '#3FB950' },
    champagne_rose: { shell: '#E8DDD5', trim: '#38302E', metal: '#D4A24C', bristle: '#6E5A4F', glass: '#7FA8C4', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rBody = bodyRadius * S;
  const clearanceY = 0.018 * S;
  const skirtH = 0.030 * S;
  const bodyH = 0.118 * S;
  const topDeckY = clearanceY + bodyH;
  const rTurret = rBody * 0.30;
  const turretH = 0.056 * S;
  const turretZ = -rBody * 0.16;
  const rWheel = 0.044 * S;
  const wheelW = 0.028 * S;
  const rCaster = 0.018 * S;
  const rBrushHub = 0.022 * S;
  const dockW = rBody * 1.36;
  const dockH = 0.62 * S;
  const dockD = 0.28 * S;
  const dockZ = -(rBody + dockD * 0.5 + 0.024 * S);
  const labelY = (hasChargingDock ? dockH : (topDeckY + (hasLidarTurret ? turretH : 0.02 * S))) + 0.14 * S;

  const L = strictLayout({
    S, rBody, clearanceY, skirtH, bodyH, topDeckY,
    rTurret, turretH, turretZ, rWheel, wheelW, rCaster, rBrushHub,
    dockW, dockH, dockD, dockZ, labelY,
    hasChargingDock, hasLidarTurret
  });

  const matShell = makeMat('mat_vac_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.30, metalness: 0.06,
    hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.16
  });
  const matTrim = makeMat('mat_vac_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBristle = makeMat('mat_vac_bristle', 'cloth_accent', {
    color: pal.bristle, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_vac_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vac_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vac_shell) matByName.mat_vac_shell.color.set(p.shell);
    if (matByName.mat_vac_trim) matByName.mat_vac_trim.color.set(p.trim);
    if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.metal);
    if (matByName.mat_vac_bristle) matByName.mat_vac_bristle.color.set(p.bristle);
    if (matByName.mat_vac_glass) matByName.mat_vac_glass.color.set(p.glass);
    if (matByName.mat_vac_glow) {
      matByName.mat_vac_glow.color.set(g);
      setDayEmissive(matByName.mat_vac_glow, g, 0.38);
      setNightEmissive(matByName.mat_vac_glow, g, 1.55);
    }
    if (matByName.mat_vac_top_ui) {
      setDayEmissive(matByName.mat_vac_top_ui, g, 0.25);
      setNightEmissive(matByName.mat_vac_top_ui, g, 1.20);
    }
    if (matByName.mat_dock_display) {
      setDayEmissive(matByName.mat_dock_display, g, 0.30);
      setNightEmissive(matByName.mat_dock_display, g, 1.35);
    }
  });

  // 1. Primary Vacuum Puck Chassis & Lower Skirt
  const chassisGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.90, 0],
    [L.rBody * 0.985, 0.014 * S],
    [L.rBody, L.bodyH * 0.28],
    [L.rBody, L.bodyH * 0.78],
    [L.rBody * 0.975, L.bodyH * 0.94],
    [L.rBody * 0.92, L.bodyH],
    [0, L.bodyH]
  ], 32);
  const chassisMesh = markNamedPart(makeMesh('vac_chassis_body', chassisGeo, matShell));
  chassisMesh.position.set(0, L.clearanceY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.88, 0],
    [L.rBody * 0.96, 0.008 * S],
    [L.rBody * 0.96, L.skirtH],
    [0, L.skirtH]
  ], 28);
  const skirtMesh = makeMesh('vac_lower_skirt', skirtGeo, matTrim);
  skirtMesh.position.set(0, L.clearanceY - 0.006 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // Top metallic accent trim ring
  const topRingGeo = new THREE.TorusGeometry(L.rBody * 0.89, 0.011 * S, 10, 32);
  const topRing = markNamedPart(makeMesh('vac_top_trim_ring', topRingGeo, matMetal));
  topRing.rotation.x = Math.PI / 2;
  topRing.position.set(0, L.topDeckY - 0.004 * S, 0);
  animGroup.add(topRing);
  topRingGeo.dispose();

  // Front wrap-around protective bumper strip (+Z)
  const bumperPts = [];
  for (let i = 0; i <= 14; i++) {
    const ang = -Math.PI * 0.44 + (i / 14) * Math.PI * 0.88;
    bumperPts.push([Math.sin(ang) * (L.rBody + 0.007 * S), L.clearanceY + L.bodyH * 0.42, Math.cos(ang) * (L.rBody + 0.007 * S)]);
  }
  const bumperGeo = makeTaperedTube(bumperPts, 0.018 * S, 24, 10, {
    profile: 'd_trim', aspect: 1.85, normalHint: [0, 1, 0]
  });
  const bumperMesh = markNamedPart(makeMesh('vac_front_bumper', bumperGeo, matTrim));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // Front recessed optical obstacle sensor bay (+Z)
  const sensorBayGeo = makeRecessedPanel(L.rBody * 0.62, L.bodyH * 0.42, 0.036 * S, 0.014 * S, 0.020 * S, 0.005 * S);
  const sensorBay = markNamedPart(makeMesh('vac_front_sensor_bay', sensorBayGeo, matTrim));
  sensorBay.position.set(0, L.clearanceY + L.bodyH * 0.44, L.rBody - 0.002 * S);
  animGroup.add(sensorBay);
  sensorBayGeo.dispose();

  const sensorGlassGeo = makeRoundedBox(L.rBody * 0.50, L.bodyH * 0.28, 0.012 * S, 0.004 * S, 2, 2.4);
  const sensorGlass = makeMesh('vac_front_sensor_glass', sensorGlassGeo, matGlass, false);
  sensorGlass.position.set(0, L.clearanceY + L.bodyH * 0.44, L.rBody + 0.012 * S);
  animGroup.add(sensorGlass);
  sensorGlassGeo.dispose();

  const irDiodeGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const diode = makeMesh(`vac_ir_emitter_${sx > 0 ? 'l' : 'r'}`, irDiodeGeo, matGlow, false);
    diode.position.set(sx * L.rBody * 0.14, L.clearanceY + L.bodyH * 0.44, L.rBody + 0.005 * S);
    animGroup.add(diode);
  }
  irDiodeGeo.dispose();

  // Rear dustbin exhaust louver bay, release latch & brass charge contacts (-Z)
  const rearBayGeo = makeRecessedPanel(L.rBody * 0.66, L.bodyH * 0.48, 0.036 * S, 0.014 * S, 0.020 * S, 0.005 * S);
  const rearBay = markNamedPart(makeMesh('vac_rear_exhaust_bay', rearBayGeo, matTrim));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.clearanceY + L.bodyH * 0.48, -L.rBody + 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.5));
  const rearLatch = makeMesh('vac_dustbin_latch', latchGeo, matMetal);
  rearLatch.position.set(0, L.topDeckY - 0.016 * S, -L.rBody * 0.94);
  animGroup.add(rearLatch);
  latchGeo.dispose();

  const padGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`vac_charge_contact_${sx > 0 ? 'l' : 'r'}`, padGeo, matMetal);
    pad.position.set(sx * 0.058 * S, L.clearanceY + 0.026 * S, -L.rBody - 0.002 * S);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // Top Control Pad & Circular UI Decal (+Y)
  const uiPodGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.008 * S], [0.066 * S, 0.014 * S], [0, 0.014 * S]
  ], 24);
  const uiPod = markNamedPart(makeMesh('vac_top_control_pod', uiPodGeo, matMetal));
  uiPod.position.set(0, L.topDeckY - 0.004 * S, L.rBody * 0.44);
  animGroup.add(uiPod);
  uiPodGeo.dispose();

  const matTopUi = makeCanvasDecal('mat_vac_top_ui', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#141922';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, -Math.PI * 0.72, Math.PI * 0.72);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.16, -Math.PI * 0.35, Math.PI * 1.35);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.24);
    ctx2d.lineTo(cx, cy - w * 0.04);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUTO', cx, cy + w * 0.30, w * 0.52);
  }, {
    size: 256, clipCircle: true, roughness: 0.22, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
  });
  mountSurfaceDecal('vac_top_ui_decal', uiPod, matTopUi, [0.118 * S, 0.118 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Core Pivot: Glowing Top Status Halo
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topDeckY + 0.008 * S, L.rBody * 0.44], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ledRingGeo = new THREE.TorusGeometry(0.072 * S, 0.006 * S, 8, 28);
  const ledRing = makeMesh('vac_status_led_ring', ledRingGeo, matGlow, false);
  ledRing.rotation.x = Math.PI / 2;
  corePivot.add(ledRing);
  ledRingGeo.dispose();

  // 2. LiDAR Turret (hasLidarTurret) OR Low-Profile Flush Optical Disc
  if (L.hasLidarTurret) {
    const turretBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rTurret * 1.12, 0],
      [L.rTurret * 1.06, 0.016 * S],
      [L.rTurret * 0.72, 0.016 * S],
      [0, 0.016 * S]
    ], 24);
    const turretBase = markNamedPart(makeMesh('vac_lidar_base', turretBaseGeo, matTrim));
    turretBase.position.set(0, L.topDeckY - 0.006 * S, L.turretZ);
    animGroup.add(turretBase);
    turretBaseGeo.dispose();

    const turretCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rTurret * 1.04, 0],
      [L.rTurret * 1.04, 0.014 * S],
      [L.rTurret * 0.94, 0.022 * S],
      [0, 0.022 * S]
    ], 24));
    const turretCap = markNamedPart(makeMesh('vac_lidar_cap', turretCapGeo, matShell));
    turretCap.position.set(0, L.topDeckY + L.turretH - 0.022 * S, L.turretZ);
    animGroup.add(turretCap);
    turretCapGeo.dispose();

    const capMedalGeo = makeLatheProfile([
      [0, 0], [L.rTurret * 0.62, 0], [L.rTurret * 0.58, 0.006 * S], [0, 0.006 * S]
    ], 20);
    const capMedal = makeMesh('vac_lidar_cap_medal', capMedalGeo, matMetal);
    capMedal.position.set(0, L.topDeckY + L.turretH - 0.002 * S, L.turretZ);
    animGroup.add(capMedal);
    capMedalGeo.dispose();

    // 3 structural struts bridging base to cap around the glass viewing window
    const strutGeo = makeRoundedBox(0.012 * S, L.turretH * 0.78, 0.014 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const strut = makeMesh(`vac_lidar_post_${i + 1}`, strutGeo, matTrim);
      strut.position.set(Math.sin(ang) * L.rTurret * 0.94, L.topDeckY + L.turretH * 0.44, L.turretZ + Math.cos(ang) * L.rTurret * 0.94);
      strut.rotation.y = ang;
      animGroup.add(strut);
    }
    strutGeo.dispose();

    const lidarGlassGeo = new THREE.CylinderGeometry(L.rTurret * 0.92, L.rTurret * 0.92, L.turretH * 0.56, 24, 1, true);
    const lidarGlass = makeMesh('vac_lidar_window', lidarGlassGeo, matGlass, false);
    lidarGlass.position.set(0, L.topDeckY + L.turretH * 0.42, L.turretZ);
    animGroup.add(lidarGlass);
    lidarGlassGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.topDeckY + L.turretH * 0.42, L.turretZ], {
      role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
      [0, -0.014 * S], [L.rTurret * 0.58, -0.014 * S], [L.rTurret * 0.58, 0.014 * S], [0, 0.014 * S]
    ], 18);
    rotorPivot.add(makeMesh('vac_lidar_rotor_hub', rotorHubGeo, matMetal));
    rotorHubGeo.dispose();

    const lensGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 10);
    for (const sz of [-1, 1]) {
      const lens = makeMesh(`vac_lidar_lens_${sz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(0, 0, sz * L.rTurret * 0.56);
      rotorPivot.add(lens);
    }
    lensGeo.dispose();
  } else {
    const flushDiscGeo = makeLatheProfile([
      [0, 0], [L.rTurret * 1.05, 0], [L.rTurret * 0.98, 0.014 * S], [0, 0.014 * S]
    ], 24);
    const flushDisc = markNamedPart(makeMesh('vac_flush_sensor_disc', flushDiscGeo, matMetal));
    flushDisc.position.set(0, L.topDeckY - 0.004 * S, L.turretZ);
    animGroup.add(flushDisc);
    flushDiscGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.topDeckY + 0.010 * S, L.turretZ], {
      role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const optRingGeo = new THREE.TorusGeometry(L.rTurret * 0.52, 0.005 * S, 8, 20);
    const optRing = makeMesh('vac_flush_optic_ring', optRingGeo, matGlow, false);
    optRing.rotation.x = Math.PI / 2;
    rotorPivot.add(optRing);
    optRingGeo.dispose();
  }

  // 3. Underside Drive Wheels, Front Caster, Mop Pad & Spinning Side Brushes
  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5], [L.rWheel * 0.85, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.85, L.wheelW * 0.5], [0, L.wheelW * 0.5]
  ], 18);
  const wheelHubGeo = new THREE.CylinderGeometry(L.rWheel * 0.48, L.rWheel * 0.48, L.wheelW + 0.006 * S, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wMesh = makeMesh(`vac_drive_wheel_${tag}`, wheelGeo, matTrim);
    wMesh.rotation.z = Math.PI / 2;
    wMesh.position.set(sx * L.rBody * 0.66, L.rWheel, -0.02 * S);
    animGroup.add(wMesh);

    const hMesh = makeMesh(`vac_wheel_hub_${tag}`, wheelHubGeo, matMetal);
    hMesh.rotation.z = Math.PI / 2;
    hMesh.position.set(sx * L.rBody * 0.66, L.rWheel, -0.02 * S);
    animGroup.add(hMesh);
  }
  wheelGeo.dispose();
  wheelHubGeo.dispose();

  const casterGeo = new THREE.SphereGeometry(L.rCaster, 12, 10);
  const caster = makeMesh('vac_front_caster', casterGeo, matTrim);
  caster.position.set(0, L.rCaster, L.rBody * 0.68);
  animGroup.add(caster);
  casterGeo.dispose();

  const mopGeo = makeRoundedBox(L.rBody * 1.08, 0.012 * S, L.rBody * 0.48, 0.005 * S, 2, 2.4);
  const mopPad = makeMesh('vac_rear_mop_pad', mopGeo, matBristle);
  mopPad.position.set(0, 0.008 * S, -L.rBody * 0.42);
  animGroup.add(mopPad);
  mopGeo.dispose();

  const brushHubGeo = makeLatheProfile([
    [0, 0], [L.rBrushHub, 0], [L.rBrushHub * 0.85, 0.014 * S], [0, 0.014 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const brushPivot = markNamedPart(mountPivotAtLocal(`brush_${tag}_pivot`, animGroup, [
      sx * L.rBody * 0.62, 0.012 * S, L.rBody * 0.56
    ], {
      role: 'rotary_brush', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      idleMotion: { spinRpm: sx > 0 ? 90 : -90, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    brushPivot.add(makeMesh(`vac_brush_hub_${tag}`, brushHubGeo, matMetal));
    for (let b = 0; b < 3; b++) {
      const ang = (b / 3) * Math.PI * 2 + (sx > 0 ? 0.3 : -0.3);
      const armLen = L.rBody * 0.42;
      const armGeo = makeTaperedTube([
        [0, 0.004 * S, 0],
        [Math.cos(ang) * armLen * 0.55, 0.002 * S, Math.sin(ang) * armLen * 0.55],
        [Math.cos(ang + sx * 0.22) * armLen, 0.001 * S, Math.sin(ang + sx * 0.22) * armLen]
      ], [0.007 * S, 0.006 * S, 0.003 * S], 8, 6, { profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] });
      brushPivot.add(makeMesh(`vac_brush_arm_${tag}_${b + 1}`, armGeo, matBristle));
      armGeo.dispose();
    }
  }
  brushHubGeo.dispose();

  // 4. Optional Auto-Empty Charging Dock Station (hasChargingDock)
  if (L.hasChargingDock) {
    const dockBaseGeo = makeRoundedBox(L.dockW + 0.05 * S, 0.044 * S, L.dockD + 0.06 * S, 0.016 * S, 3, roleProfile.smoothness);
    const dockBase = markNamedPart(makeMesh('dock_base_plinth', dockBaseGeo, matTrim));
    dockBase.position.set(0, 0.022 * S, L.dockZ + 0.01 * S);
    animGroup.add(dockBase);
    dockBaseGeo.dispose();

    const dockFootGeo = makeRoundedBox(0.055 * S, 0.016 * S, 0.055 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const dFoot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, dockFootGeo, matMetal);
        dFoot.position.set(sx * (L.dockW * 0.42), 0.008 * S, L.dockZ + 0.01 * S + sz * (L.dockD * 0.42));
        animGroup.add(dFoot);
      }
    }
    dockFootGeo.dispose();

    const towerGeo = makeRoundedBox(L.dockW, L.dockH - 0.04 * S, L.dockD, 0.048 * S, 3, roleProfile.smoothness, 0.94);
    const dockTower = markNamedPart(makeMesh('dock_tower_body', towerGeo, matShell));
    dockTower.position.set(0, 0.04 * S + (L.dockH - 0.04 * S) * 0.5, L.dockZ);
    animGroup.add(dockTower);
    towerGeo.dispose();

    const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW * 0.93, 0.028 * S, L.dockD * 0.93, 0.014 * S, 2, 2.5));
    const dockLid = markNamedPart(makeMesh('dock_top_lid', lidCapGeo, matMetal));
    dockLid.position.set(0, L.dockH + 0.004 * S, L.dockZ);
    animGroup.add(dockLid);
    lidCapGeo.dispose();

    // Front recessed intake & vertical LED level bar (+Z)
    const intakeBayGeo = makeRecessedPanel(L.dockW * 0.66, 0.14 * S, 0.036 * S, 0.018 * S, 0.022 * S, 0.006 * S);
    const intakeBay = makeMesh('dock_intake_bay', intakeBayGeo, matTrim);
    intakeBay.position.set(0, 0.11 * S, L.dockZ + L.dockD * 0.5 - 0.004 * S);
    animGroup.add(intakeBay);
    intakeBayGeo.dispose();

    const dockLedGeo = makeRoundedBox(0.016 * S, L.dockH * 0.34, 0.014 * S, 0.005 * S, 2, 2.4);
    const dockLed = makeMesh('dock_status_bar', dockLedGeo, matGlow, false);
    dockLed.position.set(0, L.dockH * 0.54, L.dockZ + L.dockD * 0.5 - 0.004 * S);
    animGroup.add(dockLed);
    dockLedGeo.dispose();

    // Front telemetry plaque mounted cleanly via mountOnBounds + mountSurfaceDecal
    const plaqueGeo = makeRoundedBox(L.dockW * 0.68, 0.095 * S, 0.026 * S, 0.008 * S, 2, 2.5);
    const dockPlaque = markNamedPart(makeMesh('dock_telemetry_bezel', plaqueGeo, matTrim));
    mountOnBounds(dockPlaque, dockTower, '+z', 0.008 * S, [0, L.dockH * 0.30, 0], animGroup);
    plaqueGeo.dispose();

    const matDockDisplay = makeCanvasDecal('mat_dock_display', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#11161F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('100% READY', 32, h * 0.46, w * 0.60);
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(32, h * 0.64, w * 0.56, 20);
      ctx2d.fillStyle = '#3A4352';
      ctx2d.fillRect(32 + w * 0.58, h * 0.64, w * 0.28, 20);
    }, {
      width: 512, height: 160, transparent: false, roughness: 0.16, metalness: 0.10,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('dock_telemetry_screen', dockPlaque, matDockDisplay, [L.dockW * 0.58, 0.072 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear cooling vent & cord wrap bay (-Z back-3/4 polish)
    const rearVentGeo = makeRecessedPanel(L.dockW * 0.64, L.dockH * 0.42, 0.036 * S, 0.018 * S, 0.022 * S, 0.006 * S);
    const rearVent = makeMesh('dock_rear_vent', rearVentGeo, matTrim);
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.dockH * 0.48, L.dockZ - L.dockD * 0.5 + 0.006 * S);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    const cordHubGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.052 * S, 0.016 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const cordHub = makeMesh('dock_rear_cord_wrap', cordHubGeo, matMetal);
    cordHub.rotation.x = -Math.PI / 2;
    cordHub.position.set(0, L.dockH * 0.22, L.dockZ - L.dockD * 0.5 - 0.002 * S);
    animGroup.add(cordHub);
    cordHubGeo.dispose();

    addAutoCollider(dockTower, {
      name: 'col_dock_tower', type: 'box', parentNode: animGroup, layer: 'prop'
    });
  }

  addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY + (L.hasLidarTurret ? L.turretH : 0.012 * S), L.turretZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_vacuum_body', type: 'box', parentNode: animGroup, layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}