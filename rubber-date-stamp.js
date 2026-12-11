// Asset: rubber_date_stamp | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mechanical self-inking rubber date stamp with rotating knurled date bands, slide-out ink cartridge, and optional hinged tin ink pad.

export const meta = {
  id: 'rubber_date_stamp',
  name: 'Rubber Date Stamp',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'mechanical_press', 'customizable_colorway'],
  sceneTags: ['retro', 'office', 'desk', 'stamp', 'stationery', 'mechanical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the ink cartridge tray or companion tin pad for ink-refill or status VFX',
    top_stack: 'Top crown of the turned handle for small desk signifiers or status icons',
    slot_1: 'Stamping footprint beneath the rubber date platen for document or impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_walnut',
      options: ['vintage_walnut', 'office_chrome', 'atelier_brass']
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
    hasInkPad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Walnut Date Stamp',
      values: { colorway: 'vintage_walnut', accentColor: '', bandCount: 4, hasInkPad: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome 3-Band Stamp',
      values: { colorway: 'office_chrome', accentColor: '', bandCount: 3, hasInkPad: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Atelier 5-Band Set',
      values: { colorway: 'atelier_brass', accentColor: '', bandCount: 5, hasInkPad: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Desk Backlit Stamp',
      values: { colorway: 'office_chrome', accentColor: '#00E5FF', bandCount: 4, hasInkPad: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Brass 5-Band',
      values: { colorway: 'atelier_brass', accentColor: '#2F6FD6', bandCount: 5, hasInkPad: false, openAmount: 0.50, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'vintage_brass_desk_bell',
    'mechanical_rotary_card_file',
    'retro_desktop_stapler',
    'wooden_document_inbox_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_walnut', 'office_chrome', 'atelier_brass'], 'vintage_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bandCount = clampInt(options.bandCount, 3, 5, 4);
  const hasInkPad = options.hasInkPad !== undefined ? Boolean(options.hasInkPad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bandCount, hasInkPad, openAmount, nightMode, scale: scaleVal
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
    vintage_walnut: {
      handle: '#7D4B2A',
      steel: '#BCC6D1',
      darkMetal: '#3A414B',
      hardware: '#D4A24C',
      rubber: '#2B3038',
      tin: '#485260',
      accent: '#C93B4B',
      led: '#FF9E2C'
    },
    office_chrome: {
      handle: '#2E3440',
      steel: '#CFD8E3',
      darkMetal: '#434C5C',
      hardware: '#A8B5C4',
      rubber: '#252930',
      tin: '#3B4A62',
      accent: '#2F6FD6',
      led: '#00E5FF'
    },
    atelier_brass: {
      handle: '#5C341E',
      steel: '#D8B25C',
      darkMetal: '#3E362E',
      hardware: '#E6BE63',
      rubber: '#2C2826',
      tin: '#5C4430',
      accent: '#3B8C5A',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_walnut;
  const inkHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const stampW = (0.30 + (bandCount - 3) * 0.036) * S;
  const stampD = 0.21 * S;
  const footH = 0.032 * S;
  const footW = 0.056 * S;
  const uprightW = 0.036 * S;
  const uprightH = 0.224 * S;
  const uprightD = stampD * 0.84;
  const bridgeY = footH + uprightH - 0.010 * S;
  const bridgeH = 0.088 * S;
  const bridgeW = stampW + 0.012 * S;
  const bridgeD = stampD * 0.90;
  const drawerY = footH + 0.156 * S;
  const drawerH = 0.034 * S;
  const drawerW = stampW - footW * 2.0 - 0.018 * S;
  const drawerD = stampD * 0.78;
  const wheelY = footH + 0.080 * S;
  const rWheel = 0.036 * S;
  const rAxle = 0.0085 * S;
  const platenY = footH + 0.012 * S;
  const plungerBaseY = bridgeY + bridgeH;
  const tinW = 0.29 * S;
  const tinD = 0.20 * S;
  const tinH = 0.056 * S;
  const tinLidH = 0.018 * S;
  const clusterGap = 0.072 * S;
  const stampX = hasInkPad ? -(tinW * 0.5 + clusterGap * 0.5) : 0;
  const tinX = hasInkPad ? (stampW * 0.5 + clusterGap * 0.5) : 0;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, bandCount, hasInkPad, stampW, stampD, footH, footW,
    uprightW, uprightH, uprightD, bridgeY, bridgeH, bridgeW, bridgeD,
    drawerY, drawerH, drawerW, drawerD, wheelY, rWheel, rAxle,
    platenY, plungerBaseY, tinW, tinD, tinH, tinLidH, clusterGap,
    stampX, tinX, smooth
  });

  const matHandle = makeMat('mat_stamp_handle', 'wood_natural', {
    color: pal.handle, roughness: 0.68, metalness: 0.03,
    microKind: colorway === 'office_chrome' ? 'rubber' : 'wood'
  });
  const matSteel = makeMat('mat_stamp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_stamp_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matHardware = makeMat('mat_stamp_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_stamp_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matTin = makeMat('mat_stamp_tin', 'secondary_trim', {
    color: pal.tin, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matInkPad = makeMat('mat_stamp_ink_pad', 'cloth_accent', {
    color: inkHex, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matAccent = makeMat('mat_stamp_accent', 'cloth_accent', {
    color: inkHex, roughness: 0.42, metalness: 0.08
  });
  const matGlass = makeMat('mat_stamp_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_stamp_led', 'emissive_core', {
    color: ledHex, roughness: 0.18, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_walnut;
    const iHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_stamp_handle) matByName.mat_stamp_handle.color.set(p.handle);
    if (matByName.mat_stamp_steel) matByName.mat_stamp_steel.color.set(p.steel);
    if (matByName.mat_stamp_dark_metal) matByName.mat_stamp_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_stamp_hardware) matByName.mat_stamp_hardware.color.set(p.hardware);
    if (matByName.mat_stamp_rubber) matByName.mat_stamp_rubber.color.set(p.rubber);
    if (matByName.mat_stamp_tin) matByName.mat_stamp_tin.color.set(p.tin);
    if (matByName.mat_stamp_ink_pad) matByName.mat_stamp_ink_pad.color.set(iHex);
    if (matByName.mat_stamp_accent) matByName.mat_stamp_accent.color.set(iHex);
    if (matByName.mat_stamp_led) {
      matByName.mat_stamp_led.color.set(lHex);
      setDayEmissive(matByName.mat_stamp_led, lHex, 0.16);
      setNightEmissive(matByName.mat_stamp_led, lHex, 1.45);
    }
  });

  const stampBaseGroup = animGroup;
  const footGeo = makeRoundedBox(L.footW, L.footH, L.stampD, 0.010 * S, 2, L.smooth);
  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, L.uprightH, L.uprightD, 0.008 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const lockBtnGeo = makeRoundedBox(0.018 * S, 0.042 * S, 0.058 * S, 0.006 * S, 2, L.smooth);

  for (const [si, sx] of [-1, 1].entries()) {
    const tag = sx < 0 ? 'r' : 'l';
    const px = L.stampX + sx * (L.stampW * 0.5 - L.footW * 0.5);

    const foot = markNamedPart(makeMesh(`stamp_foot_${tag}`, footGeo, matRubber));
    foot.position.set(px, L.footH * 0.5, 0);
    stampBaseGroup.add(foot);

    const upright = markNamedPart(makeMesh(`stamp_upright_${tag}`, uprightGeo, matSteel));
    upright.position.set(px, L.footH + L.uprightH * 0.5 - 0.010 * S, 0);
    stampBaseGroup.add(upright);

    const lockBtn = makeMesh(`stamp_lock_btn_${tag}`, lockBtnGeo, matAccent);
    lockBtn.position.set(L.stampX + sx * (L.stampW * 0.5 + 0.004 * S), L.bridgeY + L.bridgeH * 0.34, 0);
    stampBaseGroup.add(lockBtn);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`stamp_bolt_${tag}_${sz > 0 ? 'f' : 'b'}_${si}`, rivetGeo, matHardware);
      bolt.position.set(px, L.footH + 0.032 * S, sz * (L.uprightD * 0.5 + 0.004 * S));
      stampBaseGroup.add(bolt);
    }
  }
  footGeo.dispose();
  uprightGeo.dispose();
  lockBtnGeo.dispose();

  const rearTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stampW - L.footW * 0.6, 0.022 * S, 0.024 * S, 0.006 * S, 1, L.smooth));
  const rearTie = makeMesh('stamp_rear_tie_bar', rearTieGeo, matDarkMetal);
  rearTie.position.set(L.stampX, L.footH + 0.014 * S, -(L.uprightD * 0.5 - 0.014 * S));
  stampBaseGroup.add(rearTie);
  rearTieGeo.dispose();

  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.014 * S, 2, L.smooth));
  const bridgeMesh = markNamedPart(makeMesh('stamp_upper_bridge', bridgeGeo, matDarkMetal));
  bridgeMesh.position.set(L.stampX, L.bridgeY + L.bridgeH * 0.5, 0);
  stampBaseGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const winW = L.bridgeW * 0.72;
  const winH = L.bridgeH * 0.66;
  const winD = 0.022 * S;
  const winRecess = 0.012 * S;
  const winBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(winW, winH, winD, 0.010 * S, winRecess, 0.004 * S, { upAxis: '+z' }));
  const winBezel = markNamedPart(makeMesh('stamp_index_bezel', winBezelGeo, matSteel));
  winBezel.position.set(L.stampX, L.bridgeY + L.bridgeH * 0.48, L.bridgeD * 0.5 + winD * 0.5 - 0.004 * S);
  stampBaseGroup.add(winBezel);
  winBezelGeo.dispose();

  const matDateDecal = makeCanvasDecal('mat_stamp_date_window', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F2E7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = inkHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = inkHex;
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RECEIVED', w * 0.5, h * 0.30, w - 56);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.fillText('08 DEC 2026', w * 0.5, h * 0.68, w - 52);
  }, { width: 512, height: 256, roughness: 0.45, metalness: 0.02, transparent: false });
  mountSurfaceDecal('stamp_date_index_card', winBezel, matDateDecal, [winW - 0.024 * S, winH - 0.022 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: winRecess,
    surfaceOffset: 0.0025 * S,
    parent: stampBaseGroup
  });

  const lensGeo = makeRoundedBox(winW - 0.022 * S, winH - 0.020 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
  const lensMesh = makeMesh('stamp_index_glass', lensGeo, matGlass, false);
  lensMesh.position.set(L.stampX, L.bridgeY + L.bridgeH * 0.48, L.bridgeD * 0.5 + winD - 0.007 * S);
  stampBaseGroup.add(lensMesh);
  lensGeo.dispose();

  const ledGeo = makeRoundedBox(winW * 0.58, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const ledMesh = markNamedPart(makeMesh('stamp_status_led', ledGeo, matLed, false));
  ledMesh.position.set(L.stampX, L.bridgeY + L.bridgeH - 0.008 * S, L.bridgeD * 0.5 + 0.003 * S);
  stampBaseGroup.add(ledMesh);
  ledGeo.dispose();

  const serialPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(winW * 0.78, winH * 0.76, 0.010 * S, 0.003 * S, 1, 2.4));
  const serialPlate = markNamedPart(makeMesh('stamp_rear_serial_plate', serialPlateGeo, matHardware));
  serialPlate.position.set(L.stampX, L.bridgeY + L.bridgeH * 0.50, -(L.bridgeD * 0.5 + 0.003 * S));
  stampBaseGroup.add(serialPlate);
  serialPlateGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_stamp_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4E8CC';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL D-26', w * 0.5, h * 0.36, w - 44);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('HEAVY DUTY · PAT.84', w * 0.5, h * 0.70, w - 44);
  }, { width: 384, height: 192, roughness: 0.38, metalness: 0.25, transparent: false });
  mountSurfaceDecal('stamp_rear_serial_label', serialPlate, matSerialDecal, [winW * 0.70, winH * 0.64], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: stampBaseGroup
  });

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ink_pivot', stampBaseGroup, [L.stampX, L.drawerY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.095 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_ink_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * 0.082 * S]
  });

  const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.62, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('stamp_ink_cartridge_tray', trayGeo, matDarkMetal));
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const cartPadGeo = makeRoundedBox(L.drawerW - 0.036 * S, L.drawerH * 0.52, L.drawerD - 0.036 * S, 0.005 * S, 1, 2.2);
  const cartPad = makeMesh('stamp_ink_cartridge_pad', cartPadGeo, matInkPad);
  cartPad.position.set(0, 0.003 * S, 0);
  drawerOffset.add(cartPad);
  cartPadGeo.dispose();

  const pullTabGeo = makeRoundedBox(L.drawerW * 0.44, L.drawerH * 0.72, 0.018 * S, 0.005 * S, 1, 2.3);
  for (const sz of [-1, 1]) {
    const tab = makeMesh(`stamp_drawer_tab_${sz > 0 ? 'f' : 'b'}`, pullTabGeo, matAccent);
    tab.position.set(0, 0, sz * (L.drawerD * 0.5 + 0.006 * S));
    drawerOffset.add(tab);
  }
  pullTabGeo.dispose();

  const pressPivot = markNamedPart(mountPivotAtLocal('stamp_press_pivot', stampBaseGroup, [L.stampX, L.plungerBaseY, 0], {
    role: 'stamp_plunger',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.042 * S, 0] },
    defaultOpenRatio: 0
  }));
  const pressOffset = makeOffsetGroup(pressPivot, 'stamp_press_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  const yokeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.88, 0.030 * S, L.bridgeD * 0.76, 0.010 * S, 2, L.smooth));
  const yokeCap = markNamedPart(makeMesh('stamp_plunger_yoke', yokeCapGeo, matSteel));
  yokeCap.position.set(0, 0.032 * S, 0);
  pressOffset.add(yokeCap);
  yokeCapGeo.dispose();

  const rSpring = 0.017 * S;
  const springGeo = wrapRibbonOnSurface(rSpring, -0.008 * S, 0.024 * S, {
    turns: 4.5, samples: 40, thickness: 0.0045 * S, width: 0.0045 * S, profile: 'round'
  });
  for (const sx of [-1, 1]) {
    const gx = sx * (L.bridgeW * 0.33);
    makeStrutBetween(`stamp_guide_rod_${sx > 0 ? 'l' : 'r'}`, [gx, -0.025 * S, 0], [gx, 0.032 * S, 0], 0.008 * S, matSteel, {
      embed: 0.006 * S, radialSeg: 10, parent: pressOffset
    });
    const springMesh = makeMesh(`stamp_return_spring_${sx > 0 ? 'l' : 'r'}`, springGeo, matHardware);
    springMesh.position.set(gx, 0, 0);
    pressOffset.add(springMesh);
  }
  springGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0.040 * S],
    [0.034 * S, 0.040 * S],
    [0.036 * S, 0.052 * S],
    [0.030 * S, 0.068 * S],
    [0.028 * S, 0.084 * S],
    [0, 0.084 * S]
  ], lodSeg(18, 12));
  const ferrule = markNamedPart(makeMesh('stamp_handle_ferrule', ferruleGeo, matHardware));
  pressOffset.add(ferrule);
  ferruleGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0.074 * S],
    [0.026 * S, 0.074 * S],
    [0.029 * S, 0.115 * S],
    [0.048 * S, 0.165 * S],
    [0.068 * S, 0.215 * S],
    [0.066 * S, 0.252 * S],
    [0.048 * S, 0.284 * S],
    [0.026 * S, 0.296 * S],
    [0, 0.298 * S]
  ], lodSeg(20, 14));
  const handleMesh = markNamedPart(makeMesh('stamp_turned_handle', handleGeo, matHandle));
  pressOffset.add(handleMesh);
  handleGeo.dispose();

  const rMedallion = 0.025 * S;
  const medallionGeo = new THREE.CylinderGeometry(rMedallion, rMedallion * 1.06, 0.010 * S, lodSeg(18, 12));
  const medallion = markNamedPart(makeMesh('stamp_crown_medallion', medallionGeo, matHardware));
  medallion.position.set(0, 0.297 * S, 0);
  pressOffset.add(medallion);
  medallionGeo.dispose();

  const matCrownDecal = makeCanvasDecal('mat_stamp_crown_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BE63';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('26', w * 0.5, h * 0.52, w * 0.58);
  }, { size: 256, roughness: 0.28, metalness: 0.35, clipCircle: true });
  mountSurfaceDecal('stamp_crown_emblem', medallion, matCrownDecal, [rMedallion * 1.76, rMedallion * 1.76], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: pressOffset
  });

  const dateWheelLocalY = L.wheelY - L.plungerBaseY;
  const platenLocalY = L.platenY - L.plungerBaseY;
  const carriageHalfW = L.drawerW * 0.5 - 0.008 * S;

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `stamp_carriage_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * carriageHalfW, 0.020 * S, 0],
      [sx * carriageHalfW, platenLocalY, 0],
      0.0075 * S,
      matSteel,
      { embed: 0.008 * S, radialSeg: 8, parent: pressOffset }
    );
  }

  const dateWheelPivot = markNamedPart(mountPivotAtLocal('date_wheel_pivot', pressOffset, [0, dateWheelLocalY, 0], {
    role: 'date_roller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  makeStrutBetween('stamp_wheel_axle', [-carriageHalfW, 0, 0], [carriageHalfW, 0, 0], L.rAxle, matHardware, {
    embed: 0.010 * S, radialSeg: 10, parent: dateWheelPivot
  });

  const cogPts = makeCogPoints(16, L.rWheel, L.rWheel * 0.85, 0.48);
  const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.016 * S, 0.0025 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const bandLoopH = (L.wheelY - L.platenY) + L.rWheel * 0.65;
  const bandLoopGeo = makeRoundedBox(0.022 * S, bandLoopH, 0.044 * S, 0.007 * S, 1, 2.2);
  const bandSpan = carriageHalfW * 1.56;

  for (let i = 0; i < L.bandCount; i++) {
    const u = L.bandCount === 1 ? 0 : (i / (L.bandCount - 1)) - 0.5;
    const bx = u * bandSpan;

    const wheel = makeMesh(`stamp_date_wheel_${i + 1}`, wheelGeo, i % 2 === 0 ? matSteel : matHardware);
    wheel.position.set(bx, 0, 0);
    dateWheelPivot.add(wheel);

    const band = makeMesh(`stamp_rubber_band_${i + 1}`, bandLoopGeo, matRubber);
    band.position.set(bx, (dateWheelLocalY + platenLocalY) * 0.5 + 0.006 * S, 0);
    pressOffset.add(band);
  }
  wheelGeo.dispose();
  bandLoopGeo.dispose();

  const platenW = carriageHalfW * 2.0 + 0.012 * S;
  const platenGeo = bakeConvexEdgeHighlight(makeRoundedBox(platenW, 0.020 * S, 0.072 * S, 0.005 * S, 1, L.smooth));
  const platenMesh = markNamedPart(makeMesh('stamp_platen_holder', platenGeo, matDarkMetal));
  platenMesh.position.set(0, platenLocalY + 0.006 * S, 0);
  pressOffset.add(platenMesh);
  platenGeo.dispose();

  const dieGeo = makeRoundedBox(platenW - 0.016 * S, 0.014 * S, 0.056 * S, 0.003 * S, 1, 2.2);
  const dieMesh = markNamedPart(makeMesh('stamp_rubber_die', dieGeo, matAccent));
  dieMesh.position.set(0, platenLocalY - 0.006 * S, 0);
  pressOffset.add(dieMesh);
  dieGeo.dispose();

  if (L.hasInkPad) {
    const tinBaseGeo = makeRecessedPanel(L.tinW, L.tinH, L.tinD, 0.018 * S, L.tinH * 0.66, 0.008 * S, { upAxis: '+y' });
    const tinBase = markNamedPart(makeMesh('ink_pad_tin_base', tinBaseGeo, matTin));
    tinBase.position.set(L.tinX, L.tinH * 0.5, 0);
    animGroup.add(tinBase);
    tinBaseGeo.dispose();

    const tinPadGeo = makeRoundedBox(L.tinW - 0.044 * S, L.tinH * 0.56, L.tinD - 0.044 * S, 0.007 * S, 2, 2.2);
    const tinPad = markNamedPart(makeMesh('ink_pad_felt_cushion', tinPadGeo, matInkPad));
    tinPad.position.set(L.tinX, L.tinH * 0.54, 0);
    animGroup.add(tinPad);
    tinPadGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.tinX, L.tinH, -L.tinD * 0.5], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-105, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

    const tinLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tinW + 0.006 * S, L.tinLidH, L.tinD + 0.006 * S, 0.007 * S, 2, L.smooth));
    const tinLid = markNamedPart(makeMesh('ink_pad_tin_lid', tinLidGeo, matTin));
    tinLid.position.set(0, L.tinLidH * 0.5, L.tinD * 0.5);
    lidOffset.add(tinLid);
    tinLidGeo.dispose();

    const claspGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    const clasp = makeMesh('ink_pad_lid_clasp', claspGeo, matHardware);
    clasp.position.set(0, 0.004 * S, L.tinD + 0.006 * S);
    lidOffset.add(clasp);
    claspGeo.dispose();

    const hingeGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.036 * S, 8);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
      const hinge = makeMesh(`ink_pad_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matHardware);
      hinge.position.set(L.tinX + sx * (L.tinW * 0.28), L.tinH, -(L.tinD * 0.5 + 0.002 * S));
      animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const matTinLabel = makeCanvasDecal('mat_ink_tin_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5EFE2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = inkHex;
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.strokeStyle = '#2B3038';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(32, 32, w - 64, h - 64);
      ctx2d.fillStyle = inkHex;
      ctx2d.font = 'bold 54px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('STAMP PAD', w * 0.5, h * 0.38, w - 96);
      ctx2d.fillStyle = '#2B3038';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.fillText('ARCHIVAL INK · NO. 2', w * 0.5, h * 0.70, w - 96);
    }, { width: 512, height: 320, roughness: 0.48, metalness: 0.04, transparent: false });
    mountSurfaceDecal('ink_pad_lid_label', tinLid, matTinLabel, [L.tinW * 0.78, L.tinD * 0.70], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: lidOffset
    });

    addAutoCollider([tinBase], {
      name: 'col_ink_pad_tin',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  rivetGeo.dispose();

  addSocket('interior_socket', L.hasInkPad ? animGroup : drawerOffset, L.hasInkPad ? [L.tinX, L.tinH * 0.85, 0] : [0, 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', pressOffset, [0, 0.305 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.stampX, 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([bridgeMesh, handleMesh], {
    name: 'col_rubber_date_stamp',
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