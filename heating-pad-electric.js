// Asset: heating_pad_electric | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Plush quilted electric heating pad with perimeter piping, detachable power connector, braided cord, ergonomic digital controller, optional body-wrap strap & bedside dock tray.

export const meta = {
  id: 'heating_pad_electric',
  name: 'Electric Heating Pad',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway', 'thermal_device'],
  sceneTags: ['wellness', 'heating_pad', 'electric', 'medical', 'home', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above heating pad center for floating product callout or temperature status badge',
    power_port: 'Wall plug prong tip anchor for outlet or cable routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oatmeal',
      options: ['warm_oatmeal', 'clinical_slate', 'sage_wellness']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    hasWrapStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDockTray: {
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
      label: 'Warm Oatmeal Wellness Kit',
      values: { colorway: 'warm_oatmeal', accentColor: '', padWidth: 0.72, hasWrapStrap: true, hasDockTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinical Pad',
      values: { colorway: 'clinical_slate', accentColor: '', padWidth: 0.56, hasWrapStrap: false, hasDockTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'XL Sage Therapy Set',
      values: { colorway: 'sage_wellness', accentColor: '', padWidth: 0.84, hasWrapStrap: true, hasDockTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Heat Night Mode',
      values: { colorway: 'clinical_slate', accentColor: '#FF6B35', padWidth: 0.72, hasWrapStrap: true, hasDockTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Portable Strap-Only Pad',
      values: { colorway: 'sage_wellness', accentColor: '#FF9E2C', padWidth: 0.68, hasWrapStrap: true, hasDockTray: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'smart_neck_massager',
    'aromatherapy_diffuser',
    'ergonomic_lumbar_pillow',
    'digital_infrared_thermometer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oatmeal', 'clinical_slate', 'sage_wellness'], 'warm_oatmeal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.56, 0.84, 0.72);
  const hasWrapStrap = options.hasWrapStrap !== undefined ? Boolean(options.hasWrapStrap) : true;
  const hasDockTray = options.hasDockTray !== undefined ? Boolean(options.hasDockTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, hasWrapStrap, hasDockTray, nightMode, scale: S
  });

  const PALETTES = {
    warm_oatmeal: {
      fleece: '#DFD3C3',
      piping: '#B89F84',
      ctrl: '#F4F1EC',
      rubber: '#3C3A38',
      metal: '#C9B28B',
      tray: '#8C623E',
      glow: '#FF7A2F'
    },
    clinical_slate: {
      fleece: '#6E7C8C',
      piping: '#4A5563',
      ctrl: '#EEF3F7',
      rubber: '#2B313A',
      metal: '#BCC6D1',
      tray: '#343C47',
      glow: '#00D4FF'
    },
    sage_wellness: {
      fleece: '#8CA391',
      piping: '#607866',
      ctrl: '#F2F5F0',
      rubber: '#333C36',
      metal: '#D1B375',
      tray: '#7D6349',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oatmeal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const padW = padWidth * S;
  const padD = 0.44 * S;
  const padThick = 0.044 * S;
  const trayFootH = hasDockTray ? 0.012 * S : 0;
  const trayH = hasDockTray ? 0.044 * S : 0;
  const surfaceY = trayFootH + trayH;
  const padCenterY = surfaceY + padThick * 0.5;
  const padTopY = surfaceY + padThick;
  const padX = -0.115 * S;
  const padZ = 0;

  const ctrlW = 0.088 * S;
  const ctrlH = 0.036 * S;
  const ctrlD = 0.215 * S;
  const ctrlX = padX + padW * 0.5 + 0.145 * S;
  const ctrlZ = 0.045 * S;
  const ctrlBaseY = surfaceY;
  const ctrlCenterY = ctrlBaseY + ctrlH * 0.5 + 0.006 * S;

  const trayLeftX = padX - padW * 0.5 - 0.045 * S;
  const trayRightX = ctrlX + ctrlW * 0.5 + 0.045 * S;
  const trayCenterX = (trayLeftX + trayRightX) * 0.5;
  const trayW = trayRightX - trayLeftX;
  const trayD = padD + 0.095 * S;

  const connZ = -padD * 0.20;
  const rCord = 0.0085 * S;
  const rPipe = 0.011 * S;

  const L = strictLayout({
    S, padW, padD, padThick, trayFootH, trayH, surfaceY, padCenterY, padTopY,
    padX, padZ, ctrlW, ctrlH, ctrlD, ctrlX, ctrlZ, ctrlBaseY, ctrlCenterY,
    trayCenterX, trayW, trayD, connZ, rCord, rPipe, hasWrapStrap, hasDockTray
  });

  const matFleece = makeMat('mat_pad_fleece', 'cloth_accent', {
    color: pal.fleece, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPiping = makeMat('mat_pad_piping', 'secondary_trim', {
    color: pal.piping, roughness: 0.72, metalness: 0.03, microKind: 'cloth'
  });
  const matCtrl = makeMat('mat_ctrl_body', 'primary_surface', {
    color: pal.ctrl, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.55
  });
  const matRubber = makeMat('mat_ctrl_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_metal_trim', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTray = makeMat('mat_tray_base', 'wood_natural', {
    color: pal.tray, roughness: 0.76, metalness: 0.03
  });
  const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false
  });
  const matGlow = makeMat('mat_heat_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oatmeal;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_fleece) matByName.mat_pad_fleece.color.set(p.fleece);
    if (matByName.mat_pad_piping) matByName.mat_pad_piping.color.set(p.piping);
    if (matByName.mat_ctrl_body) matByName.mat_ctrl_body.color.set(p.ctrl);
    if (matByName.mat_ctrl_rubber) matByName.mat_ctrl_rubber.color.set(p.rubber);
    if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.metal);
    if (matByName.mat_tray_base) matByName.mat_tray_base.color.set(p.tray);
    if (matByName.mat_heat_glow) {
      matByName.mat_heat_glow.color.set(g);
      setDayEmissive(matByName.mat_heat_glow, g, 0.30);
      setNightEmissive(matByName.mat_heat_glow, g, 1.45);
    }
    if (matByName.mat_ctrl_lcd_decal) {
      setDayEmissive(matByName.mat_ctrl_lcd_decal, g, 0.28);
      setNightEmissive(matByName.mat_ctrl_lcd_decal, g, 1.25);
    }
    if (matByName.mat_tray_plaque_decal) {
      setDayEmissive(matByName.mat_tray_plaque_decal, g, 0.22);
      setNightEmissive(matByName.mat_tray_plaque_decal, g, 1.05);
    }
  });

  // ---- Optional Bedside Dock Tray ----
  if (L.hasDockTray) {
    const trayGeo = makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.018 * S, 3, roleProfile.smoothness);
    const trayMesh = markNamedPart(makeMesh('dock_tray_base', trayGeo, matTray));
    trayMesh.position.set(L.trayCenterX, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.068 * S, L.trayFootH + 0.006 * S, 0.068 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`dock_tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(
          L.trayCenterX + sx * (L.trayW * 0.42),
          L.trayFootH * 0.5 + 0.003 * S,
          sz * (L.trayD * 0.38)
        );
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cradleGeo = makeRecessedPanel(L.ctrlW + 0.022 * S, 0.016 * S, L.ctrlD + 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
    const cradle = makeMesh('dock_controller_cradle', cradleGeo, matPiping);
    cradle.position.set(L.ctrlX, L.surfaceY + 0.004 * S, L.ctrlZ);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.6));
    const plaqueBezel = markNamedPart(makeMesh('dock_spec_plaque_bezel', plaqueBezelGeo, matMetal));
    mountOnBounds(plaqueBezel, trayMesh, '+z', 0.007 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#191D24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('THERMACARE PRO · 6-HEAT', w * 0.5, h * 0.5, w - 40);
    }, {
      width: 512, height: 80, roughness: 0.28, metalness: 0.15, transparent: false,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    mountSurfaceDecal('dock_spec_plaque_face', plaqueBezel, matPlaqueDecal, [0.19 * S, 0.020 * S], {
      face: '+z', surfaceOffset: 0.0038 * S, parent: animGroup
    });
  }

  // ---- Primary Quilted Heating Pad Body ----
  const padBodyGeo = makeRoundedBox(L.padW, L.padThick, L.padD, L.padThick * 0.44, 3, 2.35);
  const padBody = markNamedPart(makeMesh('heating_pad_body', padBodyGeo, matFleece));
  padBody.position.set(L.padX, L.padCenterY, L.padZ);
  animGroup.add(padBody);
  padBodyGeo.dispose();

  const baffleCols = 4;
  const innerW = L.padW - 0.075 * S;
  const innerD = L.padD - 0.068 * S;
  const colStep = innerW / baffleCols;
  const topBaffleGeo = makeRoundedBox(colStep - 0.016 * S, 0.018 * S, innerD, 0.008 * S, 2, 2.25);
  const botRibGeo = makeRoundedBox(colStep - 0.022 * S, 0.012 * S, innerD * 0.92, 0.005 * S, 2, 2.3);

  for (let i = 0; i < baffleCols; i++) {
    const bx = L.padX - innerW * 0.5 + colStep * (i + 0.5);
    const topBaffle = makeMesh(`pad_quilt_baffle_top_${i + 1}`, topBaffleGeo, matFleece);
    topBaffle.position.set(bx, L.padTopY - 0.002 * S, L.padZ);
    animGroup.add(topBaffle);

    const botRib = makeMesh(`pad_quilt_rib_bot_${i + 1}`, botRibGeo, matPiping);
    botRib.position.set(bx, L.surfaceY + 0.008 * S, L.padZ);
    animGroup.add(botRib);
  }
  topBaffleGeo.dispose();
  botRibGeo.dispose();

  const stitchSeamGeo = makeRoundedBox(0.007 * S, 0.007 * S, innerD * 0.98, 0.003 * S, 1, 2.4);
  for (let i = 1; i < baffleCols; i++) {
    const sx = L.padX - innerW * 0.5 + colStep * i;
    const seam = makeMesh(`pad_quilt_seam_${i}`, stitchSeamGeo, matPiping);
    seam.position.set(sx, L.padTopY + 0.002 * S, L.padZ);
    animGroup.add(seam);
  }
  stitchSeamGeo.dispose();

  // Perimeter piped edge loop (closed continuous tube around pad boundary)
  const hw = L.padW * 0.5 - 0.004 * S;
  const hd = L.padD * 0.5 - 0.004 * S;
  const cr = 0.036 * S;
  const pipePts = [
    [L.padX - hw + cr, L.padCenterY, L.padZ + hd],
    [L.padX + hw - cr, L.padCenterY, L.padZ + hd],
    [L.padX + hw, L.padCenterY, L.padZ + hd - cr],
    [L.padX + hw, L.padCenterY, L.padZ - hd + cr],
    [L.padX + hw - cr, L.padCenterY, L.padZ - hd],
    [L.padX - hw + cr, L.padCenterY, L.padZ - hd],
    [L.padX - hw, L.padCenterY, L.padZ - hd + cr],
    [L.padX - hw, L.padCenterY, L.padZ + hd - cr]
  ];
  const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 44, 10, { closed: true, profile: 'round' });
  const pipeMesh = markNamedPart(makeMesh('pad_perimeter_piping', pipeGeo, matPiping));
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  // Rear woven care tag (back_34 detail) & front-left stitched thermal badge
  const careTagGeo = makeRoundedBox(0.044 * S, 0.005 * S, 0.030 * S, 0.002 * S, 1, 2.5);
  const careTag = makeMesh('pad_rear_care_tag', careTagGeo, matCtrl);
  careTag.position.set(L.padX - L.padW * 0.28, L.padCenterY, L.padZ - L.padD * 0.5 - 0.010 * S);
  animGroup.add(careTag);
  careTagGeo.dispose();

  const cornerBadgeGeo = makeRoundedBox(0.082 * S, 0.008 * S, 0.040 * S, 0.003 * S, 2, 2.5);
  const cornerBadge = markNamedPart(makeMesh('pad_corner_brand_tag', cornerBadgeGeo, matPiping));
  cornerBadge.position.set(L.padX - L.padW * 0.34, L.padTopY + 0.007 * S, L.padZ + L.padD * 0.34);
  animGroup.add(cornerBadge);
  cornerBadgeGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_pad_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C79C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEAT+', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.06, transparent: false });
  mountSurfaceDecal('pad_corner_brand_face', cornerBadge, matBrandDecal, [0.068 * S, 0.028 * S], {
    face: '+y', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // ---- Optional Body-Wrap Elastic Strap & Buckle ----
  if (L.hasWrapStrap) {
    const strapX = L.padX - L.padW * 0.04;
    const sTopY = L.padTopY + 0.011 * S;
    const sBotY = L.surfaceY + 0.006 * S;
    const sHalfD = L.padD * 0.5 + 0.009 * S;
    const strapPts = [
      [strapX, sTopY, -sHalfD + 0.02 * S],
      [strapX, sTopY + 0.002 * S, 0],
      [strapX, sTopY, sHalfD - 0.02 * S],
      [strapX, L.padCenterY, sHalfD + 0.004 * S],
      [strapX, sBotY, sHalfD - 0.02 * S],
      [strapX, sBotY, -sHalfD + 0.02 * S],
      [strapX, L.padCenterY, -sHalfD - 0.004 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 36, 8, {
      closed: true, profile: 'strap', aspect: 0.18, widthHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh('pad_wrap_strap', strapGeo, matPiping));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.058 * S, 0.012 * S, 0.044 * S, 0.009 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' }));
    const buckle = markNamedPart(makeMesh('pad_strap_buckle', buckleGeo, matMetal));
    buckle.position.set(strapX, sTopY + 0.005 * S, L.padZ + 0.065 * S);
    animGroup.add(buckle);
    buckleGeo.dispose();

    const pinGeo = makeRoundedBox(0.044 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    const bucklePin = makeMesh('pad_strap_buckle_pin', pinGeo, matMetal);
    bucklePin.position.set(strapX, sTopY + 0.006 * S, L.padZ + 0.065 * S);
    animGroup.add(bucklePin);
    pinGeo.dispose();

    const velcroGeo = makeRoundedBox(0.046 * S, 0.006 * S, 0.072 * S, 0.002 * S, 1, 2.4);
    const velcroTab = makeMesh('pad_strap_velcro_tab', velcroGeo, matRubber);
    velcroTab.position.set(strapX, sTopY + 0.004 * S, L.padZ - 0.075 * S);
    animGroup.add(velcroTab);
    velcroGeo.dispose();
  }

  // ---- Detachable Pad-Side Power Connector & Strain Relief ----
  const connBaseX = L.padX + L.padW * 0.5 - 0.008 * S;
  const collarGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.044 * S, 0.007 * S, 2, 2.5);
  const connCollar = markNamedPart(makeMesh('pad_power_receptacle', collarGeo, matCtrl));
  connCollar.position.set(connBaseX, L.padCenterY, L.connZ);
  animGroup.add(connCollar);
  collarGeo.dispose();

  const plugGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.034 * S, 0.006 * S, 2, 2.5);
  const connPlug = markNamedPart(makeMesh('pad_detachable_plug', plugGeo, matRubber));
  connPlug.position.set(connBaseX + 0.034 * S, L.padCenterY, L.connZ);
  animGroup.add(connPlug);
  plugGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.5));
  const connLatch = makeMesh('pad_plug_release_latch', latchGeo, matMetal);
  connLatch.position.set(connBaseX + 0.026 * S, L.padCenterY + 0.013 * S, L.connZ);
  animGroup.add(connLatch);
  latchGeo.dispose();

  const bootProfile = [
    [0, 0],
    [0.011 * S, 0],
    [0.010 * S, 0.012 * S],
    [0.0085 * S, 0.026 * S],
    [0.0075 * S, 0.034 * S],
    [0, 0.034 * S]
  ];
  const bootGeo = makeLatheProfile(bootProfile, 12);
  const padBoot = makeMesh('pad_plug_strain_relief', bootGeo, matRubber);
  padBoot.rotation.z = -Math.PI * 0.5;
  padBoot.position.set(connBaseX + 0.052 * S, L.padCenterY, L.connZ);
  animGroup.add(padBoot);

  // ---- Ergonomic Handheld Digital Controller ----
  const ctrlRubberGeo = makeRoundedBox(L.ctrlW * 0.96, 0.010 * S, L.ctrlD * 0.96, 0.005 * S, 2, 2.5);
  const ctrlRubberBase = makeMesh('controller_rubber_base', ctrlRubberGeo, matRubber);
  ctrlRubberBase.position.set(L.ctrlX, L.ctrlBaseY + 0.005 * S, L.ctrlZ);
  animGroup.add(ctrlRubberBase);
  ctrlRubberGeo.dispose();

  const ctrlBodyGeo = makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.014 * S, 3, 2.6);
  const ctrlBody = markNamedPart(makeMesh('digital_controller_body', ctrlBodyGeo, matCtrl));
  ctrlBody.position.set(L.ctrlX, L.ctrlCenterY, L.ctrlZ);
  animGroup.add(ctrlBody);
  ctrlBodyGeo.dispose();

  const ctrlTopY = L.ctrlCenterY + L.ctrlH * 0.5;

  // Recessed LCD display bay + crisp 512px temperature decal + glass bezel
  const lcdW = L.ctrlW * 0.72;
  const lcdD = L.ctrlD * 0.36;
  const lcdZ = L.ctrlZ - L.ctrlD * 0.21;
  const lcdFrameGeo = makeRecessedPanel(lcdW + 0.012 * S, 0.012 * S, lcdD + 0.012 * S, 0.006 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' });
  const lcdFrame = markNamedPart(makeMesh('controller_lcd_bezel', lcdFrameGeo, matRubber));
  lcdFrame.position.set(L.ctrlX, ctrlTopY - 0.002 * S, lcdZ);
  animGroup.add(lcdFrame);
  lcdFrameGeo.dispose();

  const lcdPlateGeo = makeRoundedBox(lcdW - 0.004 * S, 0.005 * S, lcdD - 0.004 * S, 0.002 * S, 1, 2.5);
  const lcdPlate = makeMesh('controller_lcd_backing', lcdPlateGeo, matRubber);
  lcdPlate.position.set(L.ctrlX, ctrlTopY + 0.001 * S, lcdZ);
  animGroup.add(lcdPlate);
  lcdPlateGeo.dispose();

  const matLcdDecal = makeCanvasDecal('mat_ctrl_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 124px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('55°C', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('HEAT 6 · 2H', w * 0.5, h * 0.76, w - 48);
    for (let b = 0; b < 6; b++) {
      ctx2d.fillStyle = b < 5 ? glowHex : '#2D3748';
      ctx2d.fillRect(58 + b * 68, h - 54, 52, 18);
    }
  }, {
    width: 512, height: 512, roughness: 0.14, metalness: 0.06, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('controller_lcd_screen', lcdPlate, matLcdDecal, [lcdW - 0.008 * S, lcdD - 0.008 * S], {
    face: '+y', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  const lensGeo = makeRoundedBox(lcdW, 0.003 * S, lcdD, 0.001 * S, 1, 2.5);
  const lcdLens = makeMesh('controller_lcd_glass', lensGeo, matGlass, false);
  lcdLens.position.set(L.ctrlX, ctrlTopY + 0.0068 * S, lcdZ);
  animGroup.add(lcdLens);
  lensGeo.dispose();

  // Tactile power button + glowing LED ring + temp +/- & timer buttons
  const pwrZ = L.ctrlZ + L.ctrlD * 0.11;
  const ledRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0035 * S, 8, 18);
  const ledRing = markNamedPart(makeMesh('controller_power_led_ring', ledRingGeo, matGlow, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(L.ctrlX, ctrlTopY + 0.003 * S, pwrZ);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const pwrCapGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.013 * S, 0.006 * S],
    [0.010 * S, 0.0085 * S],
    [0, 0.0085 * S]
  ], 16);
  const pwrBtn = markNamedPart(makeMesh('controller_power_button', pwrCapGeo, matMetal));
  pwrBtn.position.set(L.ctrlX, ctrlTopY - 0.001 * S, pwrZ);
  animGroup.add(pwrBtn);
  pwrCapGeo.dispose();

  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.009 * S, 0.022 * S, 0.004 * S, 2, 2.5));
  const btnMinus = makeMesh('controller_temp_minus_btn', rockerGeo, matRubber);
  btnMinus.position.set(L.ctrlX - 0.019 * S, ctrlTopY + 0.0025 * S, L.ctrlZ + L.ctrlD * 0.28);
  const btnPlus = makeMesh('controller_temp_plus_btn', rockerGeo, matRubber);
  btnPlus.position.set(L.ctrlX + 0.019 * S, ctrlTopY + 0.0025 * S, L.ctrlZ + L.ctrlD * 0.28);
  animGroup.add(btnMinus, btnPlus);
  rockerGeo.dispose();

  const timerBtnGeo = makeRoundedBox(0.044 * S, 0.007 * S, 0.014 * S, 0.003 * S, 2, 2.5);
  const timerBtn = makeMesh('controller_timer_btn', timerBtnGeo, matMetal);
  timerBtn.position.set(L.ctrlX, ctrlTopY + 0.002 * S, L.ctrlZ + L.ctrlD * 0.39);
  animGroup.add(timerBtn);
  timerBtnGeo.dispose();

  // Controller strain relief boots (top -Z input, bottom +Z output)
  const ctrlBootTop = makeMesh('controller_boot_in', bootGeo, matRubber);
  ctrlBootTop.rotation.x = -Math.PI * 0.5;
  ctrlBootTop.position.set(L.ctrlX, L.ctrlCenterY - 0.002 * S, L.ctrlZ - L.ctrlD * 0.5 + 0.004 * S);
  const ctrlBootBot = makeMesh('controller_boot_out', bootGeo, matRubber);
  ctrlBootBot.rotation.x = Math.PI * 0.5;
  ctrlBootBot.position.set(L.ctrlX, L.ctrlCenterY - 0.002 * S, L.ctrlZ + L.ctrlD * 0.5 - 0.004 * S);
  animGroup.add(ctrlBootTop, ctrlBootBot);

  // ---- Sweeping Braided Power Cords & Molded Wall Plug ----
  const cord1Pts = [
    [connBaseX + 0.076 * S, L.padCenterY, L.connZ],
    [connBaseX + 0.125 * S, L.surfaceY + L.rCord + 0.006 * S, L.connZ - 0.015 * S],
    [L.ctrlX + 0.015 * S, L.surfaceY + L.rCord, L.connZ - 0.032 * S],
    [L.ctrlX, L.surfaceY + L.rCord + 0.004 * S, L.ctrlZ - L.ctrlD * 0.5 - 0.055 * S],
    [L.ctrlX, L.ctrlCenterY - 0.002 * S, L.ctrlZ - L.ctrlD * 0.5 - 0.022 * S]
  ];
  const cord1Geo = makeTaperedTube(cord1Pts, L.rCord, 24, 10, { profile: 'round' });
  const cord1Mesh = markNamedPart(makeMesh('power_cord_pad_to_ctrl', cord1Geo, matRubber));
  animGroup.add(cord1Mesh);
  cord1Geo.dispose();

  const plugX = L.ctrlX - 0.032 * S;
  const plugZ = L.padZ - L.padD * 0.42;
  const cord2Pts = [
    [L.ctrlX, L.ctrlCenterY - 0.002 * S, L.ctrlZ + L.ctrlD * 0.5 + 0.022 * S],
    [L.ctrlX + 0.022 * S, L.surfaceY + L.rCord, L.ctrlZ + L.ctrlD * 0.5 + 0.058 * S],
    [L.ctrlX + 0.068 * S, L.surfaceY + L.rCord, L.ctrlZ + 0.02 * S],
    [L.ctrlX + 0.062 * S, L.surfaceY + L.rCord, plugZ + 0.035 * S],
    [plugX + 0.036 * S, L.surfaceY + 0.016 * S, plugZ]
  ];
  const cord2Geo = makeTaperedTube(cord2Pts, L.rCord, 28, 10, { profile: 'round' });
  const cord2Mesh = markNamedPart(makeMesh('power_cord_wall_tail', cord2Geo, matRubber));
  animGroup.add(cord2Mesh);
  cord2Geo.dispose();

  // Molded 2-prong wall plug resting neatly at rear-right
  const plugBoot = makeMesh('wall_plug_strain_relief', bootGeo, matRubber);
  plugBoot.rotation.z = -Math.PI * 0.5;
  plugBoot.position.set(plugX + 0.016 * S, L.surfaceY + 0.016 * S, plugZ);
  animGroup.add(plugBoot);
  bootGeo.dispose();

  const wallPlugGeo = makeRoundedBox(0.044 * S, 0.030 * S, 0.034 * S, 0.007 * S, 2, 2.5);
  const wallPlug = markNamedPart(makeMesh('wall_power_plug', wallPlugGeo, matRubber));
  wallPlug.position.set(plugX, L.surfaceY + 0.016 * S, plugZ);
  animGroup.add(wallPlug);
  wallPlugGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.004 * S, 0.008 * S, 0.001 * S, 1, 2.5));
  for (const [pIdx, pzOff] of [[1, -0.0085 * S], [2, 0.0085 * S]]) {
    const prong = makeMesh(`wall_plug_prong_${pIdx}`, prongGeo, matMetal);
    prong.position.set(plugX - 0.028 * S, L.surfaceY + 0.016 * S, plugZ + pzOff);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  // ---- Sockets & Colliders ----
  addSocket('label_anchor', animGroup, [0, L.padTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('power_port', animGroup, [plugX - 0.040 * S, L.surfaceY + 0.016 * S, plugZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addAutoCollider(animGroup, {
    name: 'col_heating_pad_main',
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