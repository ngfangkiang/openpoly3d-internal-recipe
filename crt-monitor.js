// Asset: crt_monitor | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky 90s desktop CRT monitor on a tilt-swivel turntable stand with recessed convex glass tube, phosphor terminal UI, rear tapered cowl & I/O bay, optional clip-on speakers & glare hood.

export const meta = {
  id: 'crt_monitor',
  name: 'Retro CRT Monitor',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_display', 'tilt_swivel_stand', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'crt', 'monitor', 'computer', 'terminal', 'vintage', 'desk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper crown of the CRT housing for stacking figurines, sticky notes, or desk props',
    rear_port: 'Rear I/O bay VGA and AC power anchor for cable attachment',
    side_mount: 'Right bezel edge anchor for sticky notes, lightbar, or mini webcam'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_beige',
      options: ['classic_beige', 'charcoal_pvm', 'atomic_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    screenSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasSideSpeakers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGlareHood: {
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
      values: { colorway: 'classic_beige', accentColor: '', screenSize: 1.0, hasSideSpeakers: true, hasGlareHood: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Terminal',
      values: { colorway: 'classic_beige', accentColor: '', screenSize: 0.85, hasSideSpeakers: false, hasGlareHood: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Broadcast PVM Workstation',
      values: { colorway: 'charcoal_pvm', accentColor: '', screenSize: 1.20, hasSideSpeakers: true, hasGlareHood: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Phosphor Glow',
      values: { colorway: 'atomic_teal', accentColor: '#00E5FF', screenSize: 1.05, hasSideSpeakers: true, hasGlareHood: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hooded Studio Monitor',
      values: { colorway: 'charcoal_pvm', accentColor: '#FF9E2C', screenSize: 1.10, hasSideSpeakers: false, hasGlareHood: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mechanical_beige_keyboard',
    'retro_ball_mouse',
    'floppy_disk_box',
    'desktop_tower_pc'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeLoftSurface, makeCurvedPatch, makeBeveledExtrude, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_beige', 'charcoal_pvm', 'atomic_teal'], 'classic_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenSize = clamp(options.screenSize, 0.85, 1.25, 1.0);
  const hasSideSpeakers = options.hasSideSpeakers !== undefined ? Boolean(options.hasSideSpeakers) : true;
  const hasGlareHood = options.hasGlareHood !== undefined ? Boolean(options.hasGlareHood) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, screenSize, hasSideSpeakers, hasGlareHood, nightMode, scale: scaleVal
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
    classic_beige: { shell: '#DDD5C0', trim: '#524D45', inner: '#272A2E', metal: '#B4BEC8', glow: '#39FF88', screenBg: '#10241A' },
    charcoal_pvm:  { shell: '#3E444E', trim: '#282C33', inner: '#1C2026', metal: '#B8C4D0', glow: '#00E5FF', screenBg: '#0E1F2A' },
    atomic_teal:   { shell: '#3A9496', trim: '#EAE2CE', inner: '#21292E', metal: '#C0CAD4', glow: '#FF9E2C', screenBg: '#241B10' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_beige;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const monW = 0.44 * screenSize * S;
  const monH = 0.37 * screenSize * S;
  const frontD = 0.16 * S;
  const rearD = 0.22 * S;
  const bezelBorder = 0.036 * screenSize * S;
  const recessD = 0.036 * S;
  const chinH = 0.054 * screenSize * S;
  const footH = 0.012 * S;
  const baseW = monW * 0.74;
  const baseH = 0.032 * S;
  const baseD = 0.27 * S;
  const neckH = 0.056 * S;
  const pivotY = footH * 0.7 + baseH + neckH * 0.72;
  const monCenterY = monH * 0.5 + 0.014 * S;
  const frontZ = 0.045 * S;
  const frontFaceZ = frontZ + frontD * 0.5;
  const rearStartZ = frontZ - frontD * 0.34;
  const rearTailZ = frontZ - frontD * 0.5 - rearD;
  const rearTailW = monW * 0.48;
  const rearTailH = monH * 0.48;
  const screenW = monW - bezelBorder * 2.15;
  const screenH = monH - bezelBorder * 2.15 - chinH * 0.35;
  const screenCenterY = monCenterY + chinH * 0.22;
  const hoodThick = 0.014 * S;
  const hoodDepth = 0.105 * S;
  const spkW = 0.072 * S;
  const spkH = monH * 0.62;
  const spkD = 0.095 * S;

  const L = strictLayout({
    S, monW, monH, frontD, rearD, bezelBorder, recessD, chinH,
    footH, baseW, baseH, baseD, neckH, pivotY, monCenterY,
    frontZ, frontFaceZ, rearStartZ, rearTailZ, rearTailW, rearTailH,
    screenW, screenH, screenCenterY, hoodThick, hoodDepth, spkW, spkH, spkD,
    hasSideSpeakers, hasGlareHood
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matShell = makeMat('mat_crt_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.48, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_crt_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.05
  });
  const matInner = makeMat('mat_crt_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_crt_rubber', 'secondary_trim', {
    color: '#2B2E33', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_crt_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matVgaBlue = makeMat('mat_crt_vga', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.46, metalness: 0.06
  });
  const matGlass = makeMat('mat_crt_glass', 'glass_clear', {
    color: '#A8D8EA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.22, depthWrite: false
  });
  const matLed = makeMat('mat_crt_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_crt_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.48, w * 0.05, w * 0.5, h * 0.5, w * 0.65);
    grad.addColorStop(0, 'rgba(255,255,255,0.10)');
    grad.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('POLY-DOS v1.0 // READY', 38, 66, w - 76);

    ctx2d.font = '18px monospace';
    ctx2d.fillText('MEM: 640K OK   CRT: 60Hz', 38, 106, w - 76);
    ctx2d.fillText('C:\\> RUN DIAGNOSTICS.EXE', 38, 144, w - 76);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i <= 40; i++) {
      const px = 42 + (i / 40) * (w - 84);
      const py = h * 0.64 + Math.sin(i * 0.55) * 34 * Math.cos(i * 0.18);
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(38, h - 72, 18, 26);

    ctx2d.fillStyle = 'rgba(0,0,0,0.22)';
    for (let y = 0; y < h; y += 6) {
      ctx2d.fillRect(0, y, w, 2);
    }
  }, {
    width: 512,
    height: 384,
    transparent: false,
    roughness: 0.22,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.10 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matRearLabel = makeCanvasDecal('mat_crt_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6E2D5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2E33';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('MODEL OP-17CRT', 20, 44, w - 40);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('AC 100-240V ~ 50/60Hz', 20, 76, w - 40);
    ctx2d.fillText('CLASS B DIGITAL DEVICE', 20, 102, w - 40);
  }, { width: 256, height: 128, roughness: 0.56, metalness: 0.06 });

  const matBadgeDecal = makeCanvasDecal('mat_crt_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#39FF88';
    ctx2d.fillRect(10, 14, 16, h - 28);
    ctx2d.fillStyle = '#E8ECF0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OPENPOLY', 36, 42, w - 48);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_beige;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crt_shell) matByName.mat_crt_shell.color.set(p.shell);
    if (matByName.mat_crt_trim) matByName.mat_crt_trim.color.set(p.trim);
    if (matByName.mat_crt_inner) matByName.mat_crt_inner.color.set(p.inner);
    if (matByName.mat_crt_metal) matByName.mat_crt_metal.color.set(p.metal);
    if (matByName.mat_crt_led) {
      matByName.mat_crt_led.color.set(gHex);
      setDayEmissive(matByName.mat_crt_led, gHex, 0.32);
      setNightEmissive(matByName.mat_crt_led, gHex, 1.65);
    }
    if (matByName.mat_crt_screen_decal) {
      setDayEmissive(matByName.mat_crt_screen_decal, gHex, 0.24);
      setNightEmissive(matByName.mat_crt_screen_decal, gHex, 1.10);
    }
  });

  // 1. Swivel Turntable Stand Base (animGroup)
  const footGeo = makeRoundedBox(0.044 * S, L.footH, 0.044 * S, 0.004 * S, { segments: 1, smoothness: 2.6 });
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.38), L.footH * 0.5, sz * (L.baseD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.012 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.92
  }));
  const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matShell));
  plinthMesh.position.set(0, L.footH * 0.7 + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rNeckBase = Math.min(L.baseW, L.baseD) * 0.34;
  const rNeckCup = rNeckBase * 0.78;
  const neckCupGeo = makeLatheProfile([
    [0, 0],
    [rNeckBase, 0],
    [rNeckBase * 0.96, L.neckH * 0.28],
    [rNeckCup * 0.86, L.neckH * 0.62],
    [rNeckCup, L.neckH],
    [0, L.neckH]
  ], 20);
  const neckCupMesh = markNamedPart(makeMesh('stand_swivel_collar', neckCupGeo, matTrim));
  neckCupMesh.position.set(0, L.footH * 0.7 + L.baseH - 0.010 * S, 0);
  animGroup.add(neckCupMesh);
  neckCupGeo.dispose();

  // 2. Tilt-Swivel Articulated Monitor Head
  const tiltPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-15, 12], y: [-35, 35] }
  }));
  const tiltOffset = makeOffsetGroup(tiltPivot, 'monitor_tilt_offset', { rot: [-0.045, 0, 0] });

  const rPivotBall = rNeckCup * 0.82;
  const ballGeo = makeLatheProfile([
    [0, -rPivotBall * 0.32],
    [rPivotBall * 0.88, -rPivotBall * 0.12],
    [rPivotBall, rPivotBall * 0.28],
    [rPivotBall * 0.92, rPivotBall * 0.62],
    [0, rPivotBall * 0.68]
  ], 18);
  const ballMesh = makeMesh('crt_tilt_ball', ballGeo, matTrim);
  ballMesh.position.set(0, 0.004 * S, 0);
  tiltOffset.add(ballMesh);
  ballGeo.dispose();

  // Primary Front Bezel Housing (Recessed CRT Screen Bay)
  const frontBezelGeo = makeRecessedPanel(L.monW, L.monH, L.frontD, L.bezelBorder, L.recessD, 0.016 * S, { upAxis: '+z' });
  const frontBezelMesh = markNamedPart(makeMesh('crt_front_bezel', frontBezelGeo, matShell));
  frontBezelMesh.position.set(0, L.monCenterY, L.frontZ);
  tiltOffset.add(frontBezelMesh);
  frontBezelGeo.dispose();

  // Inner Dark CRT Mask & Recessed Phosphor Screen Backing
  const innerMaskGeo = makeRoundedBox(L.screenW + 0.016 * S, L.screenH + 0.016 * S, 0.014 * S, 0.006 * S, { segments: 1, smoothness: 2.6 });
  const innerMaskMesh = makeMesh('crt_inner_mask', innerMaskGeo, matInner);
  innerMaskMesh.position.set(0, L.screenCenterY, L.frontFaceZ - L.recessD + 0.004 * S);
  tiltOffset.add(innerMaskMesh);
  innerMaskGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.screenW, L.screenH, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.8 });
  const screenBackMesh = markNamedPart(makeMesh('crt_screen_backing', screenBackGeo, matInner));
  screenBackMesh.position.set(0, L.screenCenterY, L.frontFaceZ - L.recessD + 0.012 * S);
  tiltOffset.add(screenBackMesh);
  screenBackGeo.dispose();

  mountSurfaceDecal('crt_screen_display', screenBackMesh, matScreenDecal, [L.screenW * 0.95, L.screenH * 0.95], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: tiltOffset
  });

  // Convex Curved CRT Glass Glaze
  const glassDomeGeo = makeCurvedPatch(L.screenW * 0.96, L.screenH * 0.96, 0.007 * S, 0.24 / S, 0.20 / S, {
    segX: 12, segY: 10, oval: 0.08
  });
  const glassDomeMesh = markNamedPart(makeMesh('crt_glass_dome', glassDomeGeo, matGlass, false));
  glassDomeMesh.position.set(0, L.screenCenterY, L.frontFaceZ - L.recessD + 0.028 * S);
  tiltOffset.add(glassDomeMesh);
  glassDomeGeo.dispose();

  // Sculpted Lower Control Chin Fascia
  const chinFasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW - 0.024 * S, L.chinH, 0.018 * S, 0.006 * S, {
    segments: 1, smoothness: 2.5
  }));
  const chinFasciaMesh = markNamedPart(makeMesh('crt_chin_fascia', chinFasciaGeo, matShell));
  chinFasciaMesh.position.set(0, L.monCenterY - L.monH * 0.5 + L.chinH * 0.52, L.frontFaceZ + 0.003 * S);
  tiltOffset.add(chinFasciaMesh);
  chinFasciaGeo.dispose();

  // Brand Badge & Decal on Chin Left
  const badgePlateGeo = makeRoundedBox(0.086 * S, 0.022 * S, 0.008 * S, 0.003 * S, { segments: 1, smoothness: 2.6 });
  const badgePlateMesh = makeMesh('crt_brand_badge', badgePlateGeo, matMetal);
  badgePlateMesh.position.set(-L.monW * 0.30, L.monCenterY - L.monH * 0.5 + L.chinH * 0.52, L.frontFaceZ + 0.013 * S);
  tiltOffset.add(badgePlateMesh);
  badgePlateGeo.dispose();

  mountSurfaceDecal('crt_brand_decal', badgePlateMesh, matBadgeDecal, [0.078 * S, 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: tiltOffset
  });

  // Chin Controls: 3 OSD Push Buttons, 2 Knurled Rotary Dials, Square Power Button & Glowing LED
  const chinCtrlY = L.monCenterY - L.monH * 0.5 + L.chinH * 0.52;
  const osdBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.012 * S, 0.003 * S, { segments: 1, smoothness: 2.6 }));
  for (let i = 0; i < 3; i++) {
    const btn = makeMesh(`crt_osd_btn_${i + 1}`, osdBtnGeo, matTrim);
    btn.position.set(-0.045 * S + i * 0.026 * S, chinCtrlY, L.frontFaceZ + 0.014 * S);
    tiltOffset.add(btn);
  }
  osdBtnGeo.dispose();

  const rDial = 0.011 * S;
  const dialGeo = makeLatheProfile([
    [0, 0],
    [rDial, 0],
    [rDial, 0.010 * S],
    [rDial * 0.86, 0.014 * S],
    [0, 0.014 * S]
  ], 12);
  for (const [idx, dx] of [[1, 0.055 * S], [2, 0.088 * S]]) {
    const dial = makeMesh(`crt_rotary_dial_${idx}`, dialGeo, matTrim);
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(dx, chinCtrlY, L.frontFaceZ + 0.008 * S);
    tiltOffset.add(dial);
  }
  dialGeo.dispose();

  const pwrBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.4 }));
  const pwrBtn = markNamedPart(makeMesh('crt_power_button', pwrBtnGeo, matMetal));
  pwrBtn.position.set(L.monW * 0.36, chinCtrlY, L.frontFaceZ + 0.014 * S);
  tiltOffset.add(pwrBtn);
  pwrBtnGeo.dispose();

  const rLed = 0.0065 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 10, 8);
  const ledMesh = markNamedPart(makeMesh('crt_power_led', ledGeo, matLed, false));
  ledMesh.position.set(L.monW * 0.28, chinCtrlY, L.frontFaceZ + 0.014 * S);
  tiltOffset.add(ledMesh);
  ledGeo.dispose();

  // 3. Tapered Rear Cathode-Ray Tube Cowl & Back-3/4 + Top-Down Detailing
  const rearPath = [
    [0, L.monCenterY, L.rearStartZ],
    [0, L.monCenterY + 0.004 * S, L.rearStartZ - L.rearD * 0.38],
    [0, L.monCenterY - 0.006 * S, L.rearStartZ - L.rearD * 0.78],
    [0, L.monCenterY - 0.010 * S, L.rearTailZ]
  ];
  const rearStations = [
    { t: 0.0, profile: 'rect', scaleX: L.monW * 0.45, scaleY: L.monH * 0.45 },
    { t: 0.38, profile: 'rect', scaleX: L.monW * 0.39, scaleY: L.monH * 0.39 },
    { t: 0.78, profile: 'rect', scaleX: L.rearTailW * 0.56, scaleY: L.rearTailH * 0.56 },
    { t: 1.0, profile: 'rect', scaleX: L.rearTailW * 0.48, scaleY: L.rearTailH * 0.48 }
  ];
  const rearCowlGeo = makeLoftSurface(rearPath, rearStations, {
    tubularSeg: 10, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const rearCowlMesh = markNamedPart(makeMesh('crt_rear_cowl', rearCowlGeo, matShell));
  tiltOffset.add(rearCowlMesh);
  rearCowlGeo.dispose();

  // Top Cooling Louver Slats (Top-Down Visual Polish)
  const ventW = L.monW * 0.56;
  const ventGeo = makeRoundedBox(ventW, 0.008 * S, 0.012 * S, 0.002 * S, { segments: 1, smoothness: 2.6 });
  for (let vi = 0; vi < 6; vi++) {
    const vz = L.frontZ - 0.02 * S - vi * 0.024 * S;
    const vy = L.monCenterY + L.monH * 0.47 - vi * 0.0075 * S;
    const vent = makeMesh(`crt_top_vent_${vi + 1}`, ventGeo, matInner);
    vent.position.set(0, vy, vz);
    vent.rotation.x = 0.24;
    tiltOffset.add(vent);
  }
  ventGeo.dispose();

  // Rear Tail Cap, Molded Top Carry Handle & Recessed I/O Bay (Back-3/4 Polish)
  const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearTailW * 0.94, L.rearTailH * 0.94, 0.032 * S, 0.010 * S, {
    segments: 1, smoothness: 2.5
  }));
  const rearCapMesh = markNamedPart(makeMesh('crt_rear_cap', rearCapGeo, matShell));
  rearCapMesh.position.set(0, L.monCenterY - 0.010 * S, L.rearTailZ + 0.008 * S);
  tiltOffset.add(rearCapMesh);
  rearCapGeo.dispose();

  const rearIoGeo = makeRecessedPanel(L.rearTailW * 0.72, L.rearTailH * 0.44, 0.026 * S, 0.012 * S, 0.016 * S, 0.004 * S, { upAxis: '-z' });
  const rearIoMesh = markNamedPart(makeMesh('crt_rear_io_bay', rearIoGeo, matTrim));
  rearIoMesh.position.set(0, L.monCenterY - L.rearTailH * 0.20, L.rearTailZ - 0.010 * S);
  tiltOffset.add(rearIoMesh);
  rearIoGeo.dispose();

  const vgaPortGeo = makeRoundedBox(0.038 * S, 0.018 * S, 0.014 * S, 0.003 * S, { segments: 1, smoothness: 2.6 });
  const vgaPort = makeMesh('crt_vga_port', vgaPortGeo, matVgaBlue);
  vgaPort.position.set(-L.rearTailW * 0.14, L.monCenterY - L.rearTailH * 0.20, L.rearTailZ - 0.016 * S);
  tiltOffset.add(vgaPort);
  vgaPortGeo.dispose();

  const rScrew = 0.0045 * S;
  const screwGeo = new THREE.CylinderGeometry(rScrew, rScrew, 0.012 * S, 8);
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`crt_vga_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matMetal);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(-L.rearTailW * 0.14 + sx * 0.024 * S, L.monCenterY - L.rearTailH * 0.20, L.rearTailZ - 0.018 * S);
    tiltOffset.add(screw);
  }
  screwGeo.dispose();

  const acPortGeo = makeRoundedBox(0.034 * S, 0.024 * S, 0.014 * S, 0.003 * S, { segments: 1, smoothness: 2.6 });
  const acPort = makeMesh('crt_power_inlet', acPortGeo, matRubber);
  acPort.position.set(L.rearTailW * 0.14, L.monCenterY - L.rearTailH * 0.20, L.rearTailZ - 0.016 * S);
  tiltOffset.add(acPort);
  acPortGeo.dispose();

  mountSurfaceDecal('crt_rear_spec_plate', rearCapMesh, matRearLabel, [L.rearTailW * 0.58, L.rearTailH * 0.26], {
    face: '-z',
    offsetUV: [0, 0.038 * S],
    surfaceOffset: 0.0045 * S,
    parent: tiltOffset
  });

  // 4. Optional Structure Knob: Broadcast Anti-Glare Hood
  if (L.hasGlareHood) {
    const hoodTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW + L.hoodThick * 2, L.hoodThick, L.hoodDepth, 0.004 * S, {
      segments: 1, smoothness: 2.5
    }));
    const hoodTop = markNamedPart(makeMesh('crt_glare_hood_top', hoodTopGeo, matTrim));
    hoodTop.position.set(0, L.monCenterY + L.monH * 0.5 + L.hoodThick * 0.35, L.frontFaceZ + L.hoodDepth * 0.42);
    tiltOffset.add(hoodTop);
    hoodTopGeo.dispose();

    const cheekPts = [
      [0, -L.monH * 0.42],
      [L.hoodDepth * 0.62, -L.monH * 0.34],
      [L.hoodDepth, L.monH * 0.46],
      [0, L.monH * 0.48]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.hoodThick, 0.003 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const cheek = markNamedPart(makeMesh(`crt_glare_hood_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim));
      cheek.position.set(sx * (L.monW * 0.5 + L.hoodThick * 0.42), L.monCenterY + 0.012 * S, L.frontFaceZ - 0.010 * S);
      tiltOffset.add(cheek);
    }
    cheekGeo.dispose();
  }

  // 5. Optional Structure Knob: Clip-On Multimedia Side Speakers
  if (L.hasSideSpeakers) {
    const spkXOffset = L.monW * 0.5 + L.spkW * 0.5 + (L.hasGlareHood ? L.hoodThick + 0.010 * S : 0.012 * S);
    const spkBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spkW, L.spkH, L.spkD, 0.010 * S, {
      segments: 1, smoothness: smoothVal, taper: 0.94
    }));
    const spkBaffleGeo = makeRecessedPanel(L.spkW * 0.78, L.spkH * 0.76, 0.014 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' });

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const spkX = sx * spkXOffset;
      const spkY = L.monCenterY - 0.010 * S;
      const spkZ = L.frontZ + 0.012 * S;

      const spkMesh = markNamedPart(makeMesh(`crt_speaker_${sideTag}`, spkBodyGeo, matShell));
      spkMesh.position.set(spkX, spkY, spkZ);
      tiltOffset.add(spkMesh);

      const baffle = makeMesh(`crt_speaker_grille_${sideTag}`, spkBaffleGeo, matInner);
      baffle.position.set(spkX, spkY + 0.012 * S, spkZ + L.spkD * 0.5 - 0.002 * S);
      tiltOffset.add(baffle);

      makeStrutBetween(
        `crt_speaker_bracket_${sideTag}`,
        [sx * (L.monW * 0.46), spkY, spkZ - 0.014 * S],
        [spkX - sx * (L.spkW * 0.35), spkY, spkZ - 0.014 * S],
        0.012 * S,
        matTrim,
        { embed: 0.010 * S, radialSeg: 8, parent: tiltOffset }
      );
    }
    spkBodyGeo.dispose();
    spkBaffleGeo.dispose();

    const rVol = 0.010 * S;
    const volGeo = new THREE.CylinderGeometry(rVol, rVol, 0.012 * S, 10);
    const volKnob = makeMesh('crt_speaker_vol_knob', volGeo, matMetal);
    volKnob.rotation.x = Math.PI * 0.5;
    volKnob.position.set(-spkXOffset, L.monCenterY - L.spkH * 0.38, L.frontZ + 0.012 * S + L.spkD * 0.5 + 0.004 * S);
    tiltOffset.add(volKnob);
    volGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', tiltOffset, [0, L.monCenterY + L.monH * 0.5 + (L.hasGlareHood ? L.hoodThick : 0), L.frontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('rear_port', tiltOffset, [0, L.monCenterY - L.rearTailH * 0.20, L.rearTailZ - 0.022 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('side_mount', tiltOffset, [-(L.monW * 0.5 + (L.hasGlareHood ? L.hoodThick : 0)), L.monCenterY + L.monH * 0.14, L.frontZ + 0.02 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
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