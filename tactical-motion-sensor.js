// Asset: tactical_motion_sensor | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_motion_sensor',
  name: 'Tactical Motion Sensor',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'deployable_sensor', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'motion', 'sensor', 'radar', 'trigger', 'gadget', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top sensor bay under armored shroud for status VFX or module upgrades',
    top_stack: 'Top carry rail on armored shroud for small tactical beacons or markers',
    slot_1: 'Front IR optic emitter origin for laser sweep or detection pulse VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'urban_slate', 'desert_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.28,
      max: 0.68,
      step: 0.04
    },
    hasCommsArray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      label: 'Olive Field Sensor',
      values: { colorway: 'olive_drab', accentColor: '', tripodHeight: 0.42, hasCommsArray: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stowed Urban Pod',
      values: { colorway: 'urban_slate', accentColor: '', tripodHeight: 0.28, hasCommsArray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Desert Relay',
      values: { colorway: 'desert_tan', accentColor: '', tripodHeight: 0.64, hasCommsArray: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Alert Mode',
      values: { colorway: 'urban_slate', accentColor: '#FF3B6B', tripodHeight: 0.48, hasCommsArray: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Mid-Mast Recon Unit',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', tripodHeight: 0.52, hasCommsArray: false, openAmount: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tactical_laser_tripwire',
    'deployable_jammer_pod',
    'field_supply_ammo_crate',
    'portable_radar_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'urban_slate', 'desert_tan'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 0.28, 0.68, 0.42);
  const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, hasCommsArray, openAmount, nightMode, scale: scaleVal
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
    olive_drab:  { body: '#4F5D46', dark: '#2A3036', trim: '#7A8694', brass: '#D4A24C', rubber: '#22262B', glow: '#00E5FF', lever: '#E0483E' },
    urban_slate: { body: '#46505E', dark: '#232830', trim: '#98A4B3', brass: '#B8C4D0', rubber: '#1C2026', glow: '#00E5FF', lever: '#FF9E2C' },
    desert_tan:  { body: '#B69A72', dark: '#3E362E', trim: '#6B6358', brass: '#D4A24C', rubber: '#2A2520', glow: '#3FB950', lever: '#D94B38' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const mastH = tripodHeight * S;
  const footH = 0.036 * S;
  const legSpread = (0.20 + (tripodHeight - 0.28) * 0.24) * S;
  const hubY = Math.max(0.14 * S, mastH * 0.48);
  const bodyW = 0.30 * S;
  const bodyH = 0.24 * S;
  const bodyD = 0.22 * S;
  const bodyCenterY = mastH + bodyH * 0.5;
  const bodyTopY = mastH + bodyH;
  const lidH = 0.095 * S;
  const lidHingeY = bodyTopY - 0.008 * S;
  const lidHingeZ = -bodyD * 0.48;
  const rHub = 0.072 * S;
  const rMast = 0.034 * S;
  const rLegFoot = 0.044 * S;
  const rLens = 0.046 * S;
  const rUltra = 0.022 * S;
  const rScanner = 0.064 * S;
  const rAntenna = 0.006 * S;

  const L = strictLayout({
    S, mastH, footH, legSpread, hubY,
    bodyW, bodyH, bodyD, bodyCenterY, bodyTopY,
    lidH, lidHingeY, lidHingeZ,
    rHub, rMast, rLegFoot, rLens, rUltra, rScanner, rAntenna,
    smooth: Math.min(2.6, Math.max(2.25, roleProfile.smoothness || 2.45)),
    hasCommsArray
  });

  const matBody = makeMat('mat_sensor_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_sensor_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sensor_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_sensor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_sensor_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matLever = makeMat('mat_sensor_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.48, metalness: 0.08, microKind: 'knurled_grip'
  });
  const matSpinner = makeMat('mat_sensor_spinner', 'metal_hardware', {
    color: pal.dark, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_sensor_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_sensor_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matRadarDecal = makeCanvasDecal('mat_sensor_radar_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D171E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D3B4A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const cx = w * 0.30;
    const cy = h * 0.52;
    for (const rr of [h * 0.14, h * 0.26, h * 0.38]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + h * 0.28, cy - h * 0.24);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx + h * 0.16, cy - h * 0.12, 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#DCE8F0';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('MOTION', w * 0.56, h * 0.34, w * 0.38);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText(openAmount > 0.2 ? 'ARMED' : 'STOWED', w * 0.56, h * 0.56, w * 0.38);
    for (let b = 0; b < 5; b++) {
      ctx2d.fillStyle = b < 4 ? glowHex : '#274252';
      ctx2d.fillRect(w * 0.56 + b * 24, h * 0.68, 16, 26);
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.20, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_sensor_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B84C';
    for (let i = -2; i < 8; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 44, 0);
      ctx2d.lineTo(i * 44 + 22, 0);
      ctx2d.lineTo(i * 44 - 8, 36);
      ctx2d.lineTo(i * 44 - 30, 36);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('MS-09 SENSOR', 18, 84, w - 36);
    ctx2d.fillStyle = '#9BA8B5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('24V LI-ION CELL', 18, 114, w - 36);
  }, { width: 256, height: 128, transparent: false, roughness: 0.58, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sensor_body) matByName.mat_sensor_body.color.set(p.body);
    if (matByName.mat_sensor_dark) matByName.mat_sensor_dark.color.set(p.dark);
    if (matByName.mat_sensor_trim) matByName.mat_sensor_trim.color.set(p.trim);
    if (matByName.mat_sensor_brass) matByName.mat_sensor_brass.color.set(p.brass);
    if (matByName.mat_sensor_rubber) matByName.mat_sensor_rubber.color.set(p.rubber);
    if (matByName.mat_sensor_lever) matByName.mat_sensor_lever.color.set(p.lever);
    if (matByName.mat_sensor_spinner) matByName.mat_sensor_spinner.color.set(p.dark);
    if (matByName.mat_sensor_glow) {
      matByName.mat_sensor_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sensor_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_sensor_glow, gHex, 1.55);
    }
    if (matByName.mat_sensor_radar_screen) {
      setDayEmissive(matByName.mat_sensor_radar_screen, gHex, 0.28);
      setNightEmissive(matByName.mat_sensor_radar_screen, gHex, 1.25);
    }
  });

  // ---- Tripod Base & Telescoping Mast ----
  const baseGroup = makeGroup('sensor_tripod_group');
  animGroup.add(baseGroup);

  const hubGeo = makeLatheProfile([
    [0, -0.042 * S],
    [L.rHub * 0.78, -0.042 * S],
    [L.rHub, -0.018 * S],
    [L.rHub, 0.022 * S],
    [L.rHub * 0.74, 0.046 * S],
    [0, 0.046 * S]
  ], 14);
  const hubMesh = markNamedPart(makeMesh('tripod_center_hub', hubGeo, matDark));
  hubMesh.position.set(0, L.hubY, 0);
  baseGroup.add(hubMesh);
  hubGeo.dispose();

  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMast * 1.18, 0],
    [L.rMast * 1.18, L.mastH * 0.45],
    [L.rMast * 0.88, L.mastH * 0.47],
    [L.rMast * 0.88, L.mastH + 0.03 * S],
    [0, L.mastH + 0.03 * S]
  ], 14);
  const mastMesh = markNamedPart(makeMesh('tripod_center_mast', mastGeo, matTrim));
  mastMesh.position.set(0, L.hubY - 0.03 * S, 0);
  baseGroup.add(mastMesh);
  mastGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rMast * 1.48, -0.024 * S],
    [L.rMast * 1.54, 0],
    [L.rMast * 1.48, 0.024 * S],
    [0, 0.024 * S]
  ], 12);
  const lockCollar = makeMesh('tripod_lock_collar', collarGeo, matBrass);
  lockCollar.position.set(0, L.hubY + L.mastH * 0.42, 0);
  baseGroup.add(lockCollar);
  collarGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rLegFoot, 0],
    [L.rLegFoot * 0.92, L.footH * 0.65],
    [L.rLegFoot * 0.62, L.footH],
    [0, L.footH]
  ], 12);
  const ankleGeo = makeRoundedBox(0.042 * S, 0.034 * S, 0.042 * S, 0.008 * S, 1, 2.4);
  const spikeGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.014 * S, 0.026 * S],
    [0, 0.048 * S]
  ], 8);

  const legAngles = [Math.PI * 0.5, Math.PI * 0.5 + (Math.PI * 2) / 3, Math.PI * 0.5 + (Math.PI * 4) / 3];
  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const fx = Math.cos(ang) * L.legSpread;
    const fz = Math.sin(ang) * L.legSpread;
    const hx = Math.cos(ang) * (L.rHub * 0.72);
    const hz = Math.sin(ang) * (L.rHub * 0.72);

    const foot = makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    baseGroup.add(foot);

    const ankle = makeMesh(`tripod_ankle_${i + 1}`, ankleGeo, matDark);
    ankle.position.set(fx, L.footH + 0.008 * S, fz);
    ankle.rotation.y = -ang;
    baseGroup.add(ankle);

    const spike = makeMesh(`tripod_spike_${i + 1}`, spikeGeo, matBrass);
    spike.position.set(fx + Math.cos(ang) * 0.024 * S, L.footH * 0.45, fz + Math.sin(ang) * 0.024 * S);
    baseGroup.add(spike);

    makeStrutBetween(
      `tripod_leg_${i + 1}`,
      [hx, L.hubY, hz],
      [fx, L.footH + 0.012 * S, fz],
      [0.020 * S, 0.015 * S],
      matDark,
      { embed: 0.018 * S, radialSeg: 10, parent: baseGroup }
    );
  }
  footGeo.dispose();
  ankleGeo.dispose();
  spikeGeo.dispose();

  // ---- Main Sensor Chassis ----
  const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.042 * S, 0.14 * S, 0.012 * S, 2, 2.4));
  const neckCollar = makeMesh('sensor_neck_mount', neckCollarGeo, matDark);
  neckCollar.position.set(0, L.mastH + 0.008 * S, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.028 * S, 2, L.smooth, 0.94));
  const chassisMesh = markNamedPart(makeMesh('sensor_main_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const bumperGeo = makeRoundedBox(0.052 * S, L.bodyH * 0.88, 0.052 * S, 0.014 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`chassis_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(
        sx * (L.bodyW * 0.5 - 0.010 * S),
        L.bodyCenterY,
        sz * (L.bodyD * 0.5 - 0.010 * S)
      );
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // ---- Front Recessed Telemetry Bay & Optical Array (+Z) ----
  const bayW = L.bodyW * 0.74;
  const bayH = L.bodyH * 0.44;
  const bayD = 0.036 * S;
  const bayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.018 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('sensor_front_bay', bayGeo, matDark));
  frontBay.position.set(0, L.bodyCenterY - 0.036 * S, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(frontBay);
  bayGeo.dispose();

  mountSurfaceDecal('sensor_radar_display', frontBay, matRadarDecal, [bayW - 0.044 * S, bayH - 0.040 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(bayW - 0.036 * S, bayH - 0.034 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const screenGlass = makeMesh('sensor_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.bodyCenterY - 0.036 * S, L.bodyD * 0.5 + bayD * 0.5 + 0.003 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Front Upper IR Fresnel Lens + Dual Ultrasonic Transducers
  const lensBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rLens * 1.18, 0],
    [L.rLens * 1.18, 0.022 * S],
    [L.rLens * 0.94, 0.030 * S],
    [0, 0.030 * S]
  ], 14);
  lensBezelGeo.rotateX(Math.PI * 0.5);
  const lensBezel = markNamedPart(makeMesh('sensor_ir_bezel', lensBezelGeo, matTrim));
  lensBezel.position.set(0, L.bodyCenterY + 0.056 * S, L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(lensBezel);
  lensBezelGeo.dispose();

  const lensDomeGeo = new THREE.SphereGeometry(L.rLens * 0.86, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
  lensDomeGeo.rotateX(Math.PI * 0.5);
  const lensDome = makeMesh('sensor_ir_lens_dome', lensDomeGeo, matEmissive, false);
  lensDome.position.set(0, L.bodyCenterY + 0.056 * S, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(lensDome);
  lensDomeGeo.dispose();

  const ultraRingGeo = makeLatheProfile([
    [0, 0],
    [L.rUltra * 1.25, 0],
    [L.rUltra * 1.25, 0.020 * S],
    [L.rUltra * 0.92, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  ultraRingGeo.rotateX(Math.PI * 0.5);
  const ultraCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rUltra * 0.72, 0],
    [L.rUltra * 0.72, 0.012 * S],
    [0, 0.012 * S]
  ], 10);
  ultraCoreGeo.rotateX(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const uRing = makeMesh(`sensor_ultrasonic_ring_${sx > 0 ? 'l' : 'r'}`, ultraRingGeo, matBrass);
    uRing.position.set(sx * 0.088 * S, L.bodyCenterY + 0.056 * S, L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(uRing);

    const uCore = makeMesh(`sensor_ultrasonic_core_${sx > 0 ? 'l' : 'r'}`, ultraCoreGeo, matDark);
    uCore.position.set(sx * 0.088 * S, L.bodyCenterY + 0.056 * S, L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(uCore);
  }
  ultraRingGeo.dispose();
  ultraCoreGeo.dispose();

  // ---- Back-3/4 Polish: Removable Power Cell & Cooling Fins (-Z) ----
  const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.62, L.bodyH * 0.56, 0.048 * S, 0.012 * S, 2, 2.5));
  const battPack = markNamedPart(makeMesh('sensor_battery_pack', battGeo, matDark));
  battPack.position.set(0, L.bodyCenterY - 0.022 * S, -L.bodyD * 0.5 - 0.016 * S);
  animGroup.add(battPack);
  battGeo.dispose();

  mountSurfaceDecal('sensor_rear_hazard', battPack, matHazardDecal, [L.bodyW * 0.50, L.bodyH * 0.36], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const latchGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  const battLatch = makeMesh('sensor_battery_latch', latchGeo, matBrass);
  battLatch.position.set(0, L.bodyCenterY + 0.052 * S, -L.bodyD * 0.5 - 0.026 * S);
  animGroup.add(battLatch);
  latchGeo.dispose();

  const finGeo = makeRoundedBox(L.bodyW * 0.64, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  for (let f = 0; f < 3; f++) {
    const fin = makeMesh(`sensor_rear_fin_${f + 1}`, finGeo, matTrim);
    fin.position.set(0, L.bodyCenterY + 0.072 * S + f * 0.020 * S, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // ---- Articulated Top LiDAR Scanner Puck (turret_yaw_pivot + core_pivot) ----
  const scannerPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.bodyTopY, 0.012 * S], {
    role: 'sensor_turret',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const puckGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rScanner * 0.92, -0.012 * S],
    [L.rScanner, 0.010 * S],
    [L.rScanner, 0.052 * S],
    [L.rScanner * 0.84, 0.068 * S],
    [0, 0.068 * S]
  ], 16);
  scannerPivot.add(markNamedPart(makeMesh('sensor_lidar_puck', puckGeo, matSpinner)));
  puckGeo.dispose();

  const opticBandGeo = makeLatheProfile([
    [L.rScanner * 0.96, 0.018 * S],
    [L.rScanner * 1.04, 0.022 * S],
    [L.rScanner * 1.04, 0.044 * S],
    [L.rScanner * 0.96, 0.048 * S]
  ], 16);
  scannerPivot.add(makeMesh('sensor_lidar_optic_band', opticBandGeo, matGlass, false));
  opticBandGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', scannerPivot, [0, 0.033 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  corePivot.add(makeMesh('sensor_lidar_core', coreGeo, matEmissive, false));
  coreGeo.dispose();

  const emitterSlotGeo = makeRoundedBox(0.038 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const emitterSlot = makeMesh('sensor_lidar_emitter', emitterSlotGeo, matEmissive, false);
  emitterSlot.position.set(0, 0.033 * S, L.rScanner * 0.92);
  scannerPivot.add(emitterSlot);
  emitterSlotGeo.dispose();

  // ---- Articulated Armored Optic Shroud (lid_pivot — Zeroed Rest Pose!) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.018 * S, -0.024 * S],
    [0.018 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`shroud_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    kn.position.set(sx * (L.bodyW * 0.30), 0, 0);
    lidOffset.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const shroudTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.92, 0.024 * S, L.bodyD * 0.96, 0.008 * S, 2, 2.4));
  const shroudTop = markNamedPart(makeMesh('sensor_shroud_top', shroudTopGeo, matBody));
  shroudTop.position.set(0, L.lidH, L.bodyD * 0.48);
  lidOffset.add(shroudTop);
  shroudTopGeo.dispose();

  const cheekPts = [
    [0, 0],
    [L.bodyD * 0.94, 0],
    [L.bodyD * 0.88, L.lidH],
    [0.012 * S, L.lidH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.022 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`sensor_shroud_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matDark);
    cheek.position.set(sx * (L.bodyW * 0.45), 0.004 * S, 0);
    lidOffset.add(cheek);
  }
  cheekGeo.dispose();

  const frontVisorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.86, 0.036 * S, 0.020 * S, 0.006 * S, 1, 2.4));
  const frontVisor = makeMesh('sensor_shroud_visor_lip', frontVisorGeo, matTrim);
  frontVisor.position.set(0, L.lidH - 0.016 * S, L.bodyD * 0.94);
  lidOffset.add(frontVisor);
  frontVisorGeo.dispose();

  // Top-down carry rail handle
  const railBarGeo = makeRoundedBox(L.bodyW * 0.54, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  const railBar = makeMesh('sensor_carry_handle', railBarGeo, matRubber);
  railBar.position.set(0, L.lidH + 0.034 * S, L.bodyD * 0.48);
  lidOffset.add(railBar);
  railBarGeo.dispose();

  const railPostGeo = makeRoundedBox(0.022 * S, 0.032 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rp = makeMesh(`sensor_carry_post_${sx > 0 ? 'l' : 'r'}`, railPostGeo, matTrim);
    rp.position.set(sx * (L.bodyW * 0.22), L.lidH + 0.018 * S, L.bodyD * 0.48);
    lidOffset.add(rp);
  }
  railPostGeo.dispose();

  // ---- Articulated Arming Safety Lever (lever_pivot on +X Flank) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5 + 0.006 * S, L.bodyCenterY + 0.018 * S, 0.012 * S], {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_armed_offset', { rot: [(0.5 - openAmount) * 1.15, 0, 0] });

  const bossGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.028 * S, -0.012 * S],
    [0.028 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 10);
  bossGeo.rotateZ(-Math.PI * 0.5);
  leverOffset.add(makeMesh('arming_lever_boss', bossGeo, matBrass));
  bossGeo.dispose();

  const armGeo = makeRoundedBox(0.016 * S, 0.088 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  const leverArm = makeMesh('arming_lever_arm', armGeo, matTrim);
  leverArm.position.set(0.020 * S, 0.038 * S, 0);
  leverOffset.add(leverArm);
  armGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.016 * S, -0.026 * S],
    [0.018 * S, 0],
    [0.016 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 10);
  gripGeo.rotateZ(-Math.PI * 0.5);
  const leverGrip = markNamedPart(makeMesh('arming_lever_grip', gripGeo, matLever));
  leverGrip.position.set(0.036 * S, 0.078 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // ---- Structure Knob: Asymmetric Side Comms Array & Acoustic Wings ----
  if (L.hasCommsArray) {
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.135 * S, 0.095 * S, 0.012 * S, 2, 2.4));
    const commsPod = markNamedPart(makeMesh('sensor_comms_pod', podGeo, matDark));
    commsPod.position.set(-L.bodyW * 0.5 - 0.018 * S, L.bodyCenterY + 0.010 * S, -0.028 * S);
    animGroup.add(commsPod);
    podGeo.dispose();

    const antBaseGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.016 * S, 0.024 * S],
      [0.011 * S, 0.038 * S],
      [0, 0.038 * S]
    ], 10);
    const antBase = makeMesh('sensor_antenna_base', antBaseGeo, matBrass);
    antBase.position.set(-L.bodyW * 0.5 - 0.024 * S, L.bodyCenterY + 0.074 * S, -0.044 * S);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const whipGeo = makeLatheProfile([
      [0, 0],
      [L.rAntenna * 1.4, 0],
      [L.rAntenna * 1.0, 0.18 * S],
      [L.rAntenna * 0.65, 0.34 * S],
      [0, 0.34 * S]
    ], 8);
    const antWhip = markNamedPart(makeMesh('sensor_whip_antenna', whipGeo, matTrim));
    antWhip.position.set(-L.bodyW * 0.5 - 0.024 * S, L.bodyCenterY + 0.105 * S, -0.044 * S);
    antWhip.rotation.z = 0.08;
    animGroup.add(antWhip);
    whipGeo.dispose();

    const tipGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const antTip = makeMesh('sensor_antenna_beacon', tipGeo, matEmissive, false);
    antTip.position.set(-L.bodyW * 0.5 - 0.051 * S, L.bodyCenterY + 0.442 * S, -0.044 * S);
    animGroup.add(antTip);
    tipGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.088 * S, 0.056 * S, 0.005 * S, 1, 2.5));
    const wingL = makeMesh('sensor_acoustic_wing_l', wingGeo, matBody);
    wingL.position.set(L.bodyW * 0.5 + 0.006 * S, L.bodyCenterY - 0.052 * S, -0.042 * S);
    const wingR = makeMesh('sensor_acoustic_wing_r', wingGeo, matBody);
    wingR.position.set(-L.bodyW * 0.5 - 0.042 * S, L.bodyCenterY - 0.012 * S, 0.042 * S);
    animGroup.add(wingL, wingR);
    wingGeo.dispose();
  }

  // ---- Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [0, L.bodyTopY + 0.036 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.045 * S, L.bodyD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.bodyCenterY + 0.056 * S, L.bodyD * 0.5 + 0.046 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_sensor_tripod',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(chassisMesh, {
    name: 'col_sensor_chassis',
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