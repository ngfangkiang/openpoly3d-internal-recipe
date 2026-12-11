// Asset: crt_glass_monitor | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted 1990s vinyl-chibi CRT glass monitor with curved phosphor screen, tilt-swivel stand,
// rear cathode housing, cooling louvers, I/O bay, optional glare hood, and clip-on side speakers.

export const meta = {
  id: 'crt_glass_monitor',
  name: 'Retro CRT Glass Monitor',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'display_screen', 'tilt_swivel', 'emissive_night', 'customizable_colorway'],
  sceneTags: ['retro', 'crt', 'monitor', 'computer', 'glass', 'screen', 'tech', 'desktop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the CRT chassis for placing desk toys, sticky notes, or webcams',
    slot_1: 'Rear I/O connector bay for VGA signal and AC power cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_beige',
      options: ['classic_beige', 'graphite_pro', 'amber_terminal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    screenWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasGlareHood: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasSideSpeakers: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Classic 90s Beige CRT',
      values: { colorway: 'classic_beige', accentColor: '', screenWidth: 0.44, hasGlareHood: false, hasSideSpeakers: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Amber Terminal',
      values: { colorway: 'amber_terminal', accentColor: '#FF9E2C', screenWidth: 0.36, hasGlareHood: false, hasSideSpeakers: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Studio Workstation CRT',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', screenWidth: 0.54, hasGlareHood: true, hasSideSpeakers: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late-Night Phosphor Glow',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', screenWidth: 0.46, hasGlareHood: true, hasSideSpeakers: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Multimedia Beige + Speakers',
      values: { colorway: 'classic_beige', accentColor: '#3FB950', screenWidth: 0.48, hasGlareHood: false, hasSideSpeakers: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mechanical_beige_keyboard',
    'retro_ball_mouse',
    'desktop_tower_pc',
    'floppy_disk_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeCurvedPatch, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_beige', 'graphite_pro', 'amber_terminal'], 'classic_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenWidth = clamp(options.screenWidth, 0.36, 0.54, 0.44);
  const hasGlareHood = Boolean(options.hasGlareHood);
  const hasSideSpeakers = Boolean(options.hasSideSpeakers);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, screenWidth, hasGlareHood, hasSideSpeakers, nightMode, scale: scaleVal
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
    classic_beige:  { shell: '#DDD4C2', sub: '#C4B9A5', dark: '#3D424A', metal: '#A6B0BC', phosphor: '#38E8C6', led: '#3FB950', screenBg: '#122624' },
    graphite_pro:   { shell: '#474E59', sub: '#363C46', dark: '#23272E', metal: '#B8C4D0', phosphor: '#00E5FF', led: '#00E5FF', screenBg: '#0E1C28' },
    amber_terminal: { shell: '#CFC4AF', sub: '#B3A68F', dark: '#36312B', metal: '#D4A24C', phosphor: '#FF9E2C', led: '#FF9E2C', screenBg: '#26190B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_beige;
  const phosphorHex = resolveHex(accentColor, pal.phosphor);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = screenWidth * S;
  const cabH = cabW * 0.86;
  const frontDepth = 0.145 * S;
  const rearDepth = 0.235 * S;
  const standFootH = 0.014 * S;
  const standBaseH = 0.036 * S;
  const standBaseW = cabW * 0.68;
  const standBaseD = 0.27 * S;
  const swivelNeckH = 0.048 * S;
  const pivotY = standFootH + standBaseH + swivelNeckH;
  const pivotZ = -0.022 * S;
  const cabCenterY = cabH * 0.5 + 0.014 * S;
  const screenW = cabW * 0.77;
  const screenH = cabH * 0.63;
  const screenCenterY = cabCenterY + cabH * 0.058;
  const bezelFrontZ = frontDepth * 0.5;
  const rearStartZ = -frontDepth * 0.5 + 0.014 * S;
  const rearEndZ = -frontDepth * 0.5 - rearDepth;
  const rFoot = 0.024 * S;
  const rNeck = 0.058 * S;
  const rDial = 0.0125 * S;
  const rLed = 0.006 * S;
  const hoodDepth = 0.115 * S;
  const spkW = 0.082 * S;
  const spkH = cabH * 0.68;
  const spkD = 0.115 * S;

  const L = strictLayout({
    S, cabW, cabH, frontDepth, rearDepth,
    standFootH, standBaseH, standBaseW, standBaseD, swivelNeckH,
    pivotY, pivotZ, cabCenterY, screenW, screenH, screenCenterY,
    bezelFrontZ, rearStartZ, rearEndZ,
    rFoot, rNeck, rDial, rLed, hoodDepth, spkW, spkH, spkD,
    hasGlareHood, hasSideSpeakers
  });

  const matShell = makeMat('mat_crt_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.54,
    metalness: 0.03,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.20,
    weathering: roleProfile.weatheringPreset,
    aoMode: 'warm'
  });
  const matShellSub = makeMat('mat_crt_shell_sub', 'secondary_trim', {
    color: pal.sub,
    roughness: 0.64,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset,
    aoMode: 'warm'
  });
  const matDarkTrim = makeMat('mat_crt_dark_trim', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.26,
    aoMode: 'cool'
  });
  const matMetal = makeMat('mat_crt_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_crt_glass', 'glass_clear', {
    color: '#B6E0F5',
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide,
    clearcoat: 0.92,
    clearcoatRoughness: 0.06,
    hdrClearcoat: 1.0,
    hdrClearcoatRoughness: 0.05,
    renderOrder: 4
  });
  const matLed = makeMat('mat_crt_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_crt_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.48, w * 0.08, w * 0.5, h * 0.5, w * 0.62);
    grad.addColorStop(0, 'rgba(255,255,255,0.14)');
    grad.addColorStop(1, 'rgba(0,0,0,0.48)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = phosphorHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = phosphorHex;
    ctx2d.fillRect(18, 18, w - 36, 36);
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('OP3D-OS v1.0 // CRT-15G', 30, 43, w - 60);

    ctx2d.fillStyle = phosphorHex;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('> SIGNAL: 60Hz RGB LOCK', 34, 88, w - 68);
    ctx2d.fillText('> TUBE: TRINITRON GLASS', 34, 118, w - 68);
    ctx2d.fillText('> STATUS: READY_', 34, 148, w - 68);

    ctx2d.strokeStyle = phosphorHex;
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    for (let i = 0; i <= 48; i++) {
      const px = 34 + (i / 48) * (w - 68);
      const py = 238 + Math.sin(i * 0.38) * 34 * Math.cos(i * 0.09);
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx2d.lineWidth = 1;
    for (let y = 24; y < h - 24; y += 6) {
      ctx2d.beginPath();
      ctx2d.moveTo(20, y);
      ctx2d.lineTo(w - 20, y);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = phosphorHex;
    ctx2d.fillRect(34, h - 56, (w - 68) * 0.68, 14);
    ctx2d.strokeStyle = phosphorHex;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(34, h - 56, w - 68, 14);
  }, {
    width: 512,
    height: 384,
    transparent: false,
    roughness: 0.22,
    metalness: 0.05,
    emissive: phosphorHex,
    emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: phosphorHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: phosphorHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_crt_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(10, 12, 16, 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(10, 26, 16, 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(10, 40, 16, 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OP-CRT', 36, 42, w - 44);
  }, { width: 192, height: 64, roughness: 0.30, metalness: 0.24 });

  const matRearSpecDecal = makeCanvasDecal('mat_crt_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8E3D5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2F36';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MODEL: CRT-15G', 18, 38, w - 36);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('AC 240V ~ 50Hz 85W', 18, 66, w - 36);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(18, 80, w - 36, 10);
    ctx2d.fillStyle = '#2B2F36';
    for (let i = 0; i < 18; i++) {
      ctx2d.fillRect(18 + i * 11, 98, (i % 3 === 0) ? 6 : 3, 22);
    }
  }, { width: 256, height: 136, roughness: 0.58, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_beige;
    const pHex = rHex(applied.accentColor, p.phosphor);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_crt_shell) matByName.mat_crt_shell.color.set(p.shell);
    if (matByName.mat_crt_shell_sub) matByName.mat_crt_shell_sub.color.set(p.sub);
    if (matByName.mat_crt_dark_trim) matByName.mat_crt_dark_trim.color.set(p.dark);
    if (matByName.mat_crt_metal) matByName.mat_crt_metal.color.set(p.metal);
    if (matByName.mat_crt_led) {
      matByName.mat_crt_led.color.set(lHex);
      setDayEmissive(matByName.mat_crt_led, lHex, 0.32);
      setNightEmissive(matByName.mat_crt_led, lHex, 1.45);
    }
    if (matByName.mat_crt_screen_decal) {
      setDayEmissive(matByName.mat_crt_screen_decal, pHex, 0.18);
      setNightEmissive(matByName.mat_crt_screen_decal, pHex, 0.95);
    }
  });

  // ---- 1. Pedestal Stand & Swivel Base (on animGroup) ----
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.95, 0],
    [L.rFoot, L.standFootH * 0.4],
    [L.rFoot * 0.88, L.standFootH + 0.004 * S],
    [0, L.standFootH + 0.004 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`crt_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkTrim);
      foot.position.set(sx * (L.standBaseW * 0.38), 0, L.pivotZ + sz * (L.standBaseD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const standBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.standBaseW, L.standBaseH, L.standBaseD, 0.015 * S,
    { segments: 2, smoothness: 2.4, taper: 0.90 }
  ));
  const standBase = markNamedPart(makeMesh('crt_stand_base', standBaseGeo, matShell));
  standBase.position.set(0, L.standFootH + L.standBaseH * 0.5, L.pivotZ);
  animGroup.add(standBase);
  standBaseGeo.dispose();

  const swivelRingGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.42, 0],
    [L.rNeck * 1.38, 0.014 * S],
    [L.rNeck * 1.12, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const swivelRing = markNamedPart(makeMesh('crt_swivel_ring', swivelRingGeo, matShellSub));
  swivelRing.position.set(0, L.standFootH + L.standBaseH - 0.004 * S, L.pivotZ);
  animGroup.add(swivelRing);
  swivelRingGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 0.92, 0],
    [L.rNeck * 0.80, L.swivelNeckH * 0.38],
    [L.rNeck * 1.04, L.swivelNeckH * 0.88],
    [L.rNeck * 0.96, L.swivelNeckH + 0.022 * S],
    [0, L.swivelNeckH + 0.022 * S]
  ], 16);
  const swivelNeck = markNamedPart(makeMesh('crt_swivel_neck', neckGeo, matDarkTrim));
  swivelNeck.position.set(0, L.standFootH + L.standBaseH + 0.006 * S, L.pivotZ);
  animGroup.add(swivelNeck);
  neckGeo.dispose();

  // ---- 2. Articulated Tilt-Swivel Monitor Head ----
  const tiltPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-18, 12], y: [-35, 35] }
  }));
  const tiltOffset = makeOffsetGroup(tiltPivot, 'monitor_tilt_offset', { rot: [-0.055, 0, 0] });

  const cradleGeo = makeRoundedBox(L.cabW * 0.44, 0.036 * S, 0.14 * S, 0.012 * S, { segments: 2, smoothness: 2.3, taper: 1.08 });
  const cradleMesh = makeMesh('crt_tilt_cradle', cradleGeo, matShellSub);
  cradleMesh.position.set(0, 0.014 * S, 0.004 * S);
  tiltOffset.add(cradleMesh);
  cradleGeo.dispose();

  // Front Bezel Housing (true hollow recess for screen)
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.cabW, L.cabH, L.frontDepth,
    L.cabW * 0.095, 0.044 * S, 0.018 * S,
    { upAxis: '+z' }
  ));
  const bezelMesh = markNamedPart(makeMesh('crt_front_bezel', bezelGeo, matShell));
  bezelMesh.position.set(0, L.cabCenterY, 0);
  tiltOffset.add(bezelMesh);
  bezelGeo.dispose();

  // Inner Dark CRT Mask Frame
  const maskGeo = makeRecessedPanel(
    L.screenW + 0.024 * S, L.screenH + 0.024 * S, 0.030 * S,
    0.014 * S, 0.022 * S, 0.006 * S,
    { upAxis: '+z' }
  );
  const maskMesh = markNamedPart(makeMesh('crt_inner_mask', maskGeo, matDarkTrim));
  maskMesh.position.set(0, L.screenCenterY, L.bezelFrontZ - 0.026 * S);
  tiltOffset.add(maskMesh);
  maskGeo.dispose();

  // Curved Phosphor Display Surface (opaque behind glass)
  const screenGeo = makeCurvedPatch(L.screenW, L.screenH, 0.010 * S, 0.40, 0.34, { segX: 12, segY: 10, oval: 0.08 });
  const screenMesh = markNamedPart(makeMesh('crt_phosphor_screen', screenGeo, matScreenDecal, false));
  screenMesh.position.set(0, L.screenCenterY, L.bezelFrontZ - 0.028 * S);
  tiltOffset.add(screenMesh);
  screenGeo.dispose();

  // Curved Glossy CRT Glass Tube Front
  const glassGeo = makeCurvedPatch(L.screenW + 0.006 * S, L.screenH + 0.006 * S, 0.006 * S, 0.44, 0.38, { segX: 14, segY: 12, oval: 0.08 });
  const glassMesh = markNamedPart(makeMesh('crt_glass_tube', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.screenCenterY, L.bezelFrontZ - 0.020 * S);
  tiltOffset.add(glassMesh);
  glassGeo.dispose();

  // Mid-Chassis Seam Collar
  const seamCollarGeo = makeRoundedBox(L.cabW * 0.96, L.cabH * 0.95, 0.024 * S, 0.014 * S, { segments: 2, smoothness: 2.5 });
  const seamCollar = makeMesh('crt_mid_collar', seamCollarGeo, matDarkTrim);
  seamCollar.position.set(0, L.cabCenterY, L.rearStartZ - 0.004 * S);
  tiltOffset.add(seamCollar);
  seamCollarGeo.dispose();

  // Tapered Rear Cathode-Ray Tube Housing (lofted along +Z from rear cap to front bezel)
  const rearLoftGeo = makeLoftSurface(
    [
      [0, L.cabCenterY - 0.010 * S, L.rearEndZ],
      [0, L.cabCenterY - 0.006 * S, L.rearEndZ + L.rearDepth * 0.28],
      [0, L.cabCenterY, L.rearStartZ - L.rearDepth * 0.32],
      [0, L.cabCenterY, L.rearStartZ]
    ],
    [
      { t: 0.0, profile: 'rect', scaleX: L.cabW * 0.24, scaleY: L.cabH * 0.24 },
      { t: 0.28, profile: 'rect', scaleX: L.cabW * 0.31, scaleY: L.cabH * 0.31 },
      { t: 0.68, profile: 'rect', scaleX: L.cabW * 0.42, scaleY: L.cabH * 0.42 },
      { t: 1.0, profile: 'rect', scaleX: L.cabW * 0.47, scaleY: L.cabH * 0.46 }
    ],
    { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
  );
  const rearHousing = markNamedPart(makeMesh('crt_rear_housing', rearLoftGeo, matShellSub));
  tiltOffset.add(rearHousing);
  rearLoftGeo.dispose();

  // Top Cooling Louver Vents (Top-Down & Back-3/4 Detail)
  const topVentGeo = makeRoundedBox(L.cabW * 0.50, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.8);
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    const vz = L.rearStartZ - 0.028 * S - t * (L.rearDepth * 0.56);
    const vy = L.cabCenterY + L.cabH * (0.435 - t * 0.115);
    const vent = makeMesh(`crt_top_vent_${i + 1}`, topVentGeo, matDarkTrim);
    vent.position.set(0, vy, vz);
    vent.rotation.x = 0.24;
    tiltOffset.add(vent);
  }
  topVentGeo.dispose();

  // Side Cooling Louver Ribs
  const sideVentGeo = makeRoundedBox(0.012 * S, 0.014 * S, L.rearDepth * 0.44, 0.003 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const sv = makeMesh(`crt_side_vent_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sideVentGeo, matDarkTrim);
      sv.position.set(
        sx * (L.cabW * 0.415),
        L.cabCenterY + (0.04 - i * 0.036) * S,
        L.rearStartZ - L.rearDepth * 0.36
      );
      sv.rotation.y = sx * -0.22;
      tiltOffset.add(sv);
    }
  }
  sideVentGeo.dispose();

  // ---- 3. Front Control Chin Panel (Power Button, LED, Rotary Dials, Brand Badge) ----
  const chinY = L.cabCenterY - L.cabH * 0.395;
  const ctrlTrayGeo = makeRoundedBox(L.cabW * 0.44, 0.034 * S, 0.014 * S, 0.005 * S, 1, 2.8);
  const ctrlTray = makeMesh('crt_control_tray', ctrlTrayGeo, matShellSub);
  ctrlTray.position.set(L.cabW * 0.21, chinY, L.bezelFrontZ + 0.003 * S);
  tiltOffset.add(ctrlTray);
  ctrlTrayGeo.dispose();

  const pwrBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 3.0));
  const pwrBtn = markNamedPart(makeMesh('crt_power_button', pwrBtnGeo, matShell));
  pwrBtn.position.set(L.cabW * 0.35, chinY, L.bezelFrontZ + 0.009 * S);
  tiltOffset.add(pwrBtn);
  pwrBtnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledMesh = markNamedPart(makeMesh('crt_power_led', ledGeo, matLed, false));
  ledMesh.position.set(L.cabW * 0.285, chinY, L.bezelFrontZ + 0.010 * S);
  tiltOffset.add(ledMesh);
  ledGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.013 * S],
    [L.rDial * 0.82, 0.017 * S],
    [0, 0.017 * S]
  ], 14);
  for (const [idx, dx] of [[1, L.cabW * 0.16], [2, L.cabW * 0.22]]) {
    const dial = makeMesh(`crt_control_dial_${idx}`, dialGeo, matMetal);
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(dx, chinY, L.bezelFrontZ + 0.006 * S);
    tiltOffset.add(dial);
  }
  dialGeo.dispose();

  const miniBtnGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.012 * S, 0.0025 * S, 1, 2.8);
  for (const [idx, bx] of [[1, L.cabW * 0.055], [2, L.cabW * 0.098]]) {
    const mBtn = makeMesh(`crt_menu_btn_${idx}`, miniBtnGeo, matDarkTrim);
    mBtn.position.set(bx, chinY, L.bezelFrontZ + 0.008 * S);
    tiltOffset.add(mBtn);
  }
  miniBtnGeo.dispose();

  mountSurfaceDecal('crt_brand_badge', bezelMesh, matBadgeDecal, [0.095 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [-L.cabW * 0.30, -L.cabH * 0.395],
    surfaceOffset: 0.0045 * S,
    parent: tiltOffset
  });

  // ---- 4. Rear I/O Bay, VGA Port, AC Socket, Power Cord & Spec Label ----
  const ioBayGeo = makeRecessedPanel(L.cabW * 0.34, 0.064 * S, 0.022 * S, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' });
  const ioBay = markNamedPart(makeMesh('crt_rear_io_bay', ioBayGeo, matDarkTrim));
  ioBay.position.set(0, L.cabCenterY - L.cabH * 0.145, L.rearEndZ + 0.004 * S);
  tiltOffset.add(ioBay);
  ioBayGeo.dispose();

  const vgaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.020 * S, 0.008 * S], [0.020 * S, 0.008 * S], [0.016 * S, -0.008 * S], [-0.016 * S, -0.008 * S]],
    0.014 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const vgaPort = makeMesh('crt_vga_port', vgaGeo, matMetal);
  vgaPort.position.set(-0.032 * S, L.cabCenterY - L.cabH * 0.145, L.rearEndZ - 0.004 * S);
  tiltOffset.add(vgaPort);
  vgaGeo.dispose();

  const acGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.8);
  const acSocket = makeMesh('crt_ac_socket', acGeo, matShellSub);
  acSocket.position.set(0.034 * S, L.cabCenterY - L.cabH * 0.145, L.rearEndZ - 0.003 * S);
  tiltOffset.add(acSocket);
  acGeo.dispose();

  const cordGeo = makeTaperedTube(
    [
      [0.034 * S, L.cabCenterY - L.cabH * 0.145, L.rearEndZ + 0.006 * S],
      [0.036 * S, L.cabCenterY - L.cabH * 0.175, L.rearEndZ - 0.038 * S],
      [0.052 * S, L.cabCenterY - L.cabH * 0.34, L.rearEndZ - 0.048 * S],
      [0.025 * S, 0.018 * S, L.rearEndZ + 0.025 * S]
    ],
    [0.0085 * S, 0.007 * S, 0.0065 * S, 0.0065 * S],
    14, 8, { capEnds: true }
  );
  const powerCord = makeMesh('crt_power_cord', cordGeo, matDarkTrim);
  tiltOffset.add(powerCord);
  cordGeo.dispose();

  mountSurfaceDecal('crt_rear_spec_label', rearHousing, matRearSpecDecal, [0.105 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [0, 0.042 * S],
    surfaceOffset: 0.0045 * S,
    parent: tiltOffset
  });

  // ---- 5. Optional Studio Anti-Glare Hood (Structure Knob 1) ----
  if (hasGlareHood) {
    const hoodThick = 0.014 * S;
    const hoodTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.014 * S, hoodThick, L.hoodDepth, 0.005 * S, 1, 2.8));
    const hoodTop = markNamedPart(makeMesh('crt_glare_hood_top', hoodTopGeo, matDarkTrim));
    hoodTop.position.set(0, L.cabCenterY + L.cabH * 0.5 + hoodThick * 0.25, L.bezelFrontZ + L.hoodDepth * 0.5 - 0.018 * S);
    tiltOffset.add(hoodTop);
    hoodTopGeo.dispose();

    const cheekPts = [
      [-L.hoodDepth * 0.5, L.cabH * 0.38],
      [L.hoodDepth * 0.5, L.cabH * 0.38],
      [L.hoodDepth * 0.26, -L.cabH * 0.38],
      [-L.hoodDepth * 0.5, -L.cabH * 0.38]
    ];
    const cheekGeo = makeBeveledExtrude(cheekPts, hoodThick, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 });
    const clipGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.036 * S, 0.003 * S, 1, 2.8);
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`crt_glare_hood_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matDarkTrim);
      cheek.position.set(sx * (L.cabW * 0.5 + hoodThick * 0.15), L.cabCenterY + L.cabH * 0.11, L.bezelFrontZ + L.hoodDepth * 0.5 - 0.018 * S);
      tiltOffset.add(cheek);

      const clip = makeMesh(`crt_hood_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matMetal);
      clip.position.set(sx * (L.cabW * 0.34), L.cabCenterY + L.cabH * 0.5 + hoodThick * 0.65, L.bezelFrontZ - 0.012 * S);
      tiltOffset.add(clip);
    }
    cheekGeo.dispose();
    clipGeo.dispose();
  }

  // ---- 6. Optional Clip-On Multimedia Side Speakers (Structure Knob 2) ----
  if (hasSideSpeakers) {
    const spkBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spkW, L.spkH, L.spkD, 0.012 * S, { segments: 2, smoothness: 2.4, taper: 0.94 }));
    const spkGrilleGeo = makeRecessedPanel(L.spkW * 0.78, L.spkH * 0.74, 0.014 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '+z' });
    const spkBracketGeo = makeRoundedBox(0.032 * S, L.spkH * 0.32, 0.048 * S, 0.005 * S, 1, 2.8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const spkX = sx * (L.cabW * 0.5 + L.spkW * 0.5 + 0.006 * S);
      const spk = markNamedPart(makeMesh(`crt_speaker_${tag}`, spkBodyGeo, matShell));
      spk.position.set(spkX, L.cabCenterY - 0.010 * S, -0.006 * S);
      tiltOffset.add(spk);

      const grille = makeMesh(`crt_speaker_grille_${tag}`, spkGrilleGeo, matDarkTrim);
      grille.position.set(spkX, L.cabCenterY + 0.006 * S, -0.006 * S + L.spkD * 0.5 + 0.002 * S);
      tiltOffset.add(grille);

      const bracket = makeMesh(`crt_speaker_bracket_${tag}`, spkBracketGeo, matShellSub);
      bracket.position.set(sx * (L.cabW * 0.5), L.cabCenterY - 0.010 * S, -0.016 * S);
      tiltOffset.add(bracket);
    }
    spkBodyGeo.dispose();
    spkGrilleGeo.dispose();
    spkBracketGeo.dispose();

    const spkVolGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0.0075 * S, 0.013 * S], [0, 0.013 * S]
    ], 12);
    const spkVol = makeMesh('crt_speaker_vol_r', spkVolGeo, matMetal);
    spkVol.rotation.x = Math.PI * 0.5;
    spkVol.position.set(-(L.cabW * 0.5 + L.spkW * 0.5 + 0.006 * S), L.cabCenterY - L.spkH * 0.42, -0.006 * S + L.spkD * 0.5 + 0.002 * S);
    tiltOffset.add(spkVol);
    spkVolGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Collider ----
  addSocket('top_stack', tiltOffset, [0, L.cabCenterY + L.cabH * 0.5 + (hasGlareHood ? 0.016 * S : 0), -0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', tiltOffset, [0, L.cabCenterY - L.cabH * 0.145, L.rearEndZ - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_crt_monitor',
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