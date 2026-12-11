// Asset: crt_monitor_curved | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Curved 4:3 CRT desktop monitor with tilt-swivel pedestal, convex phosphor tube, rear I/O bay, and optional side speakers.
// Rig: hinge_mechanism (swivel_pivot -> tilt_pivot -> lever_pivot) | Align: bottom-only

export const meta = {
  id: 'crt_monitor_curved',
  name: 'Curved CRT Monitor',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'interactive_display', 'tilt_swivel_stand', 'customizable_colorway'],
  sceneTags: ['retro', 'crt', 'monitor', 'curved', 'computer', 'terminal', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of CRT chassis for stacking figurines, sticky notes, or desk accessories',
    slot_1: 'Rear I/O bay connector port for VGA and power cable routing'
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
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    hasSideSpeakers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: -0.5,
      max: 1.0,
      step: 0.25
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
      label: 'Classic Beige CRT',
      values: { colorway: 'classic_beige', accentColor: '', screenWidth: 0.48, hasSideSpeakers: true, tiltAngle: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 14-Inch Monitor',
      values: { colorway: 'classic_beige', accentColor: '', screenWidth: 0.38, hasSideSpeakers: false, tiltAngle: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Pro Workstation 21-Inch',
      values: { colorway: 'graphite_pro', accentColor: '', screenWidth: 0.62, hasSideSpeakers: true, tiltAngle: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Amber Terminal',
      values: { colorway: 'amber_terminal', accentColor: '#FF9E2C', screenWidth: 0.50, hasSideSpeakers: true, tiltAngle: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Graphite Studio CRT',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', screenWidth: 0.56, hasSideSpeakers: false, tiltAngle: -0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mechanical_retro_keyboard',
    'desktop_tower_beige',
    'ball_mouse_retro',
    'floppy_disk_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeCurvedPatch,
    makeLatheProfile, makeLoftSurface, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_beige', 'graphite_pro', 'amber_terminal'], 'classic_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenWidth = clamp(options.screenWidth, 0.38, 0.62, 0.48);
  const hasSideSpeakers = options.hasSideSpeakers !== undefined ? Boolean(options.hasSideSpeakers) : true;
  const tiltAngle = clamp(options.tiltAngle, -0.5, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, screenWidth, hasSideSpeakers, tiltAngle, nightMode, scale: scaleVal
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
    classic_beige:  { shell: '#DDD4C0', shellBack: '#CEC4AE', trim: '#464C54', metal: '#B8C4D0', screenBg: '#122428', phosphor: '#00E5FF', led: '#3FB950' },
    graphite_pro:   { shell: '#3E444F', shellBack: '#323842', trim: '#22262E', metal: '#B0BCC8', screenBg: '#101C2A', phosphor: '#38BDF8', led: '#00E5FF' },
    amber_terminal: { shell: '#C5BFA8', shellBack: '#B3AC94', trim: '#3B3732', metal: '#C6B692', screenBg: '#23160A', phosphor: '#FF9E2C', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_beige;
  const phosphorHex = resolveHex(accentColor, pal.phosphor);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bezelW = screenWidth * S;
  const bezelH = bezelW * 0.84;
  const frontDepth = 0.095 * S;
  const bezelBorder = 0.034 * S;
  const chinExtra = 0.032 * S;
  const recessDepth = 0.036 * S;
  const innerScreenW = bezelW - bezelBorder * 2 - 0.010 * S;
  const innerScreenH = bezelH - bezelBorder * 2 - chinExtra - 0.010 * S;
  const footH = 0.012 * S;
  const pedestalW = bezelW * 0.66;
  const pedestalD = bezelW * 0.56;
  const pedestalH = 0.038 * S;
  const neckH = 0.048 * S;
  const swivelY = footH + pedestalH;
  const tiltPivotY = swivelY + neckH;
  const tiltPivotZ = -0.024 * S;
  const bodyBotLocalY = 0.018 * S;
  const bodyCenterY = bodyBotLocalY + bezelH * 0.5;
  const screenCenterY = bodyCenterY + chinExtra * 0.44;
  const frontFaceZ = 0.145 * S;
  const rearHullLen = bezelW * 0.60;
  const rearHullFrontZ = frontFaceZ - frontDepth + 0.018 * S;
  const rearHullBackZ = rearHullFrontZ - rearHullLen;
  const screenCurvX = 0.52 / S;
  const screenCurvY = 0.44 / S;
  const tiltRad = tiltAngle * 0.24;

  const L = strictLayout({
    S, bezelW, bezelH, frontDepth, bezelBorder, chinExtra, recessDepth,
    innerScreenW, innerScreenH, footH, pedestalW, pedestalD, pedestalH, neckH,
    swivelY, tiltPivotY, tiltPivotZ, bodyBotLocalY, bodyCenterY, screenCenterY,
    frontFaceZ, rearHullLen, rearHullFrontZ, rearHullBackZ, screenCurvX, screenCurvY,
    tiltRad, hasSideSpeakers
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const matShell = makeMat('mat_crt_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.50, metalness: 0.03,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22,
    weathering: 'subtle'
  });
  const matShellBack = makeMat('mat_crt_shell_back', 'primary_surface', {
    color: pal.shellBack, roughness: 0.56, metalness: 0.03,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.24,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_crt_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.20
  });
  const matMetal = makeMat('mat_crt_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matVgaBlue = makeMat('mat_crt_vga_port', 'secondary_trim', {
    color: '#2F6FD6', roughness: 0.46, metalness: 0.06
  });
  const matGlass = makeMat('mat_crt_glass', 'glass_clear', {
    color: '#B8E4F8', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_crt_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreen = makeCanvasDecal('mat_crt_screen', (ctx2d, w, h) => {
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.48, w * 0.08, w * 0.5, h * 0.5, w * 0.68);
    grad.addColorStop(0, pal.screenBg);
    grad.addColorStop(0.78, '#0A1216');
    grad.addColorStop(1, '#05080B');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = phosphorHex;
    ctx2d.globalAlpha = 0.22;
    ctx2d.lineWidth = 2;
    for (let gx = 48; gx < w; gx += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 42);
      ctx2d.lineTo(gx, h - 42);
      ctx2d.stroke();
    }
    for (let gy = 48; gy < h; gy += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(42, gy);
      ctx2d.lineTo(w - 42, gy);
      ctx2d.stroke();
    }

    ctx2d.globalAlpha = 0.92;
    ctx2d.strokeStyle = phosphorHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(38, 38, w - 76, h - 76);

    ctx2d.fillStyle = phosphorHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('POLY-DOS v4.2 // CRT-94', 58, 92, w - 116);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('MEM: 640K OK   SYNC: 60Hz', 58, 132, w - 116);
    ctx2d.fillText('> LOAD "OPENPOLY3D.SYS"', 58, 174, w - 116);
    ctx2d.fillText('> TUBE CURVATURE: ACTIVE', 58, 210, w - 116);

    ctx2d.strokeStyle = phosphorHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 250);
    ctx2d.lineTo(w * 0.68, 325);
    ctx2d.lineTo(w * 0.5, 400);
    ctx2d.lineTo(w * 0.32, 325);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 250);
    ctx2d.lineTo(w * 0.5, 400);
    ctx2d.moveTo(w * 0.32, 325);
    ctx2d.lineTo(w * 0.68, 325);
    ctx2d.stroke();

    ctx2d.fillStyle = phosphorHex;
    ctx2d.fillRect(58, h - 78, 18, 24);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('READY _', 86, h - 59, w - 140);

    ctx2d.globalAlpha = 0.24;
    ctx2d.fillStyle = '#000000';
    for (let y = 0; y < h; y += 6) {
      ctx2d.fillRect(0, y, w, 2);
    }
    ctx2d.globalAlpha = 1.0;
  }, {
    width: 512, height: 512, transparent: false,
    roughness: 0.18, metalness: 0.06,
    emissive: phosphorHex, emissiveIntensity: nightMode ? 1.05 : 0.22,
    dayEmissive: phosphorHex, dayEmissiveIntensity: 0.22,
    nightEmissive: phosphorHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matBadge = makeCanvasDecal('mat_crt_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POLYTRON 17C', w * 0.5, h * 0.64, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.24 });

  const matRearLabel = makeCanvasDecal('mat_crt_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8E3D5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#333840';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#22262E';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MODEL: OP-17C CRT', 18, 36, w - 36);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('AC 100-240V ~ 50/60Hz', 18, 66, w - 36);
    ctx2d.fillText('CAUTION: HIGH VOLTAGE', 18, 94, w - 36);
    ctx2d.fillStyle = '#333840';
    for (let bx = 18; bx < w - 24; bx += 8) {
      ctx2d.fillRect(bx, 104, (bx % 16 === 0) ? 4 : 2, 14);
    }
  }, { width: 256, height: 128, roughness: 0.64, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_beige;
    const pHex = rHex(applied.accentColor, p.phosphor);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_crt_shell) matByName.mat_crt_shell.color.set(p.shell);
    if (matByName.mat_crt_shell_back) matByName.mat_crt_shell_back.color.set(p.shellBack);
    if (matByName.mat_crt_trim) matByName.mat_crt_trim.color.set(p.trim);
    if (matByName.mat_crt_metal) matByName.mat_crt_metal.color.set(p.metal);
    if (matByName.mat_crt_led) {
      matByName.mat_crt_led.color.set(lHex);
      setDayEmissive(matByName.mat_crt_led, lHex, 0.35);
      setNightEmissive(matByName.mat_crt_led, lHex, 1.45);
    }
    if (matByName.mat_crt_screen) {
      setDayEmissive(matByName.mat_crt_screen, pHex, 0.22);
      setNightEmissive(matByName.mat_crt_screen, pHex, 1.05);
    }
  });

  // 1. Pedestal Base & Rubber Feet (animGroup)
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.012 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.88
  }));
  const pedMesh = markNamedPart(makeMesh('crt_pedestal_base', pedGeo, matShell));
  pedMesh.position.set(0, L.footH + L.pedestalH * 0.5, L.tiltPivotZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const footGeo = makeRoundedBox(0.044 * S, L.footH + 0.004 * S, 0.044 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`crt_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(
        sx * (L.pedestalW * 0.40),
        L.footH * 0.5,
        L.tiltPivotZ + sz * (L.pedestalD * 0.38)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const rRingOuter = L.pedestalW * 0.34;
  const ringGeo = makeLatheProfile([
    [0, 0], [rRingOuter, 0], [rRingOuter, 0.010 * S],
    [rRingOuter * 0.88, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(20, 12));
  const pedRing = makeMesh('crt_turntable_ring', ringGeo, matTrim);
  pedRing.position.set(0, L.swivelY - 0.004 * S, L.tiltPivotZ);
  animGroup.add(pedRing);
  ringGeo.dispose();

  // 2. Swivel Pivot -> Neck Collar -> Tilt Pivot
  const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.swivelY, L.tiltPivotZ], {
    role: 'stand_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 35] }
  }));
  const swivelOffset = makeOffsetGroup(swivelPivot, 'swivel_offset', { rot: [0, 0, 0] });

  const rNeckBase = L.pedestalW * 0.28;
  const rNeckWaist = L.pedestalW * 0.19;
  const rNeckCup = L.pedestalW * 0.29;
  const neckGeo = makeLatheProfile([
    [0, -0.008 * S],
    [rNeckBase, -0.008 * S],
    [rNeckBase * 0.96, 0.012 * S],
    [rNeckWaist, L.neckH * 0.48],
    [rNeckCup, L.neckH + 0.018 * S],
    [0, L.neckH + 0.018 * S]
  ], lodSeg(22, 14));
  const neckMesh = markNamedPart(makeMesh('crt_swivel_neck', neckGeo, matShellBack));
  swivelOffset.add(neckMesh);
  neckGeo.dispose();

  const neckCollarGeo = new THREE.TorusGeometry(rNeckWaist + 0.004 * S, 0.007 * S, 8, lodSeg(20, 12));
  const neckCollar = makeMesh('crt_neck_trim_ring', neckCollarGeo, matMetal);
  neckCollar.rotation.x = Math.PI * 0.5;
  neckCollar.position.set(0, L.neckH * 0.48, 0);
  swivelOffset.add(neckCollar);
  neckCollarGeo.dispose();

  const tiltPivot = markNamedPart(mountPivotAtLocal('tilt_pivot', swivelOffset, [0, L.neckH, 0], {
    role: 'monitor_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 14] },
    defaultOpenRatio: clamp((tiltAngle + 0.5) / 1.5, 0, 1, 0.5)
  }));
  const tiltOffset = makeOffsetGroup(tiltPivot, 'tilt_offset', { rot: [-L.tiltRad, 0, 0] });

  // Under-belly tilt saddle cup bridging chassis into swivel neck
  const cupGeo = makeLatheProfile([
    [0, -0.022 * S],
    [rNeckCup * 0.86, -0.022 * S],
    [rNeckCup * 1.04, 0.014 * S],
    [rNeckCup * 1.12, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(20, 12));
  const tiltCup = makeMesh('crt_tilt_cradle', cupGeo, matTrim);
  tiltCup.position.set(0, 0, 0);
  tiltOffset.add(tiltCup);
  cupGeo.dispose();

  // 3. Front Bezel & Deep Recessed Screen Frame
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bezelW, L.bezelH, L.frontDepth, L.bezelBorder, L.recessDepth, 0.014 * S,
    { face: '+z' }
  ));
  const bezelMesh = markNamedPart(makeMesh('crt_front_bezel', bezelGeo, matShell));
  bezelMesh.position.set(0, L.bodyCenterY, L.frontFaceZ - L.frontDepth * 0.5);
  tiltOffset.add(bezelMesh);
  bezelGeo.dispose();

  // Chin control strip overlay (embedded into lower front bezel, stepped proud by 0.006 * S)
  const chinW = L.bezelW - L.bezelBorder * 1.4;
  const chinH = L.chinExtra + 0.014 * S;
  const chinGeo = makeRoundedBox(chinW, chinH, 0.016 * S, 0.005 * S, 1, 2.4);
  const chinStrip = markNamedPart(makeMesh('crt_front_chin', chinGeo, matShellBack));
  chinStrip.position.set(0, L.bodyBotLocalY + L.bezelBorder * 0.65 + chinH * 0.45, L.frontFaceZ - 0.004 * S);
  tiltOffset.add(chinStrip);
  chinGeo.dispose();

  // Inner dark shadow mask surround framing the curved glass
  const maskGeo = makeRoundedBox(L.innerScreenW + 0.014 * S, L.innerScreenH + 0.014 * S, 0.016 * S, 0.006 * S, 1, 2.5);
  const shadowMask = makeMesh('crt_shadow_mask', maskGeo, matTrim);
  shadowMask.position.set(0, L.screenCenterY, L.frontFaceZ - L.recessDepth + 0.004 * S);
  tiltOffset.add(shadowMask);
  maskGeo.dispose();

  // 4. Doubly-Curved Convex CRT Phosphor Screen & Outer Anti-Glare Glass
  const phosphorGeo = makeCurvedPatch(L.innerScreenW, L.innerScreenH, 0.016 * S, L.screenCurvX, L.screenCurvY, {
    segX: lodSeg(16, 10), segY: lodSeg(12, 8)
  });
  const phosphorMesh = markNamedPart(makeMesh('crt_screen_phosphor', phosphorGeo, matScreen, false));
  phosphorMesh.position.set(0, L.screenCenterY, L.frontFaceZ - L.recessDepth + 0.022 * S);
  tiltOffset.add(phosphorMesh);
  phosphorGeo.dispose();

  const glassGeo = makeCurvedPatch(L.innerScreenW + 0.004 * S, L.innerScreenH + 0.004 * S, 0.006 * S, L.screenCurvX, L.screenCurvY, {
    segX: lodSeg(16, 10), segY: lodSeg(12, 8)
  });
  const glassMesh = markNamedPart(makeMesh('crt_screen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.screenCenterY, L.frontFaceZ - L.recessDepth + 0.032 * S);
  tiltOffset.add(glassMesh);
  glassGeo.dispose();

  // 5. Front Chin Controls: Brand Decal, OSD Knobs, Power LED & Articulated Rocker Switch (lever_pivot)
  mountSurfaceDecal('crt_brand_badge', chinStrip, matBadge, [0.115 * S, 0.026 * S], {
    face: '+z',
    offsetUV: [-chinW * 0.28, 0],
    surfaceOffset: 0.0045 * S,
    parent: tiltOffset
  });

  const osdBtnGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (const [bIdx, bx] of [[-0.035, 1], [-0.008, 2], [0.019, 3]].map(([x, i]) => [i, x])) {
    const btn = makeMesh(`crt_osd_btn_${bIdx}`, osdBtnGeo, matTrim);
    btn.position.set(bx * S, chinStrip.position.y, L.frontFaceZ + 0.006 * S);
    tiltOffset.add(btn);
  }
  osdBtnGeo.dispose();

  const rDial = 0.0095 * S;
  const dialGeo = new THREE.CylinderGeometry(rDial, rDial * 1.06, 0.012 * S, lodSeg(12, 8));
  const contrastDial = makeMesh('crt_contrast_dial', dialGeo, matMetal);
  contrastDial.rotation.x = Math.PI * 0.5;
  contrastDial.position.set(chinW * 0.19, chinStrip.position.y, L.frontFaceZ + 0.006 * S);
  tiltOffset.add(contrastDial);
  dialGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0095 * S, 0.008 * S, 10);
  const ledBezel = makeMesh('crt_led_bezel', ledBezelGeo, matTrim);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(chinW * 0.30, chinStrip.position.y, L.frontFaceZ + 0.004 * S);
  tiltOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0058 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('crt_power_led', ledGeo, matLed, false));
  ledMesh.position.set(chinW * 0.30, chinStrip.position.y, L.frontFaceZ + 0.0085 * S);
  tiltOffset.add(ledMesh);
  ledGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot', tiltOffset, [chinW * 0.40, chinStrip.position.y, L.frontFaceZ + 0.004 * S],
    {
      role: 'power_switch',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-28, 28] },
      defaultOpenRatio: nightMode ? 1.0 : 0.0
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [nightMode ? -0.32 : 0.24, 0, 0] });
  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.3));
  const rockerMesh = makeMesh('crt_power_rocker', rockerGeo, matTrim);
  rockerMesh.position.set(0, 0, 0.006 * S);
  leverOffset.add(rockerMesh);
  rockerGeo.dispose();

  // 6. Tapered Rear CRT Tube Housing (Lofted Iconic CRT Rump)
  const hullMidZ = L.rearHullFrontZ - L.rearHullLen * 0.42;
  const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [
      [0, L.bodyCenterY - 0.012 * S, L.rearHullBackZ],
      [0, L.bodyCenterY - 0.004 * S, hullMidZ],
      [0, L.bodyCenterY, L.rearHullFrontZ]
    ],
    [
      { t: 0.0, profile: 'rect', scaleX: L.bezelW * 0.56, scaleY: L.bezelH * 0.58 },
      { t: 0.55, profile: 'rect', scaleX: L.bezelW * 0.86, scaleY: L.bezelH * 0.86 },
      { t: 1.0, profile: 'rect', scaleX: L.bezelW * 0.96, scaleY: L.bezelH * 0.96 }
    ],
    {
      tubularSeg: lodSeg(12, 8),
      radialSeg: lodSeg(20, 12),
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0],
      smoothCapNormals: false
    }
  ));
  const hullMesh = markNamedPart(makeMesh('crt_rear_housing', hullGeo, matShellBack));
  tiltOffset.add(hullMesh);
  hullGeo.dispose();

  // Top & Side Cooling Vent Louver Fin Array (top_down & back_34 polish)
  const ventBarGeo = makeRoundedBox(L.bezelW * 0.54, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (let vi = 0; vi < 5; vi++) {
    const t = vi / 4;
    const vz = L.rearHullFrontZ - (0.045 + t * (L.rearHullLen * 0.42)) * S;
    const vy = L.bodyCenterY + L.bezelH * (0.455 - t * 0.065);
    const vent = makeMesh(`crt_top_vent_${vi + 1}`, ventBarGeo, matTrim);
    vent.position.set(0, vy, vz);
    vent.rotation.x = 0.14;
    tiltOffset.add(vent);
  }
  ventBarGeo.dispose();

  // Rear Cathode-Ray Electron Gun Cap & Recessed I/O Bay
  const neckCapW = L.bezelW * 0.36;
  const neckCapH = L.bezelH * 0.34;
  const neckCapD = 0.056 * S;
  const neckCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(neckCapW, neckCapH, neckCapD, 0.014 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.88
  }));
  const neckCap = markNamedPart(makeMesh('crt_tube_neck_cap', neckCapGeo, matShell));
  neckCap.position.set(0, L.bodyCenterY + 0.012 * S, L.rearHullBackZ - neckCapD * 0.32);
  tiltOffset.add(neckCap);
  neckCapGeo.dispose();

  // Rear Spec Plate Decal on Electron Gun Cap
  mountSurfaceDecal('crt_rear_spec_label', neckCap, matRearLabel, [neckCapW * 0.72, neckCapH * 0.48], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: tiltOffset
  });

  // Recessed Rear I/O Port Bay (VGA D-Sub + IEC Power Inlet)
  const ioW = L.bezelW * 0.38;
  const ioH = 0.064 * S;
  const ioD = 0.032 * S;
  const ioBayGeo = makeRecessedPanel(ioW, ioH, ioD, 0.010 * S, 0.018 * S, 0.005 * S, { face: '-z' });
  const ioBay = markNamedPart(makeMesh('crt_rear_io_bay', ioBayGeo, matTrim));
  ioBay.position.set(0, L.bodyBotLocalY + 0.072 * S, L.rearHullBackZ - 0.008 * S);
  tiltOffset.add(ioBay);
  ioBayGeo.dispose();

  const vgaGeo = makeRoundedBox(0.042 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  const vgaPort = makeMesh('crt_vga_port', vgaGeo, matVgaBlue);
  vgaPort.position.set(-ioW * 0.22, ioBay.position.y, ioBay.position.z - 0.004 * S);
  tiltOffset.add(vgaPort);
  vgaGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.016 * S, 8);
  for (const sx of [-1, 1]) {
    const thumbScrew = makeMesh(`crt_vga_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matMetal);
    thumbScrew.rotation.x = Math.PI * 0.5;
    thumbScrew.position.set(vgaPort.position.x + sx * 0.026 * S, ioBay.position.y, ioBay.position.z - 0.008 * S);
    tiltOffset.add(thumbScrew);
  }
  screwGeo.dispose();

  const iecGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  const iecPort = makeMesh('crt_iec_power_port', iecGeo, matMetal);
  iecPort.position.set(ioW * 0.22, ioBay.position.y, ioBay.position.z - 0.004 * S);
  tiltOffset.add(iecPort);
  iecGeo.dispose();

  // 7. Optional Structure Extension: Clip-On Retro Side Speakers & Anti-Glare Top Hood
  if (L.hasSideSpeakers) {
    const spkW = 0.078 * S;
    const spkH = L.bezelH * 0.64;
    const spkD = 0.092 * S;
    const spkGeo = bakeConvexEdgeHighlight(makeRoundedBox(spkW, spkH, spkD, 0.012 * S, {
      segments: 2, smoothness: smoothVal, taper: 0.92
    }));
    const grilleGeo = makeRoundedBox(spkW * 0.74, spkH * 0.68, 0.012 * S, 0.005 * S, 1, 2.2);
    const rCone = spkW * 0.24;
    const coneGeo = makeLatheProfile([
      [0, 0], [rCone, 0], [rCone * 0.92, 0.008 * S], [rCone * 0.35, 0.003 * S], [0, 0.006 * S]
    ], lodSeg(14, 10));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const spkX = sx * (L.bezelW * 0.5 + spkW * 0.5 + 0.014 * S);
      const spkY = L.bodyCenterY - 0.012 * S;
      const spkZ = L.frontFaceZ - L.frontDepth * 0.45;

      const spk = markNamedPart(makeMesh(`crt_speaker_${sideTag}`, spkGeo, matShell));
      spk.position.set(spkX, spkY, spkZ);
      tiltOffset.add(spk);

      const grille = makeMesh(`crt_speaker_grille_${sideTag}`, grilleGeo, matTrim);
      grille.position.set(spkX, spkY + spkH * 0.06, spkZ + spkD * 0.5 + 0.003 * S);
      tiltOffset.add(grille);

      const cone = makeMesh(`crt_speaker_cone_${sideTag}`, coneGeo, matMetal);
      cone.rotation.x = Math.PI * 0.5;
      cone.position.set(spkX, spkY + spkH * 0.16, spkZ + spkD * 0.5 + 0.009 * S);
      tiltOffset.add(cone);

      makeStrutBetween(
        `crt_speaker_bracket_${sideTag}`,
        [sx * (L.bezelW * 0.46), spkY, spkZ - 0.012 * S],
        [spkX - sx * spkW * 0.35, spkY, spkZ - 0.012 * S],
        0.014 * S, matTrim, { embed: 0.016 * S, parent: tiltOffset }
      );
    }
    spkGeo.dispose();
    grilleGeo.dispose();
    coneGeo.dispose();

    // Volume dial on right speaker (-X)
    const volGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.014 * S, 12);
    const volDial = makeMesh('crt_speaker_volume_knob', volGeo, matMetal);
    volDial.rotation.x = Math.PI * 0.5;
    volDial.position.set(-(L.bezelW * 0.5 + spkW * 0.5 + 0.014 * S), L.bodyCenterY - spkH * 0.36, L.frontFaceZ - L.frontDepth * 0.45 + spkD * 0.5 + 0.006 * S);
    tiltOffset.add(volDial);
    volGeo.dispose();

    // Retro anti-glare top hood over bezel crown
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bezelW * 0.94, 0.016 * S, 0.072 * S, 0.006 * S, 1, 2.4));
    const hood = markNamedPart(makeMesh('crt_glare_hood', hoodGeo, matTrim));
    hood.position.set(0, L.bodyBotLocalY + L.bezelH + 0.004 * S, L.frontFaceZ + 0.016 * S);
    tiltOffset.add(hood);
    hoodGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('top_stack', tiltOffset, [0, L.bodyBotLocalY + L.bezelH + (L.hasSideSpeakers ? 0.012 * S : 0.0), L.frontFaceZ - L.frontDepth * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', tiltOffset, [0, ioBay.position.y, ioBay.position.z - 0.018 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(pedMesh, {
    name: 'col_crt_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bezelMesh, hullMesh], {
    name: 'col_crt_chassis',
    type: 'box',
    parentNode: tiltOffset,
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