// Asset: smart_auto_vacuum | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Smart Auto Vacuum & Auto-Empty Charging Station (web3d_showcase / handheld_showcase)

export const meta = {
  id: 'smart_auto_vacuum',
  name: 'Smart Auto Vacuum',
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
  affordances: ['web3d_showcase', 'openable_container', 'customizable_colorway', 'floor_appliance'],
  sceneTags: ['vacuum', 'robot', 'smart_home', 'appliance', 'ecommerce', 'product', 'tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above primary showcase silhouette for floating UI spec tags or status badges',
    top_stack: 'Top center of vacuum dustbin lid for lightweight status indicators or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pearl_ceramic',
      options: ['pearl_ceramic', 'obsidian_pro', 'sage_nordic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.54,
      max: 0.72,
      step: 0.02
    },
    hasChargingDock: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pearl Ceramic + Dock',
      values: { colorway: 'pearl_ceramic', accentColor: '', bodyDiameter: 0.62, hasChargingDock: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standalone Bot',
      values: { colorway: 'sage_nordic', accentColor: '', bodyDiameter: 0.54, hasChargingDock: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Obsidian Pro Station',
      values: { colorway: 'obsidian_pro', accentColor: '', bodyDiameter: 0.72, hasChargingDock: true, openAmount: 0.5, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Patrol LiDAR',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', bodyDiameter: 0.64, hasChargingDock: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Filter Inspection',
      values: { colorway: 'pearl_ceramic', accentColor: '#FF9E2C', bodyDiameter: 0.68, hasChargingDock: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'smart_air_purifier',
    'cordless_stick_vacuum',
    'smart_home_hub_speaker',
    'robotic_window_cleaner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pearl_ceramic', 'obsidian_pro', 'sage_nordic'], 'pearl_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyDiameter = clamp(options.bodyDiameter, 0.54, 0.72, 0.62);
  const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyDiameter, hasChargingDock, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    pearl_ceramic: {
      shell: '#EFF3F8',
      bumper: '#2B313B',
      metal: '#C2CCD6',
      darkMetal: '#39414E',
      brush: '#2F6FD6',
      glow: '#00E5FF',
      dockBody: '#E4EBF2'
    },
    obsidian_pro: {
      shell: '#2A303A',
      bumper: '#1B1F26',
      metal: '#D4A24C',
      darkMetal: '#485160',
      brush: '#E68A2E',
      glow: '#FF9E2C',
      dockBody: '#222730'
    },
    sage_nordic: {
      shell: '#CBD8CE',
      bumper: '#343C38',
      metal: '#B8C4BC',
      darkMetal: '#46524C',
      brush: '#3B8C5A',
      glow: '#3FB950',
      dockBody: '#DFE8E1'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pearl_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const rBody = bodyDiameter * 0.5 * S;
  const groundClear = 0.024 * S;
  const bodyH = 0.122 * S;
  const bodyTopY = groundClear + bodyH;
  const rTurret = rBody * 0.27;
  const turretH = 0.056 * S;
  const turretZ = -rBody * 0.30;
  const lidHingeZ = rBody * 0.02;
  const lidDepth = rBody * 0.78;
  const lidWidth = rBody * 1.18;
  const lidThick = 0.022 * S;
  const rWheel = 0.044 * S;
  const rCaster = 0.016 * S;
  const dockW = rBody * 1.24;
  const dockH = 0.72 * S;
  const dockD = 0.34 * S;
  const dockGap = 0.022 * S;
  const dockCenterZ = -rBody - dockGap - dockD * 0.5;
  const rampH = 0.014 * S;

  const L = strictLayout({
    S, rBody, groundClear, bodyH, bodyTopY,
    rTurret, turretH, turretZ,
    lidHingeZ, lidDepth, lidWidth, lidThick,
    rWheel, rCaster,
    dockW, dockH, dockD, dockGap, dockCenterZ, rampH
  });

  const matShell = makeMat('mat_vac_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.62, hdrClearcoatRoughness: 0.16
  });
  const matDock = makeMat('mat_dock_shell', 'primary_surface', {
    color: pal.dockBody, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22
  });
  const matBumper = makeMat('mat_vac_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_vac_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrush = makeMat('mat_vac_brush', 'cloth_accent', {
    color: pal.brush, roughness: 0.72, metalness: 0.02
  });
  const matGlass = makeMat('mat_vac_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.50, depthWrite: false
  });
  const matGlow = makeMat('mat_vac_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pearl_ceramic;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vac_shell) matByName.mat_vac_shell.color.set(p.shell);
    if (matByName.mat_dock_shell) matByName.mat_dock_shell.color.set(p.dockBody);
    if (matByName.mat_vac_bumper) matByName.mat_vac_bumper.color.set(p.bumper);
    if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.metal);
    if (matByName.mat_vac_dark_metal) matByName.mat_vac_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_vac_brush) matByName.mat_vac_brush.color.set(p.brush);
    if (matByName.mat_vac_glow) {
      matByName.mat_vac_glow.color.set(g);
      setDayEmissive(matByName.mat_vac_glow, g, 0.28);
      setNightEmissive(matByName.mat_vac_glow, g, 1.45);
    }
  });

  const vacColliderNodes = [];

  const bodyProfile = [
    [0, 0],
    [L.rBody * 0.86, 0],
    [L.rBody * 0.96, L.bodyH * 0.14],
    [L.rBody, L.bodyH * 0.34],
    [L.rBody, L.bodyH * 0.78],
    [L.rBody * 0.96, L.bodyH * 0.93],
    [L.rBody * 0.88, L.bodyH],
    [0, L.bodyH]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 36);
  const bodyMesh = markNamedPart(makeMesh('vacuum_chassis_disc', bodyGeo, matShell));
  bodyMesh.position.set(0, L.groundClear, 0);
  animGroup.add(bodyMesh);
  vacColliderNodes.push(bodyMesh);
  bodyGeo.dispose();

  const lowerSkirtProfile = [
    [0, 0],
    [L.rBody * 0.88, 0],
    [L.rBody * 0.97, L.bodyH * 0.14],
    [L.rBody * 1.006, L.bodyH * 0.30],
    [L.rBody * 1.006, L.bodyH * 0.42],
    [L.rBody * 0.92, L.bodyH * 0.42],
    [0, L.bodyH * 0.42]
  ];
  const skirtGeo = makeLatheProfile(lowerSkirtProfile, 36);
  const skirtMesh = makeMesh('vacuum_lower_skirt', skirtGeo, matBumper);
  skirtMesh.position.set(0, L.groundClear - 0.002 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rBody * 0.945, 0.009 * S, 10, 36);
  const rimMesh = makeMesh('vacuum_top_bezel_ring', rimGeo, matMetal);
  rimMesh.rotation.x = Math.PI / 2;
  rimMesh.position.set(0, L.bodyTopY - 0.004 * S, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const bumperPts = [];
  for (let i = 0; i <= 16; i++) {
    const ang = -Math.PI * 0.44 + (Math.PI * 0.88) * (i / 16);
    bumperPts.push([Math.sin(ang) * (L.rBody + 0.011 * S), L.groundClear + L.bodyH * 0.46, Math.cos(ang) * (L.rBody + 0.011 * S)]);
  }
  const bumperGeo = makeTaperedTube(bumperPts, 0.022 * S, 24, 10, {
    profile: 'rect', aspect: 1.95, normalHint: [0, 1, 0], capEnds: true
  });
  const bumperMesh = markNamedPart(makeMesh('vacuum_front_bumper', bumperGeo, matBumper));
  animGroup.add(bumperMesh);
  vacColliderNodes.push(bumperMesh);
  bumperGeo.dispose();

  const irBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.14 * S, 0.044 * S, 0.028 * S, 0.008 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' }));
  const irBezel = markNamedPart(makeMesh('vacuum_ir_sensor_bezel', irBezelGeo, matDarkMetal));
  irBezel.position.set(0, L.groundClear + L.bodyH * 0.46, L.rBody + 0.018 * S);
  animGroup.add(irBezel);
  irBezelGeo.dispose();

  const irGlassGeo = makeRoundedBox(0.118 * S, 0.026 * S, 0.010 * S, 0.004 * S, 2, 2.4);
  const irGlass = makeMesh('vacuum_ir_sensor_lens', irGlassGeo, matGlass, false);
  irGlass.position.set(0, L.groundClear + L.bodyH * 0.46, L.rBody + 0.028 * S);
  animGroup.add(irGlass);
  irGlassGeo.dispose();

  const irDiodeGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const diode = makeMesh(`vacuum_ir_diode_${sx > 0 ? 'l' : 'r'}`, irDiodeGeo, matGlow, false);
    diode.position.set(sx * 0.036 * S, L.groundClear + L.bodyH * 0.46, L.rBody + 0.020 * S);
    animGroup.add(diode);
  }
  irDiodeGeo.dispose();

  const rearExhaustGeo = makeRecessedPanel(0.15 * S, 0.046 * S, 0.032 * S, 0.010 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const rearExhaust = makeMesh('vacuum_rear_exhaust_bay', rearExhaustGeo, matDarkMetal);
  rearExhaust.position.set(0, L.groundClear + L.bodyH * 0.44, -L.rBody + 0.006 * S);
  animGroup.add(rearExhaust);
  rearExhaustGeo.dispose();

  const contactGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`vacuum_charge_pad_${sx > 0 ? 'l' : 'r'}`, contactGeo, matMetal);
    pad.position.set(sx * 0.056 * S, L.groundClear + L.bodyH * 0.44, -L.rBody - 0.002 * S);
    animGroup.add(pad);
  }
  contactGeo.dispose();

  const bayW = L.lidWidth * 0.78;
  const bayD = L.lidDepth * 0.76;
  const bayH = 0.048 * S;
  const bayZ = L.lidHingeZ + L.lidDepth * 0.46;
  const dustBayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.018 * S, bayH * 0.74, 0.006 * S, { upAxis: '+y' });
  const dustBay = markNamedPart(makeMesh('vacuum_dustbin_bay', dustBayGeo, matDarkMetal));
  dustBay.position.set(0, L.bodyTopY - bayH * 0.5 + 0.004 * S, bayZ);
  animGroup.add(dustBay);
  dustBayGeo.dispose();

  const binCassetteGeo = makeRoundedBox(bayW * 0.78, bayH * 0.56, bayD * 0.74, 0.008 * S, 2, 2.4);
  const binCassette = makeMesh('vacuum_dustbin_cassette', binCassetteGeo, matGlass, false);
  binCassette.position.set(0, L.bodyTopY - bayH * 0.34, bayZ);
  animGroup.add(binCassette);
  binCassetteGeo.dispose();

  const hepaGeo = bakeConvexEdgeHighlight(makeRoundedBox(bayW * 0.54, 0.016 * S, bayD * 0.34, 0.004 * S, 1, 2.6));
  const hepaFilter = makeMesh('vacuum_hepa_filter', hepaGeo, matBrush);
  hepaFilter.position.set(0, L.bodyTopY - bayH * 0.14, bayZ - bayD * 0.12);
  animGroup.add(hepaFilter);
  hepaGeo.dispose();

  const pullHandleGeo = makeRoundedBox(0.072 * S, 0.010 * S, 0.016 * S, 0.004 * S, 2, 2.6);
  const pullHandle = makeMesh('vacuum_bin_pull_tab', pullHandleGeo, matMetal);
  pullHandle.position.set(0, L.bodyTopY - bayH * 0.06, bayZ + bayD * 0.24);
  animGroup.add(pullHandle);
  pullHandleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bodyTopY + 0.004 * S, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const lidPts = [];
  const lidHalfW = L.lidWidth * 0.5;
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = -Math.PI * 0.5 + Math.PI * t;
    const x = Math.sin(ang) * lidHalfW;
    const z = Math.cos(ang) * L.lidDepth;
    lidPts.push([x, z]);
  }
  const lidGeo = makeBeveledExtrude(lidPts, L.lidThick, 0.006 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const lidMesh = markNamedPart(makeMesh('vacuum_dustbin_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidThick * 0.5 + 0.002 * S, 0);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBtnRingGeo = new THREE.TorusGeometry(0.056 * S, 0.006 * S, 8, 24);
  const lidBtnRing = makeMesh('vacuum_power_ring', lidBtnRingGeo, matGlow, false);
  lidBtnRing.rotation.x = Math.PI / 2;
  lidBtnRing.position.set(0, L.lidThick + 0.005 * S, L.lidDepth * 0.52);
  lidOffset.add(lidBtnRing);
  lidBtnRingGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_vac_status_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#141922';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, -Math.PI * 0.75, Math.PI * 0.65);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AUTO', cx, cy - 16, w * 0.62);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('98%', cx, cy + 34, w * 0.56);
  }, {
    size: 256, clipCircle: true, roughness: 0.22, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
  });
  mountSurfaceDecal('vacuum_lid_dial', lidMesh, matDialDecal, [0.095 * S, 0.095 * S], {
    face: '+y', shape: 'circle', offsetUV: [0, -L.lidDepth * 0.14], surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  const turretBaseY = L.bodyTopY - 0.006 * S;
  const turretCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rTurret * 1.12, 0],
    [L.rTurret * 1.05, 0.016 * S],
    [L.rTurret * 0.96, 0.020 * S],
    [0, 0.020 * S]
  ], 28);
  const turretCollar = markNamedPart(makeMesh('vacuum_lidar_collar', turretCollarGeo, matDarkMetal));
  turretCollar.position.set(0, turretBaseY, L.turretZ);
  animGroup.add(turretCollar);
  vacColliderNodes.push(turretCollar);
  turretCollarGeo.dispose();

  const lidarGlassGeo = new THREE.CylinderGeometry(L.rTurret * 0.92, L.rTurret * 0.94, L.turretH * 0.56, 24, 1, true);
  const lidarGlass = makeMesh('vacuum_lidar_window', lidarGlassGeo, matGlass, false);
  lidarGlass.position.set(0, turretBaseY + 0.018 * S + L.turretH * 0.28, L.turretZ);
  animGroup.add(lidarGlass);
  lidarGlassGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const mx = Math.sin(a) * L.rTurret * 0.96;
    const mz = L.turretZ + Math.cos(a) * L.rTurret * 0.96;
    makeStrutBetween(
      `vacuum_lidar_post_${i + 1}`,
      [mx, turretBaseY + 0.014 * S, mz],
      [mx, turretBaseY + L.turretH - 0.008 * S, mz],
      0.0065 * S,
      matDarkMetal,
      { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const turretCapGeo = makeLatheProfile([
    [0, 0],
    [L.rTurret * 0.98, 0],
    [L.rTurret * 1.04, 0.008 * S],
    [L.rTurret * 0.98, 0.016 * S],
    [L.rTurret * 0.86, 0.020 * S],
    [0, 0.020 * S]
  ], 28);
  const turretCap = markNamedPart(makeMesh('vacuum_lidar_cap', turretCapGeo, matMetal));
  turretCap.position.set(0, turretBaseY + L.turretH - 0.012 * S, L.turretZ);
  animGroup.add(turretCap);
  vacColliderNodes.push(turretCap);
  turretCapGeo.dispose();

  const matLidarDecal = makeCanvasDecal('mat_vac_lidar_cap_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E242E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#9AA6B8';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('vacuum_lidar_medallion', turretCap, matLidarDecal, [L.rTurret * 1.48, L.rTurret * 1.48], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, turretBaseY + 0.018 * S + L.turretH * 0.28, L.turretZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 180, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const laserHubGeo = new THREE.CylinderGeometry(L.rTurret * 0.56, L.rTurret * 0.58, L.turretH * 0.42, 16);
  corePivot.add(makeMesh('vacuum_lidar_rotor', laserHubGeo, matDarkMetal));
  laserHubGeo.dispose();

  const lensGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 12);
  for (const sz of [-1, 1]) {
    const lens = makeMesh(`vacuum_lidar_lens_${sz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, 0, sz * (L.rTurret * 0.54));
    corePivot.add(lens);
  }
  lensGeo.dispose();

  const wheelTireGeo = new THREE.CylinderGeometry(L.rWheel, L.rWheel, 0.032 * S, 18);
  const wheelHubGeo = new THREE.CylinderGeometry(L.rWheel * 0.54, L.rWheel * 0.54, 0.036 * S, 12);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const wheel = makeMesh(`vacuum_drive_wheel_${side}`, wheelTireGeo, matBumper);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(sx * (L.rBody * 0.68), L.rWheel, -L.rBody * 0.04);
    animGroup.add(wheel);

    const hub = makeMesh(`vacuum_drive_hub_${side}`, wheelHubGeo, matMetal);
    hub.rotation.z = Math.PI / 2;
    hub.position.set(sx * (L.rBody * 0.68), L.rWheel, -L.rBody * 0.04);
    animGroup.add(hub);

    const brushPivot = markNamedPart(mountPivotAtLocal(`brush_${side}_pivot`, animGroup, [sx * (L.rBody * 0.62), L.groundClear * 0.52, L.rBody * 0.56], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: sx > 0 ? 95 : -95, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bHubGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.018 * S, 10);
    brushPivot.add(makeMesh(`vacuum_brush_hub_${side}`, bHubGeo, matDarkMetal));
    bHubGeo.dispose();

    for (let bi = 0; bi < 3; bi++) {
      const ang = (bi * Math.PI * 2) / 3 + (sx > 0 ? 0.25 : -0.25);
      const armLen = L.rBody * 0.42;
      const bPts = [
        [0, 0, 0],
        [Math.sin(ang + sx * 0.18) * armLen * 0.55, -0.002 * S, Math.cos(ang + sx * 0.18) * armLen * 0.55],
        [Math.sin(ang + sx * 0.42) * armLen, -0.004 * S, Math.cos(ang + sx * 0.42) * armLen]
      ];
      const armGeo = makeTaperedTube(bPts, [0.007 * S, 0.0055 * S, 0.003 * S], 8, 6, { capEnds: true });
      brushPivot.add(makeMesh(`vacuum_brush_arm_${side}_${bi + 1}`, armGeo, matBrush));
      armGeo.dispose();
    }
  }
  wheelTireGeo.dispose();
  wheelHubGeo.dispose();

  const casterGeo = new THREE.CylinderGeometry(L.rCaster, L.rCaster, 0.022 * S, 12);
  const frontCaster = makeMesh('vacuum_front_caster', casterGeo, matBumper);
  frontCaster.rotation.z = Math.PI / 2;
  frontCaster.position.set(0, L.rCaster, L.rBody * 0.72);
  const rearRoller = makeMesh('vacuum_rear_roller', casterGeo, matBumper);
  rearRoller.rotation.z = Math.PI / 2;
  rearRoller.position.set(0, L.rCaster, -L.rBody * 0.70);
  animGroup.add(frontCaster, rearRoller);
  casterGeo.dispose();

  if (hasChargingDock) {
    const dockColliderNodes = [];

    const rampGeo = makeRoundedBox(L.dockW * 1.12, L.rampH, L.dockD + L.rBody * 0.65, 0.006 * S, 2, 2.4);
    const rampMesh = markNamedPart(makeMesh('dock_base_ramp', rampGeo, matBumper));
    rampMesh.position.set(0, L.rampH * 0.5, L.dockCenterZ + L.rBody * 0.30);
    animGroup.add(rampMesh);
    dockColliderNodes.push(rampMesh);
    rampGeo.dispose();

    const towerGeo = makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.044 * S, 3, roleProfile.smoothness);
    const towerMesh = markNamedPart(makeMesh('dock_tower_body', towerGeo, matDock));
    towerMesh.position.set(0, L.rampH + L.dockH * 0.5 - 0.004 * S, L.dockCenterZ);
    animGroup.add(towerMesh);
    dockColliderNodes.push(towerMesh);
    towerGeo.dispose();

    const dockCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW * 0.94, 0.036 * S, L.dockD * 0.92, 0.014 * S, 2, 2.6));
    const dockCap = markNamedPart(makeMesh('dock_top_lid', dockCapGeo, matShell));
    dockCap.position.set(0, L.rampH + L.dockH + 0.010 * S, L.dockCenterZ);
    animGroup.add(dockCap);
    dockCapGeo.dispose();

    const dockHandleGeo = makeRoundedBox(L.dockW * 0.36, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.5);
    const dockHandle = makeMesh('dock_lid_handle', dockHandleGeo, matMetal);
    dockHandle.position.set(0, L.rampH + L.dockH + 0.028 * S, L.dockCenterZ + L.dockD * 0.28);
    animGroup.add(dockHandle);
    dockHandleGeo.dispose();

    const dockFrontZ = L.dockCenterZ + L.dockD * 0.5;
    const extractBayGeo = makeRecessedPanel(L.dockW * 0.66, 0.14 * S, 0.038 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' });
    const extractBay = makeMesh('dock_extraction_bay', extractBayGeo, matDarkMetal);
    extractBay.position.set(0, L.rampH + 0.088 * S, dockFrontZ - 0.008 * S);
    animGroup.add(extractBay);
    extractBayGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `dock_charge_pin_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.056 * S, L.groundClear + L.bodyH * 0.44, dockFrontZ - 0.012 * S],
        [sx * 0.056 * S, L.groundClear + L.bodyH * 0.44, -L.rBody - 0.004 * S],
        0.007 * S,
        matMetal,
        { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const screenBezelGeo = makeRecessedPanel(L.dockW * 0.68, 0.19 * S, 0.032 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
    const screenBezel = markNamedPart(makeMesh('dock_telemetry_bezel', screenBezelGeo, matBumper));
    screenBezel.position.set(0, L.rampH + L.dockH * 0.66, dockFrontZ - 0.004 * S);
    animGroup.add(screenBezel);
    screenBezelGeo.dispose();

    const matDockScreen = makeCanvasDecal('mat_dock_telemetry_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0F141D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#E8F0FA';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('AUTO STATION', 32, 62, w - 64);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.fillText('100%', 32, 134, w * 0.48);
      ctx2d.fillStyle = '#9BA8BA';
      ctx2d.font = '24px sans-serif';
      ctx2d.fillText('DUST BAG OK', 32, 178, w * 0.56);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(w * 0.62, 84, w * 0.28, 86);
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(w * 0.66, 98, w * 0.10, 26);
      ctx2d.fillRect(w * 0.78, 128, w * 0.08, 30);
    }, {
      width: 512, height: 224, transparent: false, roughness: 0.16, metalness: 0.10,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('dock_telemetry_display', screenBezel, matDockScreen, [L.dockW * 0.58, 0.145 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ledStripGeo = makeRoundedBox(L.dockW * 0.44, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const ledStrip = makeMesh('dock_status_led_bar', ledStripGeo, matGlow, false);
    ledStrip.position.set(0, L.rampH + L.dockH * 0.86, dockFrontZ + 0.002 * S);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const rearVentGeo = makeRecessedPanel(L.dockW * 0.62, L.dockH * 0.42, 0.034 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' });
    const rearVent = makeMesh('dock_rear_service_bay', rearVentGeo, matDarkMetal);
    rearVent.position.set(0, L.rampH + L.dockH * 0.46, L.dockCenterZ - L.dockD * 0.5 + 0.006 * S);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    const caddyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.15 * S, 0.095 * S, 0.012 * S, 2, 2.5));
    const caddy = markNamedPart(makeMesh('dock_side_tool_caddy', caddyGeo, matDarkMetal));
    caddy.position.set(L.dockW * 0.5 + 0.024 * S, L.rampH + L.dockH * 0.44, L.dockCenterZ + 0.02 * S);
    animGroup.add(caddy);
    caddyGeo.dispose();

    const wandGeo = makeTaperedTube(
      [[0, -0.08 * S, 0], [0, 0.14 * S, 0]],
      [0.012 * S, 0.009 * S],
      8, 10, { capEnds: true }
    );
    const wand = makeMesh('dock_crevice_tool', wandGeo, matMetal);
    wand.position.set(L.dockW * 0.5 + 0.028 * S, L.rampH + L.dockH * 0.54, L.dockCenterZ + 0.02 * S);
    animGroup.add(wand);
    wandGeo.dispose();

    addAutoCollider(dockColliderNodes, {
      name: 'col_charging_dock',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  const labelY = hasChargingDock ? L.rampH + L.dockH + 0.16 * S : L.bodyTopY + L.turretH + 0.16 * S;
  addSocket('label_anchor', animGroup, [0, labelY, hasChargingDock ? L.dockCenterZ * 0.35 : 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008 * S, L.lidDepth * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(vacColliderNodes, {
    name: 'col_vacuum_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}