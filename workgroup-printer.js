// Asset: workgroup_printer | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Standing workgroup multifunction printer with articulated ADF scanner lid, prismatic paper tray, recessed flatbed platen, and optional side booklet finisher.
// Rig: hinge_mechanism (lid_pivot, drawer_tray_1_pivot, bypass_tray_pivot) | Sockets: tabletop_center, interior_socket, slot_1

export const meta = {
  id: 'workgroup_printer',
  name: 'Workgroup Multifunction Printer',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_lid', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['printer', 'copier', 'office', 'workgroup', 'tech', 'multifunction', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top of the ADF scanner lid for resting folders, binders, or paper stacks',
    interior_socket: 'Inside the top articulated paper cassette drawer for paper reams or toner pickups',
    slot_1: 'Mid output catch bay for freshly printed document stacks or small office props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_corporate',
      options: ['arctic_corporate', 'graphite_studio', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    paperTrays: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideFinisher: {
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arctic Workgroup MFP',
      values: { colorway: 'arctic_corporate', accentColor: '', paperTrays: 3, hasSideFinisher: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Tray Copier',
      values: { colorway: 'arctic_corporate', accentColor: '', paperTrays: 2, hasSideFinisher: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Enterprise 4-Tray Finisher',
      values: { colorway: 'graphite_studio', accentColor: '', paperTrays: 4, hasSideFinisher: true, openAmount: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Print Queue',
      values: { colorway: 'graphite_studio', accentColor: '#00E5FF', paperTrays: 3, hasSideFinisher: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Beige 4-Tray Tower',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', paperTrays: 4, hasSideFinisher: false, openAmount: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ergonomic_mesh_office_chair',
    'standing_workstation_desk',
    'paper_shredder_bin',
    'dual_monitor_office_rig'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_corporate', 'graphite_studio', 'retro_beige'], 'arctic_corporate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const paperTrays = clampInt(options.paperTrays, 2, 4, 3);
  const hasSideFinisher = options.hasSideFinisher !== undefined ? Boolean(options.hasSideFinisher) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, paperTrays, hasSideFinisher, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    arctic_corporate: { body: '#EAEFF4', dark: '#363E4A', trim: '#BAC5D1', metal: '#B8C4D0', rubber: '#272C34', paper: '#F7F9FB', led: '#00E5FF', screenBg: '#122238' },
    graphite_studio:  { body: '#454D5A', dark: '#252A33', trim: '#6B7688', metal: '#C2CDD8', rubber: '#1C2026', paper: '#F4F6F9', led: '#38D9A9', screenBg: '#101824' },
    retro_beige:      { body: '#DDD3BE', dark: '#4B443B', trim: '#B9AD96', metal: '#AEB6BF', rubber: '#2E2A25', paper: '#FAF5EA', led: '#FF9E2C', screenBg: '#1E2A22' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_corporate;
  const ledHex = resolveHex(accentColor, pal.led);

  const smooth = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.65, 2.5) : 2.5;
  const casterH = 0.062 * S;
  const plinthH = 0.050 * S;
  const bodyW = 0.62 * S;
  const bodyD = 0.58 * S;
  const trayH = 0.132 * S;
  const pedestalH = paperTrays * trayH + 0.044 * S;
  const pedestalBotY = casterH + plinthH;
  const pedestalTopY = pedestalBotY + pedestalH;
  const outputH = 0.185 * S;
  const outputTopY = pedestalTopY + outputH;
  const scannerH = 0.092 * S;
  const scannerTopY = outputTopY + scannerH;
  const lidBaseH = 0.036 * S;
  const adfH = 0.088 * S;
  const trayStroke = 0.24 * S;
  const rCaster = 0.028 * S;
  const finisherW = 0.24 * S;
  const finisherH = pedestalH + outputH * 0.72;

  const L = strictLayout({
    S, smooth, paperTrays, hasSideFinisher,
    casterH, plinthH, bodyW, bodyD, trayH, pedestalH,
    pedestalBotY, pedestalTopY, outputH, outputTopY,
    scannerH, scannerTopY, lidBaseH, adfH, trayStroke,
    rCaster, finisherW, finisherH
  });

  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matDark = makeMat('mat_printer_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.72, metalness: 0.05, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.06
  });
  const matMetal = makeMat('mat_printer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_printer_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_printer_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_printer_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBtnStart = makeMat('mat_printer_btn_start', 'emissive_core', {
    color: '#2ECC71', roughness: 0.24, metalness: 0.08,
    emissive: '#2ECC71', emissiveIntensity: nightMode ? 0.95 : 0.16,
    dayEmissive: '#2ECC71', dayEmissiveIntensity: 0.16,
    nightEmissive: '#2ECC71', nightEmissiveIntensity: 0.95
  });
  const matBtnStop = makeMat('mat_printer_btn_stop', 'cloth_accent', {
    color: '#E04848', roughness: 0.36, metalness: 0.06
  });

  const matScreenDecal = makeCanvasDecal('mat_printer_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E344D';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('READY  ·  WORKGROUP MFP 6200', 18, 30, w - 120);
    ctx2d.fillStyle = '#2ECC71';
    ctx2d.beginPath();
    ctx2d.arc(w - 28, 23, 9, 0, Math.PI * 2);
    ctx2d.fill();

    const tiles = [
      { label: 'COPY', col: '#2F80ED', x: 20 },
      { label: 'SCAN', col: '#27AE60', x: 142 },
      { label: 'PRINT', col: '#F2994A', x: 264 },
      { label: 'FAX', col: '#9B51E0', x: 386 }
    ];
    for (const t of tiles) {
      ctx2d.fillStyle = t.col;
      ctx2d.fillRect(t.x, 64, 106, 92);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(t.label, t.x + 14, 118, 82);
    }

    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('TONER LEVELS (C / M / Y / K)', 20, 186, 260);
    const bars = [
      { c: '#00BCD4', v: 0.82, x: 20 },
      { c: '#E91E63', v: 0.68, x: 142 },
      { c: '#FFC107', v: 0.90, x: 264 },
      { c: '#CFD8DC', v: 0.56, x: 386 }
    ];
    for (const b of bars) {
      ctx2d.fillStyle = '#243548';
      ctx2d.fillRect(b.x, 200, 106, 22);
      ctx2d.fillStyle = b.c;
      ctx2d.fillRect(b.x + 3, 203, Math.round(100 * b.v), 16);
    }
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    emissive: '#88C8FF', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#88C8FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#88C8FF', nightEmissiveIntensity: 0.95
  });

  const matBadgeDecal = makeCanvasDecal('mat_printer_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FA0B5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EAEFF4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('OP-6200 PRO', 20, 56, w - 40);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('LASER DUPLEX · 60 PPM', 20, 96, w - 40);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_corporate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_dark) matByName.mat_printer_dark.color.set(p.dark);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_metal) matByName.mat_printer_metal.color.set(p.metal);
    if (matByName.mat_printer_rubber) matByName.mat_printer_rubber.color.set(p.rubber);
    if (matByName.mat_printer_paper) matByName.mat_printer_paper.color.set(p.paper);
    if (matByName.mat_printer_led) {
      matByName.mat_printer_led.color.set(lHex);
      setDayEmissive(matByName.mat_printer_led, lHex, 0.28);
      setNightEmissive(matByName.mat_printer_led, lHex, 1.45);
    }
    if (matByName.mat_printer_btn_start) {
      setDayEmissive(matByName.mat_printer_btn_start, '#2ECC71', 0.16);
      setNightEmissive(matByName.mat_printer_btn_start, '#2ECC71', 0.95);
    }
    if (matByName.mat_printer_screen) {
      setDayEmissive(matByName.mat_printer_screen, '#88C8FF', 0.22);
      setNightEmissive(matByName.mat_printer_screen, '#88C8FF', 0.95);
    }
  });

  // 1. Plinth & Heavy-Duty Casters
  const plinthMesh = markNamedPart(makeMesh('printer_plinth', makeRoundedBox(L.bodyW - 0.02 * S, L.plinthH, L.bodyD - 0.02 * S, 0.012 * S, 2, L.smooth), matDark));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const casterWheelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rCaster * 0.78, -0.014 * S], [L.rCaster, -0.008 * S],
    [L.rCaster, 0.008 * S], [L.rCaster * 0.78, 0.014 * S], [0, 0.014 * S]
  ], 12);
  casterWheelGeo.rotateZ(Math.PI * 0.5);
  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.044 * S, 0.006 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.075 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.075 * S);
      const wheel = makeMesh(`printer_caster_${tag}`, casterWheelGeo, matRubber);
      wheel.position.set(cx, L.rCaster, cz);
      const fork = makeMesh(`printer_caster_fork_${tag}`, casterForkGeo, matMetal);
      fork.position.set(cx, L.rCaster + 0.024 * S, cz);
      animGroup.add(wheel, fork);
    }
  }

  // 2. Lower Paper Cassette Tower (Recessed Front Bay)
  const pedestalGeo = makeRecessedPanel(L.bodyW, L.pedestalH, L.bodyD, 0.036 * S, 0.050 * S, 0.016 * S, { upAxis: '+z' });
  const pedestalMesh = markNamedPart(makeMesh('printer_pedestal_body', pedestalGeo, matBody));
  pedestalMesh.position.set(0, L.pedestalBotY + L.pedestalH * 0.5, 0);
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const innerTrayW = L.bodyW - 0.088 * S;
  const trayFaceH = L.trayH - 0.012 * S;
  const trayFrontZ = L.bodyD * 0.5 - 0.016 * S;
  const trayBoxD = L.bodyD - 0.14 * S;

  // Top Paper Tray (Articulated Prismatic Slide)
  const topTrayY = L.pedestalTopY - 0.022 * S - L.trayH * 0.5;
  const tray1Pivot = markNamedPart(mountPivotAtLocal('drawer_tray_1_pivot', animGroup, [0, topTrayY, trayFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const tray1Offset = makeOffsetGroup(tray1Pivot, 'drawer_tray_1_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const tray1BoxGeo = makeRecessedPanel(innerTrayW - 0.014 * S, trayFaceH - 0.014 * S, trayBoxD, 0.018 * S, (trayFaceH - 0.014 * S) * 0.78, 0.005 * S, { upAxis: '+y' });
  const tray1Box = markNamedPart(makeMesh('printer_tray_1_box', tray1BoxGeo, matDark));
  tray1Box.position.set(0, -0.004 * S, -trayBoxD * 0.5 - 0.006 * S);
  tray1BoxGeo.dispose();

  const paperReam = markNamedPart(makeMesh('printer_paper_ream', makeRoundedBox(innerTrayW - 0.068 * S, trayFaceH * 0.52, trayBoxD - 0.056 * S, 0.003 * S, 1, 3.0), matPaper));
  paperReam.position.set(0, -0.012 * S, -trayBoxD * 0.5 - 0.006 * S);

  const tray1Face = markNamedPart(makeMesh('printer_tray_1_face', bakeConvexEdgeHighlight(makeRoundedBox(innerTrayW, trayFaceH, 0.024 * S, 0.009 * S, 2, L.smooth)), matBody));
  tray1Face.position.set(0, 0, 0.006 * S);
  const tray1Grip = makeMesh('printer_tray_1_grip', makeRoundedBox(0.14 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.8), matDark);
  tray1Grip.position.set(0, 0.022 * S, 0.018 * S);
  const tray1Gauge = makeMesh('printer_tray_1_gauge', makeRoundedBox(0.018 * S, 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.8), matTrim);
  tray1Gauge.position.set(innerTrayW * 0.38, -0.006 * S, 0.018 * S);
  tray1Offset.add(tray1Box, paperReam, tray1Face, tray1Grip, tray1Gauge);

  // Lower Stacked Paper Trays (2..N)
  const staticFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerTrayW, trayFaceH, 0.024 * S, 0.009 * S, 2, L.smooth));
  const staticGripGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.8);
  const staticGaugeGeo = makeRoundedBox(0.018 * S, 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.8);
  for (let i = 1; i < L.paperTrays; i++) {
    const ty = topTrayY - i * L.trayH;
    const face = makeMesh(`printer_tray_${i + 1}_face`, staticFaceGeo, matBody);
    face.position.set(0, ty, trayFrontZ + 0.006 * S);
    const grip = makeMesh(`printer_tray_${i + 1}_grip`, staticGripGeo, matDark);
    grip.position.set(0, ty + 0.022 * S, trayFrontZ + 0.018 * S);
    const gauge = makeMesh(`printer_tray_${i + 1}_gauge`, staticGaugeGeo, matTrim);
    gauge.position.set(innerTrayW * 0.38, ty - 0.006 * S, trayFrontZ + 0.018 * S);
    animGroup.add(face, grip, gauge);
  }
  staticFaceGeo.dispose(); staticGripGeo.dispose(); staticGaugeGeo.dispose();

  // 3. Mid Output Catch Cavity (C-Shaped Cantilevered Bay)
  const outputDeck = makeMesh('printer_output_deck', makeRoundedBox(L.bodyW - 0.012 * S, 0.022 * S, L.bodyD - 0.012 * S, 0.008 * S, 2, L.smooth), matDark);
  outputDeck.position.set(0, L.pedestalTopY + 0.006 * S, 0);
  animGroup.add(outputDeck);

  const colLeftW = 0.145 * S;
  const colLeft = markNamedPart(makeMesh('printer_mid_column_l', makeRoundedBox(colLeftW, L.outputH + 0.016 * S, L.bodyD - 0.016 * S, 0.014 * S, 2, L.smooth), matBody));
  colLeft.position.set(L.bodyW * 0.5 - colLeftW * 0.5 - 0.008 * S, L.pedestalTopY + L.outputH * 0.5, 0);

  const colRearD = 0.145 * S;
  const colRear = markNamedPart(makeMesh('printer_mid_column_back', makeRoundedBox(L.bodyW - colLeftW - 0.008 * S, L.outputH + 0.016 * S, colRearD, 0.014 * S, 2, L.smooth), matBody));
  colRear.position.set(-colLeftW * 0.5, L.pedestalTopY + L.outputH * 0.5, -L.bodyD * 0.5 + colRearD * 0.5 + 0.008 * S);

  const outputRamp = makeMesh('printer_output_ramp', makeRoundedBox(0.36 * S, 0.014 * S, 0.32 * S, 0.005 * S, 1, 2.6), matTrim);
  outputRamp.position.set(-0.07 * S, L.pedestalTopY + 0.028 * S, 0.06 * S);
  outputRamp.rotation.z = -0.07;

  const printedSheet = makeMesh('printer_printed_sheet', makeRoundedBox(0.28 * S, 0.006 * S, 0.22 * S, 0.002 * S, 1, 2.8), matPaper);
  printedSheet.position.set(-0.07 * S, L.pedestalTopY + 0.038 * S, 0.065 * S);
  printedSheet.rotation.set(0, 0.04, -0.07);

  const bayLedBar = makeMesh('printer_bay_led_bar', makeRoundedBox(0.24 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.6), matLed, false);
  bayLedBar.position.set(-0.06 * S, L.outputTopY - 0.010 * S, L.bodyD * 0.5 - 0.055 * S);
  animGroup.add(colLeft, colRear, outputRamp, printedSheet, bayLedBar);

  // Front Model Badge on Left Column
  mountSurfaceDecal('printer_front_badge', colLeft, matBadgeDecal, [0.11 * S, 0.052 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Left-Side (+X) Manual Bypass Paper Feeder (Articulated Fold-Down Flap)
  const bypassPivot = markNamedPart(mountPivotAtLocal('bypass_tray_pivot', animGroup, [L.bodyW * 0.5 - 0.004 * S, L.pedestalTopY - 0.06 * S, 0.02 * S], {
    role: 'bypass_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-68, 0] },
    defaultOpenRatio: 0.25
  }));
  const bypassOff = makeOffsetGroup(bypassPivot, 'bypass_tray_offset', { rot: [0, 0, -0.30 - openAmount * 0.55] });
  const bypassPlate = makeMesh('printer_bypass_tray', makeRoundedBox(0.018 * S, 0.16 * S, 0.30 * S, 0.006 * S, 1, 2.8), matTrim);
  bypassPlate.position.set(0.010 * S, 0.08 * S, 0);
  const bypassExt = makeMesh('printer_bypass_ext', makeRoundedBox(0.010 * S, 0.08 * S, 0.22 * S, 0.004 * S, 1, 2.8), matDark);
  bypassExt.position.set(0.012 * S, 0.175 * S, 0);
  bypassOff.add(bypassPlate, bypassExt);

  // 5. Optional Right-Side (-X) Booklet & Staple Finisher Tower
  const finisherGroup = makeGroup('printer_finisher_group');
  if (L.hasSideFinisher) {
    const finX = -(L.bodyW * 0.5 + L.finisherW * 0.5 - 0.008 * S);
    const finBody = markNamedPart(makeMesh('printer_finisher_tower', makeRoundedBox(L.finisherW, L.finisherH, L.bodyD - 0.04 * S, 0.016 * S, 2, L.smooth), matBody));
    finBody.position.set(finX, L.casterH + L.finisherH * 0.5, 0);
    finisherGroup.add(finBody);

    const finBridge = makeMesh('printer_finisher_bridge', makeRoundedBox(0.055 * S, 0.11 * S, 0.36 * S, 0.010 * S, 1, 2.6), matDark);
    finBridge.position.set(-L.bodyW * 0.5 - 0.006 * S, L.pedestalTopY + 0.06 * S, 0);
    finisherGroup.add(finBridge);

    for (const sz of [-1, 1]) {
      const fz = sz * (L.bodyD * 0.5 - 0.095 * S);
      const fw = makeMesh(`finisher_caster_${sz > 0 ? 'f' : 'b'}`, casterWheelGeo, matRubber);
      fw.position.set(finX - 0.02 * S, L.rCaster, fz);
      const ff = makeMesh(`finisher_fork_${sz > 0 ? 'f' : 'b'}`, casterForkGeo, matMetal);
      ff.position.set(finX - 0.02 * S, L.rCaster + 0.024 * S, fz);
      finisherGroup.add(fw, ff);
    }

    const finTrayGeo = makeRoundedBox(0.22 * S, 0.014 * S, 0.34 * S, 0.005 * S, 1, 2.8);
    for (const [ti, ty] of [[1, L.pedestalTopY + 0.09 * S], [2, L.pedestalBotY + L.pedestalH * 0.58]]) {
      const tray = makeMesh(`finisher_catch_tray_${ti}`, finTrayGeo, matDark);
      tray.position.set(finX - L.finisherW * 0.5 - 0.075 * S, ty, 0.02 * S);
      tray.rotation.z = -0.26;
      finisherGroup.add(tray);
    }
    finTrayGeo.dispose();

    const finWindow = makeMesh('finisher_status_window', makeRoundedBox(0.12 * S, 0.14 * S, 0.014 * S, 0.005 * S, 1, 2.8), matGlass);
    finWindow.position.set(finX, L.pedestalBotY + L.pedestalH * 0.65, (L.bodyD - 0.04 * S) * 0.5 + 0.002 * S);
    const finHandle = makeMesh('finisher_front_handle', makeRoundedBox(0.022 * S, 0.09 * S, 0.018 * S, 0.005 * S, 1, 2.8), matMetal);
    finHandle.position.set(finX + L.finisherW * 0.28, L.pedestalBotY + L.pedestalH * 0.45, (L.bodyD - 0.04 * S) * 0.5 + 0.008 * S);
    finisherGroup.add(finWindow, finHandle);
    animGroup.add(finisherGroup);
  } else {
    const ventPanel = makeMesh('printer_right_vent', makeRecessedPanel(0.024 * S, 0.24 * S, 0.28 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '-x' }), matDark);
    ventPanel.position.set(-L.bodyW * 0.5 - 0.004 * S, L.pedestalBotY + L.pedestalH * 0.55, 0);
    animGroup.add(ventPanel);
  }
  casterWheelGeo.dispose(); casterForkGeo.dispose();

  // 6. Upper Flatbed Scanner Deck (True Upward Recessed Cavity + Platen Glass + Scan Bar)
  const scannerGeo = makeRecessedPanel(L.bodyW, L.scannerH, L.bodyD, 0.044 * S, 0.046 * S, 0.014 * S, { upAxis: '+y' });
  const scannerDeck = markNamedPart(makeMesh('printer_scanner_deck', scannerGeo, matBody));
  scannerDeck.position.set(0, L.outputTopY + L.scannerH * 0.5, 0);
  animGroup.add(scannerDeck);
  scannerGeo.dispose();

  const scanBedFloor = makeMesh('printer_scan_bed_floor', makeRoundedBox(L.bodyW - 0.098 * S, 0.008 * S, L.bodyD - 0.098 * S, 0.002 * S, 1, 2.8), matDark);
  scanBedFloor.position.set(0, L.scannerTopY - 0.038 * S, 0);

  const scanCarriage = makeMesh('printer_scan_carriage', makeRoundedBox(0.034 * S, 0.016 * S, L.bodyD - 0.12 * S, 0.004 * S, 1, 2.8), matMetal);
  scanCarriage.position.set(-0.08 * S, L.scannerTopY - 0.026 * S, 0);

  const scanLightStrip = makeMesh('printer_scan_light', makeRoundedBox(0.012 * S, 0.006 * S, L.bodyD - 0.14 * S, 0.002 * S, 1, 2.8), matLed, false);
  scanLightStrip.position.set(-0.08 * S, L.scannerTopY - 0.016 * S, 0);

  const platenGlass = markNamedPart(makeMesh('printer_platen_glass', makeRoundedBox(L.bodyW - 0.096 * S, 0.008 * S, L.bodyD - 0.096 * S, 0.002 * S, 1, 3.0), matGlass, false));
  platenGlass.position.set(0, L.scannerTopY - 0.006 * S, 0);
  animGroup.add(scanBedFloor, scanCarriage, scanLightStrip, platenGlass);

  // 7. Cantilevered Touchscreen Control Panel (+Z Front-Left)
  const panelArm = makeMesh('printer_panel_arm', makeRoundedBox(0.09 * S, 0.042 * S, 0.075 * S, 0.008 * S, 1, 2.6), matDark);
  panelArm.position.set(0.09 * S, L.outputTopY + L.scannerH * 0.55, L.bodyD * 0.5 + 0.018 * S);
  animGroup.add(panelArm);

  const panelGroup = makeGroup('printer_control_panel_group');
  panelGroup.position.set(0.09 * S, L.scannerTopY - 0.010 * S, L.bodyD * 0.5 + 0.072 * S);
  panelGroup.rotation.x = -0.58;
  animGroup.add(panelGroup);

  const panelBezel = markNamedPart(makeMesh('printer_control_bezel', makeRoundedBox(0.32 * S, 0.155 * S, 0.028 * S, 0.010 * S, 2, L.smooth), matDark));
  panelGroup.add(panelBezel);

  mountSurfaceDecal('printer_touchscreen_ui', panelBezel, matScreenDecal, [0.215 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [-0.032 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: panelGroup
  });

  const btnStart = makeMesh('printer_btn_start', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.010 * S], [0, 0.010 * S]], 12), matBtnStart, false);
  btnStart.rotation.x = Math.PI * 0.5;
  btnStart.position.set(0.116 * S, -0.026 * S, 0.012 * S);

  const btnStop = makeMesh('printer_btn_stop', makeRoundedBox(0.024 * S, 0.020 * S, 0.010 * S, 0.004 * S, 1, 2.8), matBtnStop);
  btnStop.position.set(0.116 * S, 0.018 * S, 0.015 * S);

  const btnPower = makeMesh('printer_btn_power', makeRoundedBox(0.018 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.8), matLed, false);
  btnPower.position.set(0.116 * S, 0.048 * S, 0.015 * S);
  panelGroup.add(btnStart, btnStop, btnPower);

  // 8. Articulated ADF Scanner Lid (lid_pivot at Upper-Rear Rim)
  const lidHingeZ = -L.bodyD * 0.5 + 0.028 * S;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.scannerTopY, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.040 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const hx of [-L.bodyW * 0.30, L.bodyW * 0.30]) {
    const kn = makeMesh(`printer_lid_hinge_${hx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matDark);
    kn.position.set(hx, 0.004 * S, -0.006 * S);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const lidCenterZ = L.bodyD * 0.5 - 0.028 * S;
  const lidSlab = markNamedPart(makeMesh('printer_lid_slab', makeRoundedBox(L.bodyW - 0.010 * S, L.lidBaseH, L.bodyD - 0.012 * S, 0.012 * S, 2, L.smooth), matBody));
  lidSlab.position.set(0, L.lidBaseH * 0.5 + 0.002 * S, lidCenterZ);

  const lidFoamPad = makeMesh('printer_lid_foam_pad', makeRoundedBox(L.bodyW - 0.11 * S, 0.008 * S, L.bodyD - 0.11 * S, 0.003 * S, 1, 2.8), matPaper);
  lidFoamPad.position.set(0, 0.002 * S, lidCenterZ);

  const adfProfile = [
    [-0.13 * S, 0], [0.13 * S, 0], [0.11 * S, L.adfH], [-0.07 * S, L.adfH], [-0.13 * S, L.adfH * 0.55]
  ];
  const adfHumpGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(adfProfile, L.bodyD - 0.08 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const adfHump = markNamedPart(makeMesh('printer_adf_feeder', adfHumpGeo, matBody));
  adfHump.position.set(L.bodyW * 0.24, L.lidBaseH, lidCenterZ);
  adfHumpGeo.dispose();

  const adfFeedTray = makeMesh('printer_adf_input_tray', makeRoundedBox(0.28 * S, 0.012 * S, L.bodyD - 0.14 * S, 0.005 * S, 1, 2.8), matTrim);
  adfFeedTray.position.set(-0.08 * S, L.lidBaseH + 0.056 * S, lidCenterZ);
  adfFeedTray.rotation.z = -0.14;

  const adfGuideF = makeMesh('printer_adf_guide_f', makeRoundedBox(0.16 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.8), matDark);
  adfGuideF.position.set(-0.06 * S, L.lidBaseH + 0.066 * S, lidCenterZ + 0.12 * S);
  const adfGuideB = makeMesh('printer_adf_guide_b', makeRoundedBox(0.16 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.8), matDark);
  adfGuideB.position.set(-0.06 * S, L.lidBaseH + 0.066 * S, lidCenterZ - 0.12 * S);

  const lidGrip = makeMesh('printer_lid_front_grip', makeRoundedBox(0.14 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.8), matDark);
  lidGrip.position.set(-0.14 * S, L.lidBaseH * 0.55, L.bodyD - 0.024 * S);
  lidOffset.add(lidSlab, lidFoamPad, adfHump, adfFeedTray, adfGuideF, adfGuideB, lidGrip);

  // 9. Back-3/4 Polish (-Z Service Hatch, Louvers, Power/Ethernet Recess & Cable Cleat)
  const rearHatch = markNamedPart(makeMesh('printer_rear_service_hatch', makeRecessedPanel(L.bodyW - 0.12 * S, L.pedestalH * 0.62, 0.024 * S, 0.026 * S, 0.012 * S, 0.005 * S), matTrim));
  rearHatch.rotation.y = Math.PI;
  rearHatch.position.set(0, L.pedestalBotY + L.pedestalH * 0.48, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearHatch);

  const louverGeo = makeRoundedBox(0.24 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.8);
  for (let vi = 0; vi < 4; vi++) {
    const lv = makeMesh(`printer_rear_louver_${vi + 1}`, louverGeo, matDark);
    lv.position.set(-0.08 * S, L.pedestalTopY + 0.045 * S + vi * 0.026 * S, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const ioBox = makeMesh('printer_rear_io_box', makeRoundedBox(0.11 * S, 0.085 * S, 0.020 * S, 0.005 * S, 1, 2.8), matDark);
  ioBox.position.set(L.bodyW * 0.28, L.pedestalBotY + 0.11 * S, -L.bodyD * 0.5 - 0.008 * S);
  const powerPlug = makeMesh('printer_rear_power_inlet', makeRoundedBox(0.036 * S, 0.028 * S, 0.024 * S, 0.004 * S, 1, 2.8), matRubber);
  powerPlug.position.set(L.bodyW * 0.28, L.pedestalBotY + 0.095 * S, -L.bodyD * 0.5 - 0.018 * S);
  animGroup.add(ioBox, powerPlug);

  makeStrutBetween('printer_rear_cable_cleat',
    [L.bodyW * 0.22, L.pedestalBotY + 0.20 * S, -L.bodyD * 0.5 - 0.002 * S],
    [L.bodyW * 0.34, L.pedestalBotY + 0.20 * S, -L.bodyD * 0.5 - 0.002 * S],
    0.009 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
  );

  // 10. Sockets & Colliders
  addSocket('tabletop_center', lidOffset, [-0.06 * S, L.lidBaseH + 0.072 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', tray1Offset, [0, 0.008 * S, -trayBoxD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-0.07 * S, L.pedestalTopY + 0.044 * S, 0.065 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, pedestalMesh, scannerDeck], {
    name: 'col_printer_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasSideFinisher) {
    addAutoCollider(finisherGroup, {
      name: 'col_printer_finisher',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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