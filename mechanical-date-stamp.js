// Asset: mechanical_date_stamp | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mechanical self-inking rotating-band date stamp with prismatic plunger, side lock lever, and optional desk ink dock.

export const meta = {
  id: 'mechanical_date_stamp',
  name: 'Mechanical Date Stamp',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'desk_prop', 'customizable_colorway'],
  sceneTags: ['office', 'retro', 'stamp', 'date_stamp', 'desk', 'stationery', 'mechanical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the turned stamp handle medallion',
    interior_socket: 'Lower stamp carriage ink-and-band cavity',
    slot_1: 'Adjacent desk caddy bay for ink bottle or small stationery'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_walnut',
      options: ['vintage_walnut', 'crimson_office', 'cobalt_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bandCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasInkDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Walnut Date Stamp',
      values: { colorway: 'vintage_walnut', accentColor: '', bandCount: 4, hasInkDock: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Band Stamp',
      values: { colorway: 'crimson_office', accentColor: '', bandCount: 3, hasInkDock: false, pressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy 5-Band Pressed',
      values: { colorway: 'cobalt_atelier', accentColor: '', bandCount: 5, hasInkDock: true, pressAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Backlit Night Desk Stamp',
      values: { colorway: 'cobalt_atelier', accentColor: '#00E5FF', bandCount: 4, hasInkDock: true, pressAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide 5-Band Standalone',
      values: { colorway: 'crimson_office', accentColor: '#FF9E2C', bandCount: 5, hasInkDock: false, pressAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_desk_inkwell',
    'brass_paper_tray',
    'mechanical_stapler',
    'rotary_desk_calendar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeCogPoints,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_walnut', 'crimson_office', 'cobalt_atelier'], 'vintage_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bandCount = clampInt(options.bandCount, 3, 5, 4);
  const hasInkDock = options.hasInkDock !== undefined ? Boolean(options.hasInkDock) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bandCount, hasInkDock, pressAmount, nightMode, scale: scaleVal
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
    vintage_walnut: { body: '#3B424D', wood: '#8B5630', brass: '#D4A24C', steel: '#B8C4D0', rubber: '#262A30', ink: '#C93B4B', glow: '#FF9E2C', dock: '#6E4726' },
    crimson_office: { body: '#B8323E', wood: '#5A3A22', brass: '#D8B058', steel: '#C2CDD8', rubber: '#24282E', ink: '#2F6FD6', glow: '#FF9E2C', dock: '#3A414A' },
    cobalt_atelier: { body: '#2E5EA8', wood: '#9C6B3F', brass: '#CFA04A', steel: '#BCC8D4', rubber: '#22262C', ink: '#C93B4B', glow: '#00E5FF', dock: '#404854' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);
  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const S = scaleVal;
  const dockH = hasInkDock ? 0.036 * S : 0;
  const dockFootH = hasInkDock ? 0.010 * S : 0;
  const dockDeckY = hasInkDock ? dockFootH + dockH - 0.008 * S : 0;
  const stampOriginY = hasInkDock ? dockDeckY - 0.003 * S : 0;

  const bandPitch = 0.030 * S;
  const frameW = (0.145 + (bandCount - 3) * 0.028) * S;
  const frameD = 0.140 * S;
  const footH = 0.014 * S;
  const baseH = 0.038 * S;
  const colW = 0.026 * S;
  const colH = 0.145 * S;
  const colX = frameW * 0.5 - colW * 0.5;
  const barY = stampOriginY + footH + baseH + colH - 0.024 * S;
  const pressTravel = 0.042 * S;
  const yokeRestY = stampOriginY + footH + baseH + colH + 0.036 * S;
  const handleH = 0.125 * S;
  const rHandleTop = 0.034 * S;
  const handleTopY = 0.024 * S + 0.022 * S + handleH;
  const carriageLocalY = -(colH * 0.54);
  const rWheelOuter = 0.028 * S;
  const rWheelInner = 0.022 * S;
  const rAxle = 0.007 * S;
  const rRod = 0.0075 * S;
  const rBolt = 0.0055 * S;
  const dockW = frameW + 0.125 * S;
  const dockD = frameD + 0.055 * S;
  const bottleX = frameW * 0.5 + 0.038 * S;
  const rBottle = 0.022 * S;

  const L = strictLayout({
    S, dockH, dockFootH, dockDeckY, stampOriginY,
    bandPitch, frameW, frameD, footH, baseH, colW, colH, colX, barY,
    pressTravel, yokeRestY, handleH, rHandleTop, handleTopY, carriageLocalY,
    rWheelOuter, rWheelInner, rAxle, rRod, rBolt, dockW, dockD, bottleX, rBottle
  });

  const matBody = makeMat('mat_stamp_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: weatherVal
  });
  const matWood = makeMat('mat_stamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03, weathering: weatherVal
  });
  const matDock = makeMat('mat_stamp_dock', 'wood_natural', {
    color: pal.dock, roughness: 0.72, metalness: 0.03, weathering: weatherVal
  });
  const matSteel = makeMat('mat_stamp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: weatherVal
  });
  const matBrass = makeMat('mat_stamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, weathering: weatherVal
  });
  const matRubber = makeMat('mat_stamp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matInk = makeMat('mat_stamp_ink', 'cloth_accent', {
    color: pal.ink, roughness: 0.58, metalness: 0.04
  });
  const matGlass = makeMat('mat_stamp_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_stamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stamp_body) matByName.mat_stamp_body.color.set(p.body);
    if (matByName.mat_stamp_wood) matByName.mat_stamp_wood.color.set(p.wood);
    if (matByName.mat_stamp_dock) matByName.mat_stamp_dock.color.set(p.dock);
    if (matByName.mat_stamp_steel) matByName.mat_stamp_steel.color.set(p.steel);
    if (matByName.mat_stamp_brass) matByName.mat_stamp_brass.color.set(p.brass);
    if (matByName.mat_stamp_rubber) matByName.mat_stamp_rubber.color.set(p.rubber);
    if (matByName.mat_stamp_ink) matByName.mat_stamp_ink.color.set(p.ink);
    if (matByName.mat_stamp_glow) {
      matByName.mat_stamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stamp_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_stamp_glow, gHex, 1.35);
    }
  });

  if (hasInkDock) {
    const dockGeo = makeRecessedPanel(L.dockW, L.dockH, L.dockD, 0.018 * S, 0.012 * S, 0.008 * S, { upAxis: '+y' });
    const dockMesh = markNamedPart(makeMesh('stamp_ink_dock', dockGeo, matDock));
    dockMesh.position.set(0.028 * S, L.dockFootH + L.dockH * 0.5, 0);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const dockFootGeo = makeRoundedBox(0.028 * S, L.dockFootH + 0.004 * S, 0.028 * S, 0.005 * S, 1, smoothVal);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const df = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, dockFootGeo, matRubber);
        df.position.set(0.028 * S + sx * (L.dockW * 0.5 - 0.024 * S), L.dockFootH * 0.5, sz * (L.dockD * 0.5 - 0.024 * S));
        animGroup.add(df);
      }
    }
    dockFootGeo.dispose();

    const dockTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW * 0.72, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.8));
    const dockTrim = makeMesh('dock_front_trim', dockTrimGeo, matBrass);
    dockTrim.position.set(0.028 * S, L.dockFootH + L.dockH * 0.5, L.dockD * 0.5 + 0.002 * S);
    animGroup.add(dockTrim);
    dockTrimGeo.dispose();

    const bottleGeo = makeLatheProfile([
      [0, 0], [L.rBottle, 0], [L.rBottle, 0.036 * S],
      [L.rBottle * 0.62, 0.048 * S], [L.rBottle * 0.56, 0.060 * S], [0, 0.060 * S]
    ], 16);
    const bottleMesh = markNamedPart(makeMesh('dock_ink_bottle', bottleGeo, matGlass));
    bottleMesh.position.set(L.bottleX, L.dockDeckY - 0.002 * S, -0.012 * S);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const bottleLiquidGeo = makeLatheProfile([
      [0, 0.003 * S], [L.rBottle * 0.84, 0.003 * S], [L.rBottle * 0.84, 0.030 * S], [0, 0.030 * S]
    ], 14);
    const bottleLiquid = makeMesh('dock_ink_liquid', bottleLiquidGeo, matInk);
    bottleLiquid.position.set(L.bottleX, L.dockDeckY - 0.002 * S, -0.012 * S);
    animGroup.add(bottleLiquid);
    bottleLiquidGeo.dispose();

    const bottleCapGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.68, 0], [L.rBottle * 0.68, 0.018 * S], [L.rBottle * 0.58, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const bottleCap = makeMesh('dock_ink_cap', bottleCapGeo, matBrass);
    bottleCap.position.set(L.bottleX, L.dockDeckY + 0.054 * S, -0.012 * S);
    animGroup.add(bottleCap);
    bottleCapGeo.dispose();
  }

  const baseShroudGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.frameW + 0.016 * S, L.baseH, L.frameD + 0.016 * S,
    0.016 * S, L.baseH * 0.68, 0.008 * S, { upAxis: '-y' }
  ));
  const baseShroud = markNamedPart(makeMesh('stamp_base_shroud', baseShroudGeo, matBody));
  baseShroud.position.set(0, L.stampOriginY + L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseShroud);
  baseShroudGeo.dispose();

  const footGeo = makeRoundedBox(0.026 * S, L.footH + 0.006 * S, 0.026 * S, 0.006 * S, 1, smoothVal);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`stamp_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      f.position.set(sx * (L.frameW * 0.5 - 0.008 * S), L.stampOriginY + L.footH * 0.5, sz * (L.frameD * 0.5 - 0.008 * S));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  const colGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(L.colW, L.colH, L.frameD * 0.58, 0.008 * S, 0.006 * S, 0.005 * S, { upAxis: '+x' }));
  const colGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(L.colW, L.colH, L.frameD * 0.58, 0.008 * S, 0.006 * S, 0.005 * S, { upAxis: '-x' }));
  const colL = markNamedPart(makeMesh('stamp_col_l', colGeoL, matSteel));
  colL.position.set(L.colX, L.stampOriginY + L.footH + L.baseH + L.colH * 0.5 - 0.008 * S, 0);
  animGroup.add(colL);
  const colR = markNamedPart(makeMesh('stamp_col_r', colGeoR, matSteel));
  colR.position.set(-L.colX, L.stampOriginY + L.footH + L.baseH + L.colH * 0.5 - 0.008 * S, 0);
  animGroup.add(colR);
  colGeoL.dispose();
  colGeoR.dispose();

  const frontBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.008 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, smoothVal));
  const frontBar = markNamedPart(makeMesh('stamp_front_bar', frontBarGeo, matBody));
  frontBar.position.set(0, L.barY, L.frameD * 0.34);
  animGroup.add(frontBar);
  frontBarGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.008 * S, 0.048 * S, 0.024 * S, 0.007 * S, 2, smoothVal));
  const rearBar = markNamedPart(makeMesh('stamp_rear_bar', rearBarGeo, matBody));
  rearBar.position.set(0, L.barY, -L.frameD * 0.34);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const windowFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.frameW * 0.76, 0.040 * S, 0.012 * S, 0.005 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' }
  ));
  const windowFrame = markNamedPart(makeMesh('stamp_window_frame', windowFrameGeo, matBrass));
  windowFrame.position.set(0, L.barY, L.frameD * 0.34 + 0.014 * S);
  animGroup.add(windowFrame);
  windowFrameGeo.dispose();

  const matDateDecal = makeCanvasDecal('mat_stamp_date_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8323E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#B8323E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RECEIVED · APPROVED', w * 0.5, h * 0.28, w - 48);
    ctx2d.fillStyle = '#1E2430';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.fillText('09 DEC 2026', w * 0.5, h * 0.66, w - 44);
  }, {
    width: 512, height: 256, roughness: 0.36, metalness: 0.04, transparent: false,
    dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.55
  });
  mountSurfaceDecal('stamp_date_decal', frontBar, matDateDecal, [L.frameW * 0.64, 0.030 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const windowGlassGeo = makeRoundedBox(L.frameW * 0.68, 0.032 * S, 0.004 * S, 0.0015 * S, 1, 2.6);
  const windowGlass = makeMesh('stamp_window_glass', windowGlassGeo, matGlass, false);
  windowGlass.position.set(0, L.barY, L.frameD * 0.34 + 0.022 * S);
  animGroup.add(windowGlass);
  windowGlassGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.62, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('stamp_rear_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.barY, -L.frameD * 0.34 - 0.012 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_stamp_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F0D078';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DATEMASTER 40', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('SER. NO. 04-2026', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25, transparent: false });
  mountSurfaceDecal('stamp_serial_decal', rearPlate, matSerialDecal, [L.frameW * 0.54, 0.024 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.008 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`stamp_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * L.colX, L.barY, sz * (L.frameD * 0.34 + 0.013 * S));
      animGroup.add(bolt);
    }
    makeStrutBetween(
      `stamp_guide_rod_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.colX, L.stampOriginY + L.footH + L.baseH * 0.75, 0],
      [sx * L.colX, L.yokeRestY + 0.014 * S, 0],
      L.rRod, matSteel, { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
    );
  }
  boltGeo.dispose();

  const ledCollarGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0.007 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  ledCollarGeo.rotateZ(Math.PI / 2);
  const ledCollar = makeMesh('stamp_led_collar', ledCollarGeo, matBrass);
  ledCollar.position.set(-L.colX - L.colW * 0.5 + 0.003 * S, L.barY + 0.026 * S, 0.018 * S);
  animGroup.add(ledCollar);
  ledCollarGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0065 * S, 10, 8);
  const statusLed = markNamedPart(makeMesh('stamp_status_led', ledGeo, matGlow, false));
  statusLed.position.set(-L.colX - L.colW * 0.5 - 0.008 * S, L.barY + 0.026 * S, 0.018 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -L.colX - L.colW * 0.5 - 0.004 * S, L.barY - 0.012 * S, 0
  ], {
    role: 'lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [pressAmount * 0.55, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 10);
  leverHubGeo.rotateZ(Math.PI / 2);
  const leverHub = makeMesh('stamp_lever_hub', leverHubGeo, matBrass);
  leverHub.position.set(-0.004 * S, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.008 * S, -0.008 * S], [0.008 * S, -0.008 * S],
    [0.010 * S, 0.044 * S], [-0.010 * S, 0.044 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const leverArm = markNamedPart(makeMesh('stamp_lock_lever', leverArmGeo, matInk));
  leverArm.position.set(-0.012 * S, 0, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverCapGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, smoothVal);
  const leverCap = makeMesh('stamp_lever_cap', leverCapGeo, matRubber);
  leverCap.position.set(-0.016 * S, 0.044 * S, 0);
  leverOffset.add(leverCap);
  leverCapGeo.dispose();

  const plungerPivot = markNamedPart(mountPivotAtLocal('drawer_plunger_pivot', animGroup, [0, L.yokeRestY, 0], {
    role: 'stamp_plunger',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.pressTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_offset', {
    rot: [0, 0, 0],
    pos: [0, -pressAmount * L.pressTravel, 0]
  });

  const yokeArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.frameW * 0.54, -0.012 * S], [L.frameW * 0.54, -0.012 * S],
    [L.frameW * 0.46, 0.026 * S], [-L.frameW * 0.46, 0.026 * S]
  ], 0.056 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const yokeArch = markNamedPart(makeMesh('stamp_yoke_arch', yokeArchGeo, matBody));
  yokeArch.position.set(0, 0, 0);
  plungerOffset.add(yokeArch);
  yokeArchGeo.dispose();

  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.012 * S, 0.036 * S, 0.048 * S, 0.006 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const sleeve = makeMesh(`stamp_sleeve_${sx > 0 ? 'l' : 'r'}`, sleeveGeo, matBrass);
    sleeve.position.set(sx * L.colX, -0.014 * S, 0);
    plungerOffset.add(sleeve);
  }
  sleeveGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.010 * S],
    [0.018 * S, 0.020 * S], [0.020 * S, 0.024 * S], [0, 0.024 * S]
  ], 18);
  const ferrule = markNamedPart(makeMesh('stamp_ferrule', ferruleGeo, matBrass));
  ferrule.position.set(0, 0.022 * S, 0);
  plungerOffset.add(ferrule);
  ferruleGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.016 * S, L.handleH * 0.16],
    [0.022 * S, L.handleH * 0.42],
    [0.036 * S, L.handleH * 0.72],
    [0.038 * S, L.handleH * 0.88],
    [L.rHandleTop, L.handleH * 0.98],
    [0, L.handleH]
  ], 22);
  const handleMesh = markNamedPart(makeMesh('stamp_handle', handleGeo, matWood));
  handleMesh.position.set(0, 0.044 * S, 0);
  plungerOffset.add(handleMesh);
  handleGeo.dispose();

  const capRingGeo = new THREE.TorusGeometry(L.rHandleTop * 0.86, 0.004 * S, 8, 20);
  capRingGeo.rotateX(Math.PI / 2);
  const capRing = makeMesh('stamp_cap_ring', capRingGeo, matBrass);
  capRing.position.set(0, 0.044 * S + L.handleH - 0.001 * S, 0);
  plungerOffset.add(capRing);
  capRingGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_stamp_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B424D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F4DF9E';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DATE', cx, cy - 22, w * 0.68);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('2026', cx, cy + 28, w * 0.68);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });
  mountSurfaceDecal('stamp_top_medallion', handleMesh, matMedallionDecal, [L.rHandleTop * 1.55, L.rHandleTop * 1.55], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plungerOffset
  });

  makeStrutBetween(
    'stamp_plunger_stem',
    [0, 0.008 * S, 0],
    [0, L.carriageLocalY + 0.012 * S, 0],
    0.011 * S, matSteel, { embed: 0.008 * S, radialSeg: 12, parent: plungerOffset }
  );

  const carriageW = L.frameW - L.colW * 1.85;
  const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(carriageW, 0.048 * S, 0.068 * S, 0.007 * S, 1, smoothVal));
  const carriage = markNamedPart(makeMesh('stamp_carriage', carriageGeo, matSteel));
  carriage.position.set(0, L.carriageLocalY + 0.010 * S, 0);
  plungerOffset.add(carriage);
  carriageGeo.dispose();

  const inkCartGeo = makeRoundedBox(carriageW * 0.90, 0.018 * S, 0.056 * S, 0.004 * S, 1, 2.6);
  const inkCart = markNamedPart(makeMesh('stamp_ink_cartridge', inkCartGeo, matInk));
  inkCart.position.set(0, L.carriageLocalY + 0.036 * S, 0);
  plungerOffset.add(inkCart);
  inkCartGeo.dispose();

  const inkTabGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.6);
  const inkTab = makeMesh('stamp_ink_tab', inkTabGeo, matInk);
  inkTab.position.set(carriageW * 0.45 + 0.008 * S, L.carriageLocalY + 0.036 * S, 0);
  plungerOffset.add(inkTab);
  inkTabGeo.dispose();

  const diePlatenGeo = makeRoundedBox(carriageW * 0.92, 0.014 * S, 0.054 * S, 0.003 * S, 1, 2.8);
  const diePlaten = markNamedPart(makeMesh('stamp_die_platen', diePlatenGeo, matRubber));
  diePlaten.position.set(0, L.carriageLocalY - 0.036 * S, 0);
  plungerOffset.add(diePlaten);
  diePlatenGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', plungerOffset, [0, L.carriageLocalY - 0.008 * S, 0], {
    role: 'date_band_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const axleGeo = new THREE.CylinderGeometry(L.rAxle, L.rAxle, carriageW + 0.016 * S, 10);
  axleGeo.rotateZ(Math.PI / 2);
  const axleMesh = makeMesh('stamp_band_axle', axleGeo, matBrass);
  dialPivot.add(axleMesh);
  axleGeo.dispose();

  const cogPts = makeCogPoints(12, L.rWheelOuter, L.rWheelInner, 0.48);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.008 * S, 0.0018 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const bandBeltGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rWheelInner * 0.96, -0.008 * S],
    [L.rWheelInner * 0.96, 0.008 * S], [0, 0.008 * S]
  ], 16);
  bandBeltGeo.rotateZ(Math.PI / 2);

  for (let i = 0; i < bandCount; i++) {
    const bx = (i - (bandCount - 1) * 0.5) * L.bandPitch;
    const cog = makeMesh(`stamp_thumb_wheel_${i + 1}`, cogGeo, matBrass);
    cog.position.set(bx + 0.006 * S, 0, 0);
    cog.rotation.x = i * 0.35;
    dialPivot.add(cog);

    const band = makeMesh(`stamp_date_band_${i + 1}`, bandBeltGeo, matRubber);
    band.position.set(bx - 0.003 * S, 0, 0);
    dialPivot.add(band);
  }
  cogGeo.dispose();
  bandBeltGeo.dispose();

  addSocket('top_stack', plungerOffset, [0, L.handleTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.stampOriginY + L.footH + L.baseH * 0.6, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.bottleX, L.dockDeckY + 0.004 * S, 0.028 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_date_stamp_body',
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