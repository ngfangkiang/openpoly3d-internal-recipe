// Asset: comb_and_hairbrush | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted Paddle Hairbrush & Wide-Tooth Styling Comb Duo on Optional Vanity Display Tray

export const meta = {
  id: 'comb_and_hairbrush',
  name: 'Comb and Hairbrush Vanity Set',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'product_display', 'customizable_colorway'],
  sceneTags: ['comb', 'hairbrush', 'grooming', 'vanity', 'bathroom', 'product', 'ecommerce', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above center of vanity set for floating product callout or status UI',
    grip: 'Ergonomic handle grip center on the paddle hairbrush',
    slot_1: 'Handle grip center on the wide-tooth styling comb'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'rose_ceramic', 'obsidian_salon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brushWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    combTeethCount: {
      type: 'number',
      group: 'structure',
      default: 11,
      min: 9,
      max: 15,
      step: 2
    },
    hasDisplayTray: {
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
      label: 'Walnut & Brass Vanity Set',
      values: { colorway: 'walnut_brass', accentColor: '', brushWidth: 1.0, combTeethCount: 11, hasDisplayTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Rose Ceramic Travel Duo',
      values: { colorway: 'rose_ceramic', accentColor: '', brushWidth: 0.85, combTeethCount: 9, hasDisplayTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Obsidian Salon Master Set',
      values: { colorway: 'obsidian_salon', accentColor: '', brushWidth: 1.20, combTeethCount: 15, hasDisplayTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Boutique Night Showcase',
      values: { colorway: 'obsidian_salon', accentColor: '#00E5FF', brushWidth: 1.05, combTeethCount: 13, hasDisplayTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Paddle Countertop Duo',
      values: { colorway: 'rose_ceramic', accentColor: '#FF9E2C', brushWidth: 1.10, combTeethCount: 11, hasDisplayTray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vanity_hand_mirror',
    'hair_dryer_pro',
    'ceramic_soap_dispenser',
    'perfume_glass_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'rose_ceramic', 'obsidian_salon'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brushWidth = clamp(options.brushWidth, 0.85, 1.20, 1.0);
  const combTeethCount = clampInt(options.combTeethCount, 9, 15, 11);
  const hasDisplayTray = options.hasDisplayTray !== undefined ? Boolean(options.hasDisplayTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, brushWidth, combTeethCount, hasDisplayTray, nightMode, scale: S
  });

  const PALETTES = {
    walnut_brass: {
      body: '#8E5B36',
      comb: '#B87B4B',
      cushion: '#2E333B',
      bristle: '#E8D6B9',
      metal: '#D4A24C',
      tray: '#EAE2D6',
      liner: '#423934',
      glow: '#FF9E2C'
    },
    rose_ceramic: {
      body: '#E8B4B8',
      comb: '#D9939B',
      cushion: '#F4EAE6',
      bristle: '#FFF6E5',
      metal: '#DFB684',
      tray: '#F5EFEA',
      liner: '#C9A4A8',
      glow: '#FF6B9D'
    },
    obsidian_salon: {
      body: '#2C313A',
      comb: '#3A414D',
      cushion: '#1D2128',
      bristle: '#C6D0DC',
      metal: '#B8C4D0',
      tray: '#343A44',
      liner: '#22262E',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const trayFootH = 0.022 * S;
  const trayH = 0.068 * S;
  const trayW = 0.96 * S;
  const trayD = 0.68 * S;
  const trayRecessDepth = 0.028 * S;
  const linerH = 0.008 * S;
  const restY = hasDisplayTray ? (trayFootH + trayH - trayRecessDepth + linerH) : 0;

  const paddleW = 0.21 * brushWidth * S;
  const paddleL = 0.25 * S;
  const paddleH = 0.042 * S;
  const handleL = 0.21 * S;
  const rHandle = 0.021 * S;
  const rNeck = 0.015 * S;

  const combLen = 0.44 * S;
  const combSpineW = 0.044 * S;
  const combThick = 0.028 * S;
  const toothLen = 0.088 * S;

  const L = strictLayout({
    S,
    trayFootH, trayH, trayW, trayD, trayRecessDepth, linerH, restY,
    paddleW, paddleL, paddleH, handleL, rHandle, rNeck,
    combLen, combSpineW, combThick, toothLen, combTeethCount
  });

  const matBody = makeMat('mat_brush_body', 'wood_natural', {
    color: pal.body, roughness: 0.66, metalness: 0.03
  });
  const matComb = makeMat('mat_comb_body', 'primary_surface', {
    color: pal.comb, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matCushion = makeMat('mat_brush_cushion', 'secondary_trim', {
    color: pal.cushion, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBristle = makeMat('mat_brush_bristle', 'secondary_trim', {
    color: pal.bristle, roughness: 0.44, metalness: 0.04
  });
  const matMetal = makeMat('mat_vanity_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTray = makeMat('mat_vanity_tray', 'stone_mineral', {
    color: pal.tray, roughness: 0.84, metalness: 0.04
  });
  const matLiner = makeMat('mat_tray_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_vanity_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_brush_body) matByName.mat_brush_body.color.set(p.body);
    if (matByName.mat_comb_body) matByName.mat_comb_body.color.set(p.comb);
    if (matByName.mat_brush_cushion) matByName.mat_brush_cushion.color.set(p.cushion);
    if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
    if (matByName.mat_vanity_metal) matByName.mat_vanity_metal.color.set(p.metal);
    if (matByName.mat_vanity_tray) matByName.mat_vanity_tray.color.set(p.tray);
    if (matByName.mat_tray_liner) matByName.mat_tray_liner.color.set(p.liner);
    if (matByName.mat_vanity_glow) {
      matByName.mat_vanity_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vanity_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vanity_glow, gHex, 1.40);
    }
  });

  // ---- 1. Optional Vanity Display Tray ----
  if (hasDisplayTray) {
    const trayGeo = makeRecessedPanel(
      L.trayW, L.trayH, L.trayD, 0.048 * S, L.trayRecessDepth, 0.014 * S, { upAxis: '+y' }
    );
    const trayMesh = markNamedPart(makeMesh('vanity_display_tray', trayGeo, matTray));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const linerGeo = makeRoundedBox(
      L.trayW - 0.12 * S, L.linerH, L.trayD - 0.12 * S, 0.004 * S, 2, roleProfile.smoothness
    );
    const linerMesh = markNamedPart(makeMesh('vanity_tray_liner', linerGeo, matLiner));
    linerMesh.position.set(0, L.restY - L.linerH * 0.5, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const footGeo = makeRoundedBox(0.088 * S, L.trayFootH + 0.008 * S, 0.088 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.trayW * 0.40), (L.trayFootH + 0.008 * S) * 0.5, sz * (L.trayD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const rimBarGeo = makeRoundedBox(L.trayW - 0.14 * S, 0.010 * S, 0.014 * S, 0.004 * S, 2, 2.5);
    const frontLedStrip = makeMesh('tray_front_led_strip', rimBarGeo, matGlow, false);
    frontLedStrip.position.set(0, L.trayFootH + L.trayH - 0.004 * S, L.trayD * 0.5 - 0.024 * S);
    const rearTrimBar = makeMesh('tray_rear_trim_bar', rimBarGeo, matMetal);
    rearTrimBar.position.set(0, L.trayFootH + L.trayH - 0.002 * S, -L.trayD * 0.5 + 0.024 * S);
    animGroup.add(frontLedStrip, rearTrimBar);
    rimBarGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
      'vanity_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.6)),
      matMetal
    ));
    mountOnBounds(plaqueHousing, trayMesh, '+z', 0.009 * S, [0, -0.002 * S, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_vanity_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181C24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F7EFE2';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ATELIER GROOM', w * 0.5, h * 0.52, w - 56);
    }, {
      width: 512, height: 128, roughness: 0.28, metalness: 0.20,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
      nightUseAccent: true
    });
    mountSurfaceDecal('vanity_plaque_face', plaqueHousing, matPlaqueDecal, [0.24 * S, 0.040 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.016 * S, 0.044 * S, 0.006 * S, 2, 2.5));
    const cradle = makeMesh('brush_rest_cradle', cradleGeo, matMetal);
    cradle.position.set(-0.18 * S, L.restY + 0.006 * S, 0.06 * S);
    cradle.rotation.y = 0.16;
    animGroup.add(cradle);
    cradleGeo.dispose();
  }

  // ---- 2. Hero Paddle Hairbrush ----
  const brushPivot = markNamedPart(mountPivotAtLocal('brush_pivot', animGroup, [-0.19 * S, L.restY, 0.02 * S], {
    role: 'showcase_prop',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-45, 45], y: [-180, 180], z: [-45, 45] }
  }));
  const brushOffset = makeOffsetGroup(brushPivot, 'brush_pose_offset', { rot: [0, 0.16, 0] });

  const paddlePts = [];
  const paddleSegs = 20;
  for (let i = 0; i < paddleSegs; i++) {
    const a = (i / paddleSegs) * Math.PI * 2;
    const zNorm = Math.cos(a);
    const xNorm = Math.sin(a);
    const neckPinch = zNorm > 0 ? (1.0 - 0.28 * zNorm * zNorm) : (1.0 + 0.06 * Math.abs(zNorm));
    paddlePts.push([xNorm * L.paddleW * 0.5 * neckPinch, zNorm * L.paddleL * 0.5]);
  }
  const paddleGeo = makeBeveledExtrude(paddlePts, L.paddleH * 0.72, 0.011 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 3, smoothBevel: true
  });
  const paddleMesh = markNamedPart(makeMesh('hairbrush_paddle_head', paddleGeo, matBody));
  paddleMesh.position.set(0, L.paddleH * 0.5, -0.105 * S);
  brushOffset.add(paddleMesh);
  paddleGeo.dispose();

  const rimPts = paddlePts.map(([px, pz]) => [px * 0.87, pz * 0.87]);
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, 0.012 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2, smoothBevel: true
  }));
  const rimMesh = makeMesh('hairbrush_paddle_rim', rimGeo, matMetal);
  rimMesh.position.set(0, L.paddleH * 0.90, -0.105 * S);
  brushOffset.add(rimMesh);
  rimGeo.dispose();

  const cushionGeo = makeSmoothBlob(0.10 * S, {
    wSeg: 16, hSeg: 10, amp: 0.015, freq: 2.0,
    scaleX: (L.paddleW * 0.42) / (0.10 * S),
    scaleY: 0.22,
    scaleZ: (L.paddleL * 0.41) / (0.10 * S),
    seed: 12
  });
  const cushionMesh = markNamedPart(makeMesh('hairbrush_air_cushion', cushionGeo, matCushion));
  cushionMesh.position.set(0, L.paddleH * 0.96, -0.105 * S);
  brushOffset.add(cushionMesh);
  cushionGeo.dispose();

  const airVentGeo = new THREE.TorusGeometry(0.007 * S, 0.0022 * S, 6, 12);
  const airVent = makeMesh('hairbrush_cushion_vent', airVentGeo, matMetal);
  airVent.rotation.x = Math.PI / 2;
  airVent.position.set(0, L.paddleH * 0.96 + 0.021 * S, -0.185 * S);
  brushOffset.add(airVent);
  airVentGeo.dispose();

  const rPinBase = 0.0026 * S;
  const rPinTip = 0.0020 * S;
  const rPinBall = 0.0046 * S;
  const pinH = 0.044 * S;
  const bristleGeo = makeLatheProfile([
    [0, 0],
    [rPinBase, 0],
    [rPinTip, pinH - rPinBall * 1.4],
    [rPinBall, pinH - rPinBall * 0.6],
    [rPinBall * 0.85, pinH - rPinBall * 0.15],
    [0, pinH]
  ], 6);

  let bristleIdx = 0;
  for (let row = -3; row <= 3; row++) {
    const zFrac = row / 3.4;
    const rowHalfCols = Math.abs(row) <= 1 ? 2 : (Math.abs(row) === 2 ? 1.5 : 1);
    const cols = Math.round(rowHalfCols * 2) + 1;
    for (let c = 0; c < cols; c++) {
      const xFrac = cols > 1 ? ((c / (cols - 1)) * 2 - 1) : 0;
      const bx = xFrac * L.paddleW * 0.30 * (1 - 0.22 * zFrac * zFrac);
      const bz = -0.105 * S + zFrac * L.paddleL * 0.31;
      const domeLift = Math.max(0, 1 - (xFrac * xFrac * 0.45 + zFrac * zFrac * 0.55)) * 0.011 * S;
      bristleIdx += 1;
      const pin = makeMesh(`hairbrush_bristle_${bristleIdx}`, bristleGeo, matBristle, false);
      pin.position.set(bx, L.paddleH * 0.92 + domeLift, bz);
      pin.rotation.z = -xFrac * 0.14;
      pin.rotation.x = zFrac * 0.10;
      brushOffset.add(pin);
    }
  }
  bristleGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 0.92, 0.004 * S],
    [L.rNeck, 0.030 * S],
    [L.rHandle * 0.88, 0.075 * S],
    [L.rHandle * 1.12, 0.135 * S],
    [L.rHandle * 1.05, 0.178 * S],
    [L.rHandle * 0.72, 0.204 * S],
    [0, L.handleL]
  ], 14, [1.08, 1.0, 0.86]);
  const handleMesh = markNamedPart(makeMesh('hairbrush_handle', handleGeo, matBody));
  handleMesh.rotation.x = Math.PI / 2;
  handleMesh.position.set(0, L.paddleH * 0.5, 0.012 * S);
  brushOffset.add(handleMesh);
  handleGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.24, 0.002 * S],
    [L.rNeck * 1.32, 0.014 * S],
    [L.rNeck * 1.24, 0.028 * S],
    [0, 0.030 * S]
  ], 14, [1.10, 1.0, 0.90]);
  const ferruleMesh = markNamedPart(makeMesh('hairbrush_neck_ferrule', ferruleGeo, matMetal));
  ferruleMesh.rotation.x = Math.PI / 2;
  ferruleMesh.position.set(0, L.paddleH * 0.5, 0.014 * S);
  brushOffset.add(ferruleMesh);
  ferruleGeo.dispose();

  const gripBandGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 1.16, 0.004 * S],
    [L.rHandle * 1.19, 0.022 * S],
    [L.rHandle * 1.16, 0.042 * S],
    [0, 0.046 * S]
  ], 14, [1.08, 1.0, 0.86]);
  const gripBand = makeMesh('hairbrush_grip_band', gripBandGeo, matCushion);
  gripBand.rotation.x = Math.PI / 2;
  gripBand.position.set(0, L.paddleH * 0.5, 0.118 * S);
  brushOffset.add(gripBand);
  gripBandGeo.dispose();

  const pommelCapGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.78, 0.004 * S],
    [L.rHandle * 0.66, 0.016 * S],
    [0, 0.022 * S]
  ], 12);
  const pommelCap = makeMesh('hairbrush_pommel_cap', pommelCapGeo, matMetal);
  pommelCap.rotation.x = Math.PI / 2;
  pommelCap.position.set(0, L.paddleH * 0.5, 0.208 * S);
  brushOffset.add(pommelCap);
  pommelCapGeo.dispose();

  const rEyelet = 0.014 * S;
  const brushEyeletGeo = new THREE.TorusGeometry(rEyelet, 0.0036 * S, 8, 16);
  const brushEyelet = makeMesh('hairbrush_hang_loop', brushEyeletGeo, matMetal);
  brushEyelet.rotation.x = Math.PI / 2;
  brushEyelet.position.set(0, L.paddleH * 0.5, 0.232 * S);
  brushOffset.add(brushEyelet);
  brushEyeletGeo.dispose();

  const rMedallion = 0.024 * S;
  const medallionGeo = makeLatheProfile([
    [0, 0],
    [rMedallion, 0],
    [rMedallion, 0.006 * S],
    [rMedallion * 0.86, 0.009 * S],
    [0, 0.009 * S]
  ], 16);
  const medallion = makeMesh('hairbrush_handle_medallion', medallionGeo, matMetal);
  medallion.position.set(0, L.paddleH * 0.5 + L.rHandle * 0.80, 0.140 * S);
  brushOffset.add(medallion);
  medallionGeo.dispose();

  // ---- 3. Hero Wide-Tooth Styling Comb ----
  const combPivot = markNamedPart(mountPivotAtLocal('comb_pivot', animGroup, [0.21 * S, L.restY, -0.01 * S], {
    role: 'showcase_prop',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-45, 45], y: [-180, 180], z: [-45, 45] }
  }));
  const combOffset = makeOffsetGroup(combPivot, 'comb_pose_offset', { rot: [0, -0.20, 0] });

  const spinePts = [
    [-0.008 * S, -L.combLen * 0.48],
    [L.combSpineW * 0.55, -L.combLen * 0.45],
    [L.combSpineW * 0.92, -L.combLen * 0.16],
    [L.combSpineW * 0.96, L.combLen * 0.14],
    [L.combSpineW * 0.72, L.combLen * 0.36],
    [L.combSpineW * 0.42, L.combLen * 0.50],
    [-0.012 * S, L.combLen * 0.48],
    [-0.016 * S, L.combLen * 0.28],
    [0.004 * S, L.combLen * 0.24],
    [0.004 * S, -L.combLen * 0.44]
  ];
  const spineGeo = makeBeveledExtrude(spinePts, L.combThick * 0.72, 0.006 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2, smoothBevel: true
  });
  const spineMesh = markNamedPart(makeMesh('comb_arched_spine', spineGeo, matComb));
  spineMesh.position.set(0.032 * S, L.combThick * 0.5, 0);
  combOffset.add(spineMesh);
  spineGeo.dispose();

  const spineInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.combThick * 0.48, L.combLen * 0.62, 0.004 * S, 2, 2.6));
  const spineInlay = markNamedPart(makeMesh('comb_spine_inlay', spineInlayGeo, matMetal));
  spineInlay.position.set(0.056 * S, L.combThick * 0.74, -0.02 * S);
  combOffset.add(spineInlay);
  spineInlayGeo.dispose();

  const rRivet = 0.0052 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [ri, rz] of [[1, -0.14 * S], [2, -0.02 * S], [3, 0.10 * S]]) {
    const rivet = makeMesh(`comb_spine_rivet_${ri}`, rivetGeo, matMetal);
    rivet.position.set(0.056 * S, L.combThick + 0.001 * S, rz);
    combOffset.add(rivet);
  }
  rivetGeo.dispose();

  const combEyeletGeo = new THREE.TorusGeometry(0.011 * S, 0.0030 * S, 8, 14);
  const combEyelet = makeMesh('comb_tail_loop', combEyeletGeo, matMetal);
  combEyelet.rotation.x = Math.PI / 2;
  combEyelet.position.set(0.044 * S, L.combThick * 0.5, L.combLen * 0.50 + 0.008 * S);
  combOffset.add(combEyelet);
  combEyeletGeo.dispose();

  const toothSpanStart = -L.combLen * 0.44;
  const toothSpanEnd = L.combLen * 0.21;
  const toothSpan = toothSpanEnd - toothSpanStart;
  const toothPitch = toothSpan / Math.max(1, L.combTeethCount - 1);
  const baseToothW = Math.min(0.013 * S, toothPitch * 0.46);

  for (let ti = 0; ti < L.combTeethCount; ti++) {
    const u = L.combTeethCount > 1 ? ti / (L.combTeethCount - 1) : 0.5;
    const tz = toothSpanStart + u * toothSpan;
    const isGuard = ti === 0 || ti === L.combTeethCount - 1;
    const tW = isGuard ? baseToothW * 1.38 : baseToothW;
    const tLen = L.toothLen * (isGuard ? 1.03 : (0.94 + 0.08 * Math.sin(u * Math.PI)));
    const toothGeo = makeRoundedBox(tLen, L.combThick * 0.64, tW, tW * 0.36, 2, 2.4);
    const toothMesh = makeMesh(`comb_tooth_${ti + 1}`, toothGeo, matComb);
    toothMesh.position.set(0.036 * S - tLen * 0.5 + 0.010 * S, L.combThick * 0.5, tz);
    combOffset.add(toothMesh);
    toothGeo.dispose();
  }

  // ---- 4. Sockets & Colliders ----
  addSocket('label_anchor', animGroup, [0, L.restY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', brushOffset, [0, L.paddleH * 0.5, 0.13 * S], [Math.PI / 2, 0, 0], {
    provides: 'tool'
  });
  addSocket('slot_1', combOffset, [0.04 * S, L.combThick * 0.5, 0.15 * S], [Math.PI / 2, 0, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_comb_and_hairbrush',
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