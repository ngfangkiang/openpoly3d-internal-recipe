// Asset: underwater_floodlight_tripod | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Subsea tripod floodlight with articulated yoke head, recessed COB array, optional ballast & twin auxiliary pods.

export const meta = {
  id: 'underwater_floodlight_tripod',
  name: 'Underwater Floodlight Tripod',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'tiltable_head', 'customizable_colorway'],
  sceneTags: ['underwater', 'floodlight', 'tripod', 'lamp', 'diving', 'lighting', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    light_beam_fx: 'Front lens center of the floodlight housing for volumetric beam or underwater caustic VFX',
    top_mount: 'Top carry-handle rail above the floodlight shroud for attaching sonar beacons or cameras',
    power_cable_port: 'Rear waterproof bulkhead connector on the lower ballast pack or mast hub for umbilical cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'abyssal_yellow',
      options: ['abyssal_yellow', 'deep_navy', 'coral_rescue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.50,
      step: 0.05
    },
    dualLampMode: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasBallastPack: {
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
      label: 'Abyssal Yellow Standard',
      values: { colorway: 'abyssal_yellow', accentColor: '', mastHeight: 1.85, dualLampMode: false, hasBallastPack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dive Rig',
      values: { colorway: 'deep_navy', accentColor: '', mastHeight: 1.35, dualLampMode: false, hasBallastPack: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tri-Lamp Rescue Tower',
      values: { colorway: 'coral_rescue', accentColor: '', mastHeight: 2.50, dualLampMode: true, hasBallastPack: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Deep-Sea Night Active',
      values: { colorway: 'abyssal_yellow', accentColor: '#00E5FF', mastHeight: 1.95, dualLampMode: true, hasBallastPack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Pod Light Frame',
      values: { colorway: 'deep_navy', accentColor: '#FF9E2C', mastHeight: 1.60, dualLampMode: true, hasBallastPack: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'diving_cable_reel',
    'underwater_sonar_beacon',
    'subsea_battery_case',
    'diver_handheld_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['abyssal_yellow', 'deep_navy', 'coral_rescue'], 'abyssal_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 1.35, 2.50, 1.85);
  const dualLampMode = Boolean(options.dualLampMode);
  const hasBallastPack = options.hasBallastPack !== undefined ? Boolean(options.hasBallastPack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, dualLampMode, hasBallastPack, nightMode, scale: scaleVal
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
    abyssal_yellow: { primary: '#E8A825', trim: '#2E3742', rubber: '#232830', steel: '#B4C2D0', brass: '#D4A24C', core: '#FFF2C6', status: '#00E5FF' },
    deep_navy:      { primary: '#2F64A6', trim: '#1F2834', rubber: '#1F242C', steel: '#BCCAD8', brass: '#D9AA52', core: '#CFF6FF', status: '#00E5FF' },
    coral_rescue:   { primary: '#D94B38', trim: '#2B313B', rubber: '#22262E', steel: '#BDC7D1', brass: '#E2B24C', core: '#FFE7BD', status: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.abyssal_yellow;
  const coreHex = resolveHex(accentColor, pal.core);
  const statusHex = resolveHex(accentColor, pal.status);

  const S = scaleVal;
  const totalH = mastHeight * S;
  const rTripodSpread = clamp(0.56 * S + (mastHeight - 1.85) * 0.12 * S, 0.42 * S, 0.84 * S, 0.56 * S);
  const footH = 0.052 * S;
  const rFootPad = 0.072 * S;
  const hubY = Math.min(totalH * 0.50, 0.98 * S);
  const spreaderY = hubY * 0.44;
  const mastTopY = totalH - 0.34 * S;
  const headW = 0.42 * S;
  const headH = 0.30 * S;
  const headD = 0.22 * S;
  const bezelW = 0.042 * S;
  const recessD = 0.088 * S;
  const yokeBaseY = mastTopY + 0.032 * S;
  const yokeArmH = headH * 0.58 + 0.075 * S;
  const yokeHalfW = headW * 0.5 + 0.052 * S;
  const headCenterY = yokeBaseY + yokeArmH;
  const ballastW = 0.24 * S;
  const ballastH = 0.20 * S;
  const ballastD = 0.22 * S;
  const rAuxPod = 0.078 * S;
  const auxOffsetX = yokeHalfW + 0.068 * S + rAuxPod;
  const smooth = clamp(roleProfile.smoothness, 2.20, 2.60, 2.38);

  const L = strictLayout({
    S, totalH, rTripodSpread, footH, rFootPad, hubY, spreaderY, mastTopY,
    headW, headH, headD, bezelW, recessD, yokeBaseY, yokeArmH, yokeHalfW, headCenterY,
    ballastW, ballastH, ballastD, rAuxPod, auxOffsetX, smooth
  });

  const matPrimary = makeMat('mat_tripod_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.24, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_tripod_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.18,
    microTexture: true, microKind: 'metal', normalScale: 0.20, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_tripod_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matSteel = makeMat('mat_tripod_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.18
  });
  const matBrass = makeMat('mat_tripod_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.26
  });
  const matGlass = makeMat('mat_floodlight_glass', 'glass_clear', {
    color: '#9BE0FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_floodlight_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_status_led', 'emissive_core', {
    color: statusHex, roughness: 0.14, metalness: 0.08,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.24,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.abyssal_yellow;
    const cHex = rHex(applied.accentColor, p.core);
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_tripod_primary) matByName.mat_tripod_primary.color.set(p.primary);
    if (matByName.mat_tripod_trim) matByName.mat_tripod_trim.color.set(p.trim);
    if (matByName.mat_tripod_rubber) matByName.mat_tripod_rubber.color.set(p.rubber);
    if (matByName.mat_tripod_steel) matByName.mat_tripod_steel.color.set(p.steel);
    if (matByName.mat_tripod_brass) matByName.mat_tripod_brass.color.set(p.brass);
    if (matByName.mat_floodlight_core) {
      matByName.mat_floodlight_core.color.set(cHex);
      setDayEmissive(matByName.mat_floodlight_core, cHex, 0.32);
      setNightEmissive(matByName.mat_floodlight_core, cHex, 1.65);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_status_led, sHex, 0.24);
      setNightEmissive(matByName.mat_status_led, sHex, 1.40);
    }
  });

  // ---- 1. Three-Legged Subsea Tripod Base ----
  const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFootPad, 0],
    [L.rFootPad * 0.96, L.footH * 0.34],
    [L.rFootPad * 0.68, L.footH * 0.62],
    [L.rFootPad * 0.42, L.footH],
    [0, L.footH]
  ], 14);
  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rFootPad * 0.78, 0],
    [L.rFootPad * 0.72, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, -0.032 * S],
    [0.032 * S, -0.032 * S],
    [0.036 * S, -0.014 * S],
    [0.036 * S, 0.014 * S],
    [0.032 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 12);
  const clampLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.048 * S, 0.044 * S, 0.007 * S, 1, L.smooth));
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.068 * S, 0.009 * S, 1, L.smooth));

  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const cx = Math.cos(ang);
    const sz = Math.sin(ang);
    const fx = cx * L.rTripodSpread;
    const fz = sz * L.rTripodSpread;
    const hubX = cx * 0.066 * S;
    const hubZ = sz * 0.066 * S;

    const midT = 0.46;
    const mx = fx + (hubX - fx) * midT;
    const my = L.footH + (L.hubY - L.footH) * midT;
    const mz = fz + (hubZ - fz) * midT;

    const footMesh = markNamedPart(makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber));
    footMesh.position.set(fx, 0, fz);
    animGroup.add(footMesh);

    const footRing = makeMesh(`tripod_foot_collar_${i + 1}`, footRingGeo, matBrass);
    footRing.position.set(fx, L.footH * 0.52, fz);
    animGroup.add(footRing);

    const ankleJoint = makeMesh(`tripod_ankle_${i + 1}`, new THREE.SphereGeometry(0.028 * S, 10, 8), matTrim);
    ankleJoint.position.set(fx, L.footH + 0.012 * S, fz);
    animGroup.add(ankleJoint);

    makeStrutBetween(
      `tripod_leg_lower_${i + 1}`,
      [fx, L.footH + 0.012 * S, fz],
      [mx, my, mz],
      [0.018 * S, 0.020 * S],
      matSteel,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );

    makeStrutBetween(
      `tripod_leg_upper_${i + 1}`,
      [mx, my, mz],
      [hubX, L.hubY, hubZ],
      [0.024 * S, 0.025 * S],
      matPrimary,
      { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
    );

    const collar = makeMesh(`tripod_leg_collar_${i + 1}`, collarGeo, matTrim);
    collar.position.set(mx, my, mz);
    const legDir = new THREE.Vector3(hubX - fx, L.hubY - L.footH, hubZ - fz).normalize();
    collar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), legDir);
    animGroup.add(collar);

    const lever = makeMesh(`tripod_leg_clamp_${i + 1}`, clampLeverGeo, matBrass);
    lever.position.set(mx + cx * 0.036 * S, my, mz + sz * 0.036 * S);
    lever.rotation.y = -ang + Math.PI / 2;
    animGroup.add(lever);

    makeStrutBetween(
      `tripod_spreader_${i + 1}`,
      [cx * 0.048 * S, L.spreaderY, sz * 0.048 * S],
      [mx, my, mz],
      [0.014 * S, 0.014 * S],
      matTrim,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const clevis = makeMesh(`tripod_hub_clevis_${i + 1}`, clevisGeo, matTrim);
    clevis.position.set(hubX, L.hubY, hubZ);
    clevis.rotation.y = -ang + Math.PI / 2;
    animGroup.add(clevis);
  }
  footGeo.dispose(); footRingGeo.dispose(); collarGeo.dispose(); clampLeverGeo.dispose(); clevisGeo.dispose();

  // ---- 2. Central Hub, Spreader Spider & Telescoping Mast ----
  const spiderHubGeo = makeLatheProfile([
    [0, -0.038 * S],
    [0.068 * S, -0.038 * S],
    [0.074 * S, -0.020 * S],
    [0.074 * S, 0.020 * S],
    [0.068 * S, 0.038 * S],
    [0, 0.038 * S]
  ], 12);
  const spiderHub = markNamedPart(makeMesh('tripod_spider_hub', spiderHubGeo, matTrim));
  spiderHub.position.set(0, L.spreaderY, 0);
  animGroup.add(spiderHub);
  spiderHubGeo.dispose();

  const mainHubGeo = makeLatheProfile([
    [0, -0.062 * S],
    [0.074 * S, -0.062 * S],
    [0.082 * S, -0.040 * S],
    [0.082 * S, 0.040 * S],
    [0.068 * S, 0.064 * S],
    [0, 0.064 * S]
  ], 14);
  const mainHub = markNamedPart(makeMesh('tripod_main_hub', mainHubGeo, matTrim));
  mainHub.position.set(0, L.hubY, 0);
  animGroup.add(mainHub);
  mainHubGeo.dispose();

  const lowerMastTopY = L.hubY + (L.mastTopY - L.hubY) * 0.48;
  const lowerMastGeo = makeLatheProfile([
    [0, L.spreaderY - 0.025 * S],
    [0.034 * S, L.spreaderY - 0.025 * S],
    [0.034 * S, lowerMastTopY],
    [0, lowerMastTopY]
  ], 14);
  const lowerMast = markNamedPart(makeMesh('mast_lower_tube', lowerMastGeo, matPrimary));
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const mastClampGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.046 * S, -0.044 * S],
    [0.050 * S, -0.024 * S],
    [0.050 * S, 0.024 * S],
    [0.042 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 14);
  const mastClamp = markNamedPart(makeMesh('mast_lock_collar', mastClampGeo, matTrim));
  mastClamp.position.set(0, lowerMastTopY, 0);
  animGroup.add(mastClamp);
  mastClampGeo.dispose();

  // Asymmetric mast locking T-handle (macro silhouette accent)
  makeStrutBetween(
    'mast_lock_stem',
    [0.038 * S, lowerMastTopY, 0],
    [0.115 * S, lowerMastTopY, 0],
    [0.011 * S, 0.011 * S],
    matSteel,
    { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );
  const tHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.092 * S, 0.028 * S, 0.008 * S, 1, L.smooth));
  const tHandle = markNamedPart(makeMesh('mast_lock_thandle', tHandleGeo, matBrass));
  tHandle.position.set(0.118 * S, lowerMastTopY, 0);
  animGroup.add(tHandle);
  tHandleGeo.dispose();

  const upperMastGeo = makeLatheProfile([
    [0, lowerMastTopY - 0.020 * S],
    [0.024 * S, lowerMastTopY - 0.020 * S],
    [0.024 * S, L.yokeBaseY + 0.012 * S],
    [0, L.yokeBaseY + 0.012 * S]
  ], 14);
  const upperMast = markNamedPart(makeMesh('mast_upper_tube', upperMastGeo, matSteel));
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  const topCollarGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.042 * S, -0.026 * S],
    [0.044 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  const topCollar = makeMesh('mast_top_collar', topCollarGeo, matBrass);
  topCollar.position.set(0, L.yokeBaseY - 0.018 * S, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  // ---- 3. Optional Weighted Subsea Battery / Ballast Pack ----
  let cablePortPos = [0, L.hubY - 0.015 * S, -0.082 * S];
  if (hasBallastPack) {
    const packY = L.spreaderY + L.ballastH * 0.5 + 0.028 * S;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ballastW, L.ballastH, L.ballastD, 0.026 * S, 2, L.smooth));
    const packMesh = markNamedPart(makeMesh('ballast_battery_pack', packGeo, matPrimary));
    packMesh.position.set(0, packY, 0);
    animGroup.add(packMesh);
    packGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ballastW + 0.024 * S, 0.032 * S, L.ballastD + 0.024 * S, 0.012 * S, 1, L.smooth));
    for (const [bIdx, by] of [[1, packY - L.ballastH * 0.5 + 0.012 * S], [2, packY + L.ballastH * 0.5 - 0.012 * S]]) {
      const bumper = makeMesh(`ballast_bumper_${bIdx}`, bumperGeo, matRubber);
      bumper.position.set(0, by, 0);
      animGroup.add(bumper);
    }
    bumperGeo.dispose();

    // Circular waterproof depth/charge gauge on front face
    const bezelGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.056 * S, 0.018 * S],
      [0.048 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 16);
    const gaugeBezel = markNamedPart(makeMesh('ballast_pressure_gauge', bezelGeo, matBrass));
    gaugeBezel.rotation.x = Math.PI / 2;
    gaugeBezel.position.set(0, packY + 0.008 * S, L.ballastD * 0.5 - 0.004 * S);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_ballast_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#141B24';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.72, Math.PI * 0.80, Math.PI * 1.95);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF5252';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.72, Math.PI * 1.95, Math.PI * 2.20);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#E6F4FA';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('300 BAR', cx, cy + r * 0.56, r * 1.25);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    mountSurfaceDecal('ballast_gauge_face', gaugeBezel, matGaugeDecal, [0.088 * S, 0.088 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Status LED on upper-right front of ballast
    const ledGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    const statusLed = makeMesh('ballast_status_led', ledGeo, matStatus, false);
    statusLed.position.set(L.ballastW * 0.34, packY + L.ballastH * 0.24, L.ballastD * 0.5 + 0.004 * S);
    animGroup.add(statusLed);
    ledGeo.dispose();

    // Rear waterproof bulkhead connector
    const plugGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.028 * S, 0.036 * S],
      [0.020 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 12);
    const rearPlug = makeMesh('ballast_umbilical_port', plugGeo, matBrass);
    rearPlug.rotation.x = -Math.PI / 2;
    rearPlug.position.set(0, packY, -L.ballastD * 0.5 + 0.006 * S);
    animGroup.add(rearPlug);
    plugGeo.dispose();
    cablePortPos = [0, packY, -L.ballastD * 0.5 - 0.044 * S];

    // Protective side guard bars
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `ballast_guard_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.ballastW * 0.5 + 0.018 * S), packY - L.ballastH * 0.38, L.ballastD * 0.36],
        [sx * (L.ballastW * 0.5 + 0.018 * S), packY + L.ballastH * 0.38, -L.ballastD * 0.36],
        [0.009 * S, 0.009 * S],
        matSteel,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // ---- 4. Waterproof Umbilical Power Cable Along Mast ----
  const cableStartY = hasBallastPack ? (L.spreaderY + L.ballastH + 0.022 * S) : (L.hubY + 0.02 * S);
  const cablePts = [
    [-0.042 * S, cableStartY, -0.052 * S],
    [-0.058 * S, cableStartY + (L.yokeBaseY - cableStartY) * 0.28, -0.068 * S],
    [-0.046 * S, cableStartY + (L.yokeBaseY - cableStartY) * 0.62, -0.052 * S],
    [-0.064 * S, L.yokeBaseY + 0.02 * S, -0.078 * S],
    [-0.036 * S, L.headCenterY - 0.03 * S, -L.headD * 0.5 - 0.018 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.012 * S, 18, 8);
  const cableMesh = markNamedPart(makeMesh('power_umbilical_cable', cableGeo, matRubber));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // ---- 5. Heavy-Duty Yoke Bracket & Knurled Tension Knobs ----
  const yokeBarW = L.yokeHalfW * 2 + 0.036 * S;
  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeBarW, 0.042 * S, 0.068 * S, 0.011 * S, 1, L.smooth));
  const yokeBase = markNamedPart(makeMesh('floodlight_yoke_base', yokeBaseGeo, matTrim));
  yokeBase.position.set(0, L.yokeBaseY, 0);
  animGroup.add(yokeBase);
  yokeBaseGeo.dispose();

  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.yokeArmH + 0.040 * S, 0.066 * S, 0.010 * S, 1, L.smooth));
  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.018 * S],
    [0.042 * S, 0.024 * S],
    [0.042 * S, 0.046 * S],
    [0.034 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`floodlight_yoke_arm_${tag}`, yokeArmGeo, matTrim));
    arm.position.set(sx * L.yokeHalfW, L.yokeBaseY + L.yokeArmH * 0.5, 0);
    animGroup.add(arm);

    const knob = makeMesh(`floodlight_tension_knob_${tag}`, knobGeo, matBrass);
    knob.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    knob.position.set(sx * (L.yokeHalfW + 0.016 * S), L.headCenterY, 0);
    animGroup.add(knob);
  }
  yokeArmGeo.dispose(); knobGeo.dispose();

  // ---- 6. Articulated Floodlight Head (Zeroed Pivot + Offset Group) ----
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, [0, L.headCenterY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 45] }
  }));
  const headOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [-0.08, 0, 0] });

  // Deep recessed waterproof lamp body (+Z aperture)
  const headBodyGeo = makeRecessedPanel(L.headW, L.headH, L.headD, L.bezelW, L.recessD, 0.018 * S, { upAxis: '+z' });
  const headBody = markNamedPart(makeMesh('floodlight_housing', headBodyGeo, matPrimary));
  headOffset.add(headBody);
  headBodyGeo.dispose();

  // Rear cooling heatsink fins (back_34 detail)
  const finCount = 6;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.headH * 0.72, 0.042 * S, 0.005 * S, 1, L.smooth));
  for (let fi = 0; fi < finCount; fi++) {
    const u = finCount > 1 ? fi / (finCount - 1) - 0.5 : 0;
    const fin = makeMesh(`floodlight_heatsink_fin_${fi + 1}`, finGeo, matTrim);
    fin.position.set(u * (L.headW * 0.68), 0, -L.headD * 0.5 - 0.016 * S);
    headOffset.add(fin);
  }
  finGeo.dispose();

  // Rear waterproof junction box & back stencil decal
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.42, L.headH * 0.38, 0.048 * S, 0.010 * S, 1, L.smooth));
  const rearBox = makeMesh('floodlight_rear_junction', rearBoxGeo, matTrim);
  rearBox.position.set(0, -L.headH * 0.14, -L.headD * 0.5 - 0.022 * S);
  headOffset.add(rearBox);
  rearBoxGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_floodlight_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A825';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillRect(18, 18, w - 36, 36);
    ctx2d.fillStyle = '#151B22';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DEEP-LUX 4000M', w * 0.5, 44, w - 48);
    ctx2d.fillStyle = '#E6F2FA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('IP69K SUBSEA LED', w * 0.5, 86, w - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('24V DC · 12000 LM', w * 0.5, 114, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('floodlight_rear_plate', rearBox, matSpecDecal, [L.headW * 0.34, L.headH * 0.24], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: headOffset
  });

  // Top tubular carry handle & mounting brackets (top_down & front_34 detail)
  const handlePts = [
    [-L.headW * 0.30, L.headH * 0.5 - 0.006 * S, 0],
    [-L.headW * 0.26, L.headH * 0.5 + 0.068 * S, 0],
    [0, L.headH * 0.5 + 0.082 * S, 0],
    [L.headW * 0.26, L.headH * 0.5 + 0.068 * S, 0],
    [L.headW * 0.30, L.headH * 0.5 - 0.006 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 16, 10);
  const carryHandle = markNamedPart(makeMesh('floodlight_carry_handle', handleGeo, matSteel));
  headOffset.add(carryHandle);
  handleGeo.dispose();

  const gripSleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.30, 0.036 * S, 0.036 * S, 0.012 * S, 1, L.smooth));
  const gripSleeve = makeMesh('floodlight_handle_grip', gripSleeveGeo, matRubber);
  gripSleeve.position.set(0, L.headH * 0.5 + 0.080 * S, 0);
  headOffset.add(gripSleeve);
  gripSleeveGeo.dispose();

  // 4-Leaf Anti-Glare Barn-Door Visor Hood
  const hoodDepth = 0.072 * S;
  const topFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.94, 0.016 * S, hoodDepth, 0.005 * S, 1, L.smooth));
  const sideFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.headH * 0.88, hoodDepth * 0.88, 0.005 * S, 1, L.smooth));

  const topFlap = markNamedPart(makeMesh('floodlight_visor_top', topFlapGeo, matTrim));
  topFlap.position.set(0, L.headH * 0.5 + 0.008 * S, L.headD * 0.5 + hoodDepth * 0.42);
  topFlap.rotation.x = -0.26;
  headOffset.add(topFlap);

  const botFlap = makeMesh('floodlight_visor_bottom', topFlapGeo, matTrim);
  botFlap.position.set(0, -L.headH * 0.5 - 0.008 * S, L.headD * 0.5 + hoodDepth * 0.42);
  botFlap.rotation.x = 0.26;
  headOffset.add(botFlap);

  for (const sx of [-1, 1]) {
    const sFlap = makeMesh(`floodlight_visor_${sx > 0 ? 'l' : 'r'}`, sideFlapGeo, matTrim);
    sFlap.position.set(sx * (L.headW * 0.5 + 0.008 * S), 0, L.headD * 0.5 + hoodDepth * 0.38);
    sFlap.rotation.y = sx * 0.24;
    headOffset.add(sFlap);
  }
  topFlapGeo.dispose(); sideFlapGeo.dispose();

  // Protective Front Wire-Cage Lens Guard
  const guardZ = L.headD * 0.5 + 0.022 * S;
  const guardW = L.headW - L.bezelW * 1.1;
  const guardH = L.headH - L.bezelW * 1.1;
  for (const sy of [-0.26, 0.26]) {
    makeStrutBetween(
      `lens_guard_hbar_${sy > 0 ? 'top' : 'bot'}`,
      [-guardW * 0.5, sy * guardH, guardZ],
      [guardW * 0.5, sy * guardH, guardZ],
      [0.006 * S, 0.006 * S],
      matSteel,
      { embed: 0.008 * S, radialSeg: 6, parent: headOffset }
    );
  }
  for (const sx of [-0.30, 0.30]) {
    makeStrutBetween(
      `lens_guard_vbar_${sx > 0 ? 'l' : 'r'}`,
      [sx * guardW, -guardH * 0.5, guardZ + 0.008 * S],
      [sx * guardW, guardH * 0.5, guardZ + 0.008 * S],
      [0.006 * S, 0.006 * S],
      matSteel,
      { embed: 0.008 * S, radialSeg: 6, parent: headOffset }
    );
  }

  // Energy Core Pivot (Reflector + 3x2 COB LED Matrix)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headOffset, [0, 0, L.headD * 0.5 - L.recessD + 0.016 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));

  const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW - L.bezelW * 2.1, L.headH - L.bezelW * 2.1, 0.014 * S, 0.006 * S, 1, L.smooth));
  const reflector = makeMesh('floodlight_reflector_plate', reflectorGeo, matSteel);
  corePivot.add(reflector);
  reflectorGeo.dispose();

  const cobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.026 * S, 0.032 * S, 0.016 * S, 8)));
  for (let row = -1; row <= 1; row += 2) {
    for (let col = -1; col <= 1; col++) {
      const cob = makeMesh(`floodlight_cob_r${row > 0 ? 1 : 2}_c${col + 2}`, cobGeo, matCore, false);
      cob.rotation.x = Math.PI / 2;
      cob.position.set(col * 0.088 * S, row * 0.048 * S, 0.012 * S);
      corePivot.add(cob);
    }
  }
  cobGeo.dispose();

  // Tempered Pressure Glass Lens (flush inside bezel, proud of COB LEDs)
  const glassGeo = makeRoundedBox(L.headW - L.bezelW * 1.9, L.headH - L.bezelW * 1.9, 0.012 * S, 0.005 * S, 1, 2.2);
  const glassLens = markNamedPart(makeMesh('floodlight_pressure_lens', glassGeo, matGlass, false));
  glassLens.position.set(0, 0, L.headD * 0.5 - 0.014 * S);
  headOffset.add(glassLens);
  glassGeo.dispose();

  // ---- 7. Optional Dual Auxiliary Side Spot Pods (structure knob) ----
  if (dualLampMode) {
    const crossbarW = L.auxOffsetX * 2 + 0.08 * S;
    const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossbarW, 0.034 * S, 0.048 * S, 0.009 * S, 1, L.smooth));
    const crossbar = markNamedPart(makeMesh('aux_lamp_crossbar', crossbarGeo, matTrim));
    crossbar.position.set(0, L.yokeBaseY - 0.034 * S, 0);
    animGroup.add(crossbar);
    crossbarGeo.dispose();

    const auxShellGeo = makeLatheProfile([
      [0, -0.072 * S],
      [L.rAuxPod * 0.72, -0.072 * S],
      [L.rAuxPod * 0.96, -0.042 * S],
      [L.rAuxPod, 0.056 * S],
      [L.rAuxPod * 0.88, 0.072 * S],
      [0, 0.072 * S]
    ], 16);
    const auxBezelGeo = new THREE.TorusGeometry(L.rAuxPod * 0.88, 0.012 * S, 8, 16);
    const auxCoreGeo = new THREE.CylinderGeometry(L.rAuxPod * 0.56, L.rAuxPod * 0.56, 0.014 * S, 12);
    const auxGlassGeo = new THREE.CylinderGeometry(L.rAuxPod * 0.82, L.rAuxPod * 0.82, 0.010 * S, 14);
    const auxStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.11 * S, 0.034 * S, 0.007 * S, 1, L.smooth));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const podY = L.yokeBaseY + 0.078 * S;

      const stem = makeMesh(`aux_pod_stem_${tag}`, auxStemGeo, matSteel);
      stem.position.set(sx * L.auxOffsetX, L.yokeBaseY + 0.018 * S, 0);
      animGroup.add(stem);

      const pod = markNamedPart(makeMesh(`aux_spot_pod_${tag}`, auxShellGeo, matPrimary));
      pod.rotation.x = Math.PI / 2 - 0.08;
      pod.position.set(sx * L.auxOffsetX, podY, 0.010 * S);
      animGroup.add(pod);

      const bezel = makeMesh(`aux_spot_bezel_${tag}`, auxBezelGeo, matBrass);
      bezel.position.set(sx * L.auxOffsetX, podY + 0.006 * S, 0.078 * S);
      bezel.rotation.x = -0.08;
      animGroup.add(bezel);

      const podCore = makeMesh(`aux_spot_core_${tag}`, auxCoreGeo, matCore, false);
      podCore.rotation.x = Math.PI / 2 - 0.08;
      podCore.position.set(sx * L.auxOffsetX, podY + 0.005 * S, 0.068 * S);
      animGroup.add(podCore);

      const podGlass = makeMesh(`aux_spot_lens_${tag}`, auxGlassGeo, matGlass, false);
      podGlass.rotation.x = Math.PI / 2 - 0.08;
      podGlass.position.set(sx * L.auxOffsetX, podY + 0.007 * S, 0.084 * S);
      animGroup.add(podGlass);
    }
    auxShellGeo.dispose(); auxBezelGeo.dispose(); auxCoreGeo.dispose(); auxGlassGeo.dispose(); auxStemGeo.dispose();
  }

  // ---- 8. Sockets & Colliders ----
  addSocket('light_beam_fx', headOffset, [0, 0, L.headD * 0.5 + 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_mount', headOffset, [0, L.headH * 0.5 + 0.098 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('power_cable_port', animGroup, cablePortPos, [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_tripod_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headOffset, {
    name: 'col_floodlight_head',
    type: 'box',
    parentNode: headOffset,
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