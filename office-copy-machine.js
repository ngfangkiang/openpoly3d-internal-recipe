// Asset: office_copy_machine | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Floor-standing multifunction office copier with hinged ADF scanner lid, sliding paper cassette, recessed output bay, and optional side finisher.

export const meta = {
  id: 'office_copy_machine',
  name: 'Office Copy Machine',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_equipment', 'openable_container', 'sliding_drawer', 'customizable_colorway'],
  sceneTags: ['office', 'copier', 'printer', 'scanner', 'workstation', 'tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the ADF scanner lid for stacking folders, clipboards, or paper reams',
    interior_socket: 'Inside the top pull-out paper cassette for A4 paper reams or small office items',
    slot_1: 'Inside the front recessed print output bay for printed document stacks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_white',
      options: ['alpine_white', 'graphite_pro', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayCount: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Office MFP',
      values: { colorway: 'alpine_white', accentColor: '', trayCount: 3, hasSideFinisher: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Copier',
      values: { colorway: 'graphite_pro', accentColor: '', trayCount: 2, hasSideFinisher: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Enterprise Finisher Tower',
      values: { colorway: 'alpine_white', accentColor: '', trayCount: 4, hasSideFinisher: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late-Night Scan Job',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', trayCount: 3, hasSideFinisher: false, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Print Room',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', trayCount: 4, hasSideFinisher: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_paper_shredder',
    'rolling_filing_cabinet',
    'office_water_dispenser',
    'ergonomic_mesh_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_white', 'graphite_pro', 'retro_beige'], 'alpine_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayCount = clampInt(options.trayCount, 2, 4, 3);
  const hasSideFinisher = options.hasSideFinisher !== undefined ? Boolean(options.hasSideFinisher) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, trayCount, hasSideFinisher, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

  const PALETTES = {
    alpine_white: { body: '#E8EDF2', trim: '#2F3640', metal: '#B8C4D0', rubber: '#22262D', paper: '#F9FAFB', accent: '#00C896', glass: '#8FD3F4' },
    graphite_pro: { body: '#464E5B', trim: '#222730', metal: '#A8B5C4', rubber: '#1B1E24', paper: '#F4F6F8', accent: '#00E5FF', glass: '#7CC6EB' },
    retro_beige:  { body: '#D9CEB4', trim: '#4F473E', metal: '#B5AEA0', rubber: '#2C2824', paper: '#FAF5E8', accent: '#FF9E2C', glass: '#9BC8D9' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_white;
  const accentHex = resolveHex(accentColor, pal.accent);

  const rWheel = 0.026 * S;
  const plinthH = 0.052 * S;
  const plinthY = rWheel * 2 - 0.008 * S;
  const plinthTopY = plinthY + plinthH;
  const bodyW = 0.66 * S;
  const bodyD = 0.62 * S;
  const trayH = 0.118 * S;
  const trayGap = 0.012 * S;
  const lowerTrayCount = trayCount - 1;
  const lowerBlockH = lowerTrayCount * (trayH + trayGap) + 0.026 * S;
  const topBayH = trayH + 0.028 * S;
  const pedestalH = lowerBlockH + topBayH;
  const bayH = 0.205 * S;
  const scannerH = 0.095 * S;
  const scannerY = plinthTopY + pedestalH + bayH;
  const lidHingeY = scannerY + scannerH;
  const lidHingeZ = -bodyD * 0.5 + 0.018 * S;
  const lidThick = 0.036 * S;
  const adfH = 0.105 * S;
  const trayW = bodyW - 0.088 * S;
  const trayD = bodyD * 0.72;
  const drawerStroke = 0.24 * S;
  const finisherW = 0.25 * S;
  const finisherH = pedestalH + bayH * 0.88;

  const L = strictLayout({
    S, rWheel, plinthH, plinthY, plinthTopY, bodyW, bodyD, trayH, trayGap,
    lowerTrayCount, lowerBlockH, topBayH, pedestalH, bayH, scannerH, scannerY,
    lidHingeY, lidHingeZ, lidThick, adfH, trayW, trayD, drawerStroke, finisherW, finisherH
  });

  const matBody = makeMat('mat_copier_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_copier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.06
  });
  const matRubber = makeMat('mat_copier_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_copier_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_copier_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_copier_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.46, depthWrite: false
  });
  const matLed = makeMat('mat_copier_led', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.35,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStopBtn = makeMat('mat_copier_stop', 'cloth_accent', {
    color: '#D9434F', roughness: 0.36, metalness: 0.06
  });

  const matScreenDecal = makeCanvasDecal('mat_copier_screen_ui', (ctx, w, h) => {
    ctx.fillStyle = '#101824';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1B293C';
    ctx.fillRect(14, 14, w - 28, 44);
    ctx.fillStyle = '#00E5FF';
    ctx.fillRect(24, 28, 14, 16);
    ctx.fillStyle = '#EAF4FF';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('READY TO COPY', 50, 44, w - 180);
    ctx.fillStyle = '#7AA2C7';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('A4 100%', w - 120, 44, 100);
    const cards = [
      { x: 20, label: 'COPY', col: '#2563EB' },
      { x: 184, label: 'SCAN', col: '#0891B2' },
      { x: 348, label: 'PRINT', col: '#059669' }
    ];
    for (const c of cards) {
      ctx.fillStyle = c.col;
      ctx.fillRect(c.x, 76, 144, 118);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(c.label, c.x + 28, 144, 100);
    }
    ctx.fillStyle = '#1E2D42';
    ctx.fillRect(20, 212, 310, 86);
    ctx.fillStyle = '#9BB7D4';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('COPIES', 36, 242, 120);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText('01', 36, 286, 120);
    ctx.fillStyle = '#22D38A';
    ctx.fillRect(180, 232, 134, 18);
    ctx.fillStyle = '#38BDF8';
    ctx.fillRect(180, 264, 96, 18);
    ctx.fillStyle = '#16A34A';
    ctx.fillRect(348, 212, 144, 86);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('START', 376, 265, 100);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.26,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.26,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matBadgeDecal = makeCanvasDecal('mat_copier_badge', (ctx, w, h) => {
    ctx.fillStyle = '#1E2530';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00C896';
    ctx.fillRect(8, 12, 10, h - 24);
    ctx.fillStyle = '#F1F5F9';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('MFP-9000 PRO', 28, 41, w - 40);
  }, { width: 256, height: 64, transparent: false, roughness: 0.30, metalness: 0.22 });

  const matRearSpecDecal = makeCanvasDecal('mat_copier_rear_spec', (ctx, w, h) => {
    ctx.fillStyle = '#E5E7EB';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('OPENPOLY MFP-9000', 18, 36, w - 36);
    ctx.font = '16px sans-serif';
    ctx.fillText('220-240V ~ 50/60Hz 1.5kW', 18, 66, w - 36);
    ctx.fillText('CLASS 1 LASER PRODUCT', 18, 92, w - 36);
    ctx.fillStyle = '#D97706';
    ctx.fillRect(18, 102, w - 36, 12);
  }, { width: 256, height: 128, transparent: false, roughness: 0.45, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_white;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_copier_body) matByName.mat_copier_body.color.set(p.body);
    if (matByName.mat_copier_trim) matByName.mat_copier_trim.color.set(p.trim);
    if (matByName.mat_copier_metal) matByName.mat_copier_metal.color.set(p.metal);
    if (matByName.mat_copier_rubber) matByName.mat_copier_rubber.color.set(p.rubber);
    if (matByName.mat_copier_paper) matByName.mat_copier_paper.color.set(p.paper);
    if (matByName.mat_copier_glass) matByName.mat_copier_glass.color.set(p.glass);
    if (matByName.mat_copier_led) {
      matByName.mat_copier_led.color.set(aHex);
      setDayEmissive(matByName.mat_copier_led, aHex, 0.35);
      setNightEmissive(matByName.mat_copier_led, aHex, 1.55);
    }
    if (matByName.mat_copier_screen_ui) {
      setDayEmissive(matByName.mat_copier_screen_ui, '#FFFFFF', 0.26);
      setNightEmissive(matByName.mat_copier_screen_ui, '#FFFFFF', 1.15);
    }
  });

  const chassisGroup = makeGroup('copier_chassis_group');
  animGroup.add(chassisGroup);

  const casterWheelGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rWheel * 0.88, -0.015 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.88, 0.015 * S], [0, 0.015 * S]
  ], 12);
  const casterForkGeo = makeRoundedBox(0.036 * S, L.rWheel * 1.35, 0.036 * S, 0.006 * S, 1, 2.6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.085 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.085 * S);
      const wheel = makeMesh(`copier_caster_wheel_${tag}`, casterWheelGeo, matRubber);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(cx, L.rWheel, cz);
      const fork = makeMesh(`copier_caster_fork_${tag}`, casterForkGeo, matMetal);
      fork.position.set(cx, L.rWheel * 1.45, cz);
      chassisGroup.add(wheel, fork);
    }
  }

  const plinthMesh = markNamedPart(makeMesh(
    'copier_plinth',
    makeRoundedBox(L.bodyW - 0.02 * S, L.plinthH, L.bodyD - 0.02 * S, 0.014 * S, 2, smooth),
    matTrim
  ));
  plinthMesh.position.set(0, L.plinthY + L.plinthH * 0.5, 0);
  chassisGroup.add(plinthMesh);

  const lowerPedestal = markNamedPart(makeMesh(
    'copier_lower_pedestal',
    makeRoundedBox(L.bodyW, L.lowerBlockH, L.bodyD, 0.018 * S, 2, smooth),
    matBody
  ));
  lowerPedestal.position.set(0, L.plinthTopY + L.lowerBlockH * 0.5, 0);
  chassisGroup.add(lowerPedestal);

  const trayFaceGeo = makeRoundedBox(L.bodyW - 0.056 * S, L.trayH - 0.010 * S, 0.022 * S, 0.008 * S, 2, smooth);
  const trayHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const trayGaugeGeo = makeRoundedBox(0.014 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.5);

  for (let i = 0; i < L.lowerTrayCount; i++) {
    const ty = L.plinthTopY + 0.018 * S + (i + 0.5) * (L.trayH + L.trayGap);
    const face = makeMesh(`copier_tray_face_${i + 1}`, trayFaceGeo, matBody);
    face.position.set(0, ty, L.bodyD * 0.5 + 0.006 * S);
    const handle = makeMesh(`copier_tray_handle_${i + 1}`, trayHandleGeo, matTrim);
    handle.position.set(0, ty + L.trayH * 0.14, L.bodyD * 0.5 + 0.018 * S);
    const gauge = makeMesh(`copier_tray_gauge_${i + 1}`, trayGaugeGeo, matMetal);
    gauge.position.set(L.bodyW * 0.36, ty, L.bodyD * 0.5 + 0.015 * S);
    chassisGroup.add(face, handle, gauge);
  }
  trayFaceGeo.dispose();
  trayGaugeGeo.dispose();

  const topBayHousing = markNamedPart(makeMesh(
    'copier_top_tray_bay',
    makeRecessedPanel(L.bodyW, L.topBayH, L.bodyD, 0.036 * S, L.bodyD * 0.68, 0.012 * S, { upAxis: '+z' }),
    matBody
  ));
  topBayHousing.position.set(0, L.plinthTopY + L.lowerBlockH + L.topBayH * 0.5, 0);
  chassisGroup.add(topBayHousing);

  const topTrayCenterY = L.plinthTopY + L.lowerBlockH + L.topBayH * 0.5;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_paper_pivot', animGroup, [0, topTrayCenterY, L.bodyD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_paper_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxH = L.trayH - 0.018 * S;
  const drawerBox = markNamedPart(makeMesh(
    'copier_drawer_box',
    makeRecessedPanel(L.trayW, drawerBoxH, L.trayD, 0.016 * S, drawerBoxH * 0.78, 0.005 * S, { upAxis: '+y' }),
    matTrim
  ));
  drawerBox.position.set(0, -0.002 * S, -L.trayD * 0.5 - 0.008 * S);

  const drawerPaper = makeMesh(
    'copier_drawer_paper_stack',
    makeRoundedBox(L.trayW - 0.056 * S, drawerBoxH * 0.52, L.trayD - 0.068 * S, 0.004 * S, 1, 2.6),
    matPaper
  );
  drawerPaper.position.set(0, -0.006 * S, -L.trayD * 0.5 - 0.008 * S);

  const drawerFront = markNamedPart(makeMesh(
    'copier_drawer_front',
    makeRoundedBox(L.bodyW - 0.052 * S, L.trayH - 0.008 * S, 0.024 * S, 0.008 * S, 2, smooth),
    matBody
  ));
  drawerFront.position.set(0, 0, 0.008 * S);

  const drawerHandle = makeMesh('copier_drawer_handle', trayHandleGeo, matMetal);
  drawerHandle.position.set(0, L.trayH * 0.14, 0.020 * S);
  drawerOff.add(drawerBox, drawerPaper, drawerFront, drawerHandle);
  trayHandleGeo.dispose();

  const bayBaseY = L.plinthTopY + L.pedestalH;
  const rearEngineWall = markNamedPart(makeMesh(
    'copier_rear_engine_column',
    makeRoundedBox(L.bodyW, L.bayH + 0.016 * S, L.bodyD * 0.34, 0.016 * S, 2, smooth),
    matBody
  ));
  rearEngineWall.position.set(0, bayBaseY + L.bayH * 0.5, -L.bodyD * 0.33);

  const rightEngineCol = markNamedPart(makeMesh(
    'copier_right_engine_column',
    makeRoundedBox(L.bodyW * 0.28, L.bayH + 0.016 * S, L.bodyD * 0.68, 0.016 * S, 2, smooth),
    matBody
  ));
  rightEngineCol.position.set(-L.bodyW * 0.36, bayBaseY + L.bayH * 0.5, L.bodyD * 0.16);

  const leftEnginePillar = makeMesh(
    'copier_left_engine_pillar',
    makeRoundedBox(0.068 * S, L.bayH + 0.016 * S, L.bodyD * 0.26, 0.012 * S, 2, smooth),
    matTrim
  );
  leftEnginePillar.position.set(L.bodyW * 0.5 - 0.034 * S, bayBaseY + L.bayH * 0.5, -L.bodyD * 0.06);

  const outputFloor = makeMesh(
    'copier_output_tray_floor',
    makeRoundedBox(L.bodyW * 0.68, 0.018 * S, L.bodyD * 0.56, 0.006 * S, 1, 2.5),
    matTrim
  );
  outputFloor.position.set(L.bodyW * 0.13, bayBaseY + 0.022 * S, L.bodyD * 0.15);
  outputFloor.rotation.x = 0.07;

  const outputPaperStack = makeMesh(
    'copier_output_paper_stack',
    makeRoundedBox(0.28 * S, 0.014 * S, 0.21 * S, 0.003 * S, 1, 2.6),
    matPaper
  );
  outputPaperStack.position.set(L.bodyW * 0.12, bayBaseY + 0.039 * S, L.bodyD * 0.16);
  outputPaperStack.rotation.set(0.07, 0.04, 0);

  const outputSlotLip = makeMesh(
    'copier_output_slot_lip',
    makeRoundedBox(0.034 * S, 0.056 * S, L.bodyD * 0.44, 0.008 * S, 1, 2.5),
    matTrim
  );
  outputSlotLip.position.set(-L.bodyW * 0.21, bayBaseY + 0.068 * S, L.bodyD * 0.14);

  const statusLedBar = markNamedPart(makeMesh(
    'copier_status_led_bar',
    makeRoundedBox(0.11 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5),
    matLed,
    false
  ));
  statusLedBar.position.set(-L.bodyW * 0.36, bayBaseY + L.bayH * 0.76, L.bodyD * 0.5 + 0.004 * S);
  chassisGroup.add(rearEngineWall, rightEngineCol, leftEnginePillar, outputFloor, outputPaperStack, outputSlotLip, statusLedBar);

  mountSurfaceDecal('copier_front_badge', rightEngineCol, matBadgeDecal, [0.14 * S, 0.034 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: chassisGroup
  });

  const bypassTray = makeMesh(
    'copier_bypass_tray',
    makeRoundedBox(0.026 * S, 0.19 * S, 0.34 * S, 0.008 * S, 2, smooth),
    matBody
  );
  bypassTray.position.set(-L.bodyW * 0.5 - 0.055 * S, bayBaseY + 0.02 * S, 0.02 * S);
  bypassTray.rotation.z = -0.58;
  const bypassRail = makeMesh(
    'copier_bypass_guide_rail',
    makeRoundedBox(0.016 * S, 0.024 * S, 0.24 * S, 0.004 * S, 1, 2.5),
    matMetal
  );
  bypassRail.position.set(-L.bodyW * 0.5 - 0.088 * S, bayBaseY + 0.075 * S, 0.02 * S);
  chassisGroup.add(bypassTray, bypassRail);

  const scannerDeck = markNamedPart(makeMesh(
    'copier_scanner_deck',
    makeRecessedPanel(L.bodyW + 0.018 * S, L.scannerH, L.bodyD + 0.014 * S, 0.048 * S, L.scannerH * 0.52, 0.012 * S, { upAxis: '+y' }),
    matBody
  ));
  scannerDeck.position.set(0, L.scannerY + L.scannerH * 0.5, 0);

  const scannerBar = makeMesh(
    'copier_scanner_light_bar',
    makeRoundedBox(0.028 * S, 0.016 * S, L.bodyD - 0.12 * S, 0.005 * S, 1, 2.5),
    matLed,
    false
  );
  scannerBar.position.set(-0.08 * S, L.scannerY + L.scannerH * 0.62, 0);

  const platenGlass = markNamedPart(makeMesh(
    'copier_platen_glass',
    makeRoundedBox(L.bodyW - 0.088 * S, 0.008 * S, L.bodyD - 0.092 * S, 0.002 * S, 1, 2.5),
    matGlass,
    false
  ));
  platenGlass.position.set(0, L.scannerY + L.scannerH - 0.010 * S, 0);

  const rulerStrip = makeMesh(
    'copier_platen_ruler',
    makeRoundedBox(L.bodyW - 0.072 * S, 0.004 * S, 0.018 * S, 0.001 * S, 1, 2.5),
    matMetal
  );
  rulerStrip.position.set(0, L.scannerY + L.scannerH - 0.002 * S, -L.bodyD * 0.5 + 0.032 * S);
  chassisGroup.add(scannerDeck, scannerBar, platenGlass, rulerStrip);

  const panelGroup = makeGroup('copier_control_panel_group');
  panelGroup.position.set(-L.bodyW * 0.24, L.scannerY + L.scannerH * 0.58, L.bodyD * 0.5 + 0.056 * S);
  panelGroup.rotation.x = -0.88;
  chassisGroup.add(panelGroup);

  makeStrutBetween(
    'copier_panel_neck',
    [-L.bodyW * 0.24, L.scannerY + L.scannerH * 0.45, L.bodyD * 0.5 - 0.01 * S],
    [-L.bodyW * 0.24, L.scannerY + L.scannerH * 0.54, L.bodyD * 0.5 + 0.052 * S],
    0.022 * S,
    matTrim,
    { parent: chassisGroup, embed: 0.012 * S }
  );

  const panelBody = markNamedPart(makeMesh(
    'copier_control_panel',
    makeRoundedBox(0.32 * S, 0.145 * S, 0.032 * S, 0.010 * S, 2, smooth),
    matTrim
  ));
  const screenBezel = makeMesh(
    'copier_screen_bezel',
    makeRoundedBox(0.185 * S, 0.115 * S, 0.010 * S, 0.004 * S, 1, 2.5),
    matRubber
  );
  screenBezel.position.set(-0.048 * S, 0, 0.014 * S);
  panelGroup.add(panelBody, screenBezel);

  mountSurfaceDecal('copier_touchscreen', screenBezel, matScreenDecal, [0.172 * S, 0.104 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: panelGroup
  });

  const startBtn = makeMesh('copier_btn_start', makeRoundedBox(0.036 * S, 0.036 * S, 0.012 * S, 0.006 * S, 1, 2.4), matLed, false);
  startBtn.position.set(0.112 * S, -0.024 * S, 0.016 * S);
  const stopBtn = makeMesh('copier_btn_stop', makeRoundedBox(0.028 * S, 0.020 * S, 0.010 * S, 0.004 * S, 1, 2.4), matStopBtn);
  stopBtn.position.set(0.112 * S, 0.026 * S, 0.016 * S);
  const keypadBlock = makeMesh('copier_keypad_cluster', makeRoundedBox(0.044 * S, 0.088 * S, 0.009 * S, 0.004 * S, 1, 2.5), matMetal);
  keypadBlock.position.set(0.068 * S, 0, 0.015 * S);
  panelGroup.add(startBtn, stopBtn, keypadBlock);

  const rearPanel = markNamedPart(makeMesh(
    'copier_rear_service_panel',
    makeRecessedPanel(L.bodyW * 0.74, L.pedestalH * 0.62, 0.024 * S, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
    matBody
  ));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.plinthTopY + L.pedestalH * 0.48, -L.bodyD * 0.5 - 0.004 * S);
  chassisGroup.add(rearPanel);

  mountSurfaceDecal('copier_rear_rating_plate', rearPanel, matRearSpecDecal, [0.18 * S, 0.09 * S], {
    face: '+z',
    offsetUV: [0.09 * S, 0.03 * S],
    surfaceOffset: 0.0045 * S,
    parent: rearPanel
  });

  const louverGeo = makeRoundedBox(0.18 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  for (let vi = 0; vi < 5; vi++) {
    const slat = makeMesh(`copier_rear_louver_${vi + 1}`, louverGeo, matTrim);
    slat.position.set(-L.bodyW * 0.24, bayBaseY + 0.045 * S + vi * 0.026 * S, -L.bodyD * 0.5 - 0.005 * S);
    slat.rotation.x = 0.28;
    chassisGroup.add(slat);
  }
  louverGeo.dispose();

  const portBox = makeMesh('copier_rear_port_bay', makeRoundedBox(0.12 * S, 0.065 * S, 0.022 * S, 0.005 * S, 1, 2.5), matTrim);
  portBox.position.set(L.bodyW * 0.24, bayBaseY + 0.08 * S, -L.bodyD * 0.5 - 0.006 * S);
  const cordGeo = makeTaperedTube([
    [L.bodyW * 0.24, bayBaseY + 0.06 * S, -L.bodyD * 0.5 - 0.010 * S],
    [L.bodyW * 0.28, bayBaseY - 0.06 * S, -L.bodyD * 0.5 - 0.045 * S],
    [L.bodyW * 0.20, L.plinthTopY + 0.14 * S, -L.bodyD * 0.5 - 0.038 * S],
    [L.bodyW * 0.25, L.plinthY + 0.02 * S, -L.bodyD * 0.5 - 0.020 * S]
  ], 0.010 * S, 14, 6);
  const powerCord = makeMesh('copier_power_cord', cordGeo, matRubber);
  chassisGroup.add(portBox, powerCord);
  cordGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.046 * S, 0.008 * S, 1, 2.5));
  for (const [hi, hx] of [[1, -L.bodyW * 0.30], [2, L.bodyW * 0.30]]) {
    const knuckle = makeMesh(`copier_lid_hinge_${hi}`, hingeGeo, matMetal);
    knuckle.position.set(hx, 0.008 * S, 0.004 * S);
    lidOff.add(knuckle);
  }
  hingeGeo.dispose();

  const lidCenterZ = L.bodyD * 0.5 - 0.018 * S;
  const lidSlab = markNamedPart(makeMesh(
    'copier_scanner_lid',
    makeRoundedBox(L.bodyW + 0.010 * S, L.lidThick, L.bodyD + 0.006 * S, 0.012 * S, 2, smooth),
    matBody
  ));
  lidSlab.position.set(0, L.lidThick * 0.5, lidCenterZ);

  const platenPad = makeMesh(
    'copier_lid_foam_pad',
    makeRoundedBox(L.bodyW - 0.11 * S, 0.008 * S, L.bodyD - 0.11 * S, 0.003 * S, 1, 2.5),
    matPaper
  );
  platenPad.position.set(0, -0.002 * S, lidCenterZ);

  const lidGrip = makeMesh(
    'copier_lid_front_grip',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
    matMetal
  );
  lidGrip.position.set(0.08 * S, L.lidThick * 0.5, L.bodyD - 0.006 * S);

  const adfHousing = markNamedPart(makeMesh(
    'copier_adf_feeder_housing',
    makeRoundedBox(L.bodyW * 0.42, L.adfH, L.bodyD * 0.76, 0.020 * S, 2, smooth),
    matBody
  ));
  adfHousing.position.set(-L.bodyW * 0.24, L.lidThick + L.adfH * 0.45, lidCenterZ - 0.02 * S);

  const adfInputTray = makeMesh(
    'copier_adf_input_tray',
    makeRoundedBox(L.bodyW * 0.56, 0.016 * S, L.bodyD * 0.56, 0.006 * S, 2, smooth),
    matTrim
  );
  adfInputTray.position.set(L.bodyW * 0.16, L.lidThick + L.adfH * 0.58, lidCenterZ - 0.02 * S);
  adfInputTray.rotation.z = 0.14;

  const adfPaper = makeMesh(
    'copier_adf_paper_sheet',
    makeRoundedBox(L.bodyW * 0.36, 0.008 * S, L.bodyD * 0.40, 0.002 * S, 1, 2.5),
    matPaper
  );
  adfPaper.position.set(L.bodyW * 0.14, L.lidThick + L.adfH * 0.68, lidCenterZ - 0.02 * S);
  adfPaper.rotation.z = 0.14;

  const guideGeo = makeRoundedBox(0.14 * S, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (const [gi, gz] of [[1, -0.115 * S], [2, 0.115 * S]]) {
    const guide = makeMesh(`copier_adf_guide_${gi}`, guideGeo, matMetal);
    guide.position.set(L.bodyW * 0.18, L.lidThick + L.adfH * 0.72, lidCenterZ - 0.02 * S + gz);
    guide.rotation.z = 0.14;
    lidOff.add(guide);
  }
  guideGeo.dispose();

  const adfOutputLip = makeMesh(
    'copier_adf_output_lip',
    makeRoundedBox(L.bodyW * 0.48, 0.014 * S, L.bodyD * 0.58, 0.005 * S, 1, 2.5),
    matTrim
  );
  adfOutputLip.position.set(L.bodyW * 0.18, L.lidThick + 0.012 * S, lidCenterZ - 0.02 * S);
  lidOff.add(lidSlab, platenPad, lidGrip, adfHousing, adfInputTray, adfPaper, adfOutputLip);

  let finisherGroup = null;
  if (hasSideFinisher) {
    finisherGroup = makeGroup('copier_finisher_group');
    animGroup.add(finisherGroup);

    const fx = L.bodyW * 0.5 + L.finisherW * 0.5 - 0.010 * S;
    for (const sz of [-1, 1]) {
      const fz = sz * (L.bodyD * 0.34);
      const fWheel = makeMesh(`finisher_caster_${sz > 0 ? 'f' : 'b'}`, casterWheelGeo, matRubber);
      fWheel.rotation.z = Math.PI / 2;
      fWheel.position.set(fx, L.rWheel, fz);
      const fFork = makeMesh(`finisher_fork_${sz > 0 ? 'f' : 'b'}`, casterForkGeo, matMetal);
      fFork.position.set(fx, L.rWheel * 1.45, fz);
      finisherGroup.add(fWheel, fFork);
    }

    const finBody = markNamedPart(makeMesh(
      'copier_finisher_tower',
      makeRoundedBox(L.finisherW, L.finisherH, L.bodyD * 0.88, 0.018 * S, 2, smooth),
      matBody
    ));
    finBody.position.set(fx, L.plinthY + L.finisherH * 0.5, -0.01 * S);

    const finBridge = makeMesh(
      'copier_finisher_bridge',
      makeRoundedBox(0.08 * S, 0.068 * S, L.bodyD * 0.56, 0.010 * S, 1, 2.5),
      matTrim
    );
    finBridge.position.set(L.bodyW * 0.5, bayBaseY + 0.075 * S, 0.02 * S);

    const finTray = markNamedPart(makeMesh(
      'copier_finisher_exit_tray',
      makeRoundedBox(0.22 * S, 0.018 * S, L.bodyD * 0.62, 0.006 * S, 2, smooth),
      matTrim
    ));
    finTray.position.set(fx + L.finisherW * 0.5 + 0.085 * S, bayBaseY + 0.04 * S, 0.01 * S);
    finTray.rotation.z = 0.24;

    const finPaper = makeMesh(
      'copier_finisher_paper_stack',
      makeRoundedBox(0.18 * S, 0.014 * S, 0.24 * S, 0.003 * S, 1, 2.6),
      matPaper
    );
    finPaper.position.set(fx + L.finisherW * 0.5 + 0.085 * S, bayBaseY + 0.058 * S, 0.01 * S);
    finPaper.rotation.z = 0.24;

    const finAccentTrim = makeMesh(
      'copier_finisher_front_trim',
      makeRoundedBox(L.finisherW - 0.04 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.5),
      matMetal
    );
    finAccentTrim.position.set(fx, bayBaseY + 0.06 * S, L.bodyD * 0.44 + 0.004 * S);
    finisherGroup.add(finBody, finBridge, finTray, finPaper, finAccentTrim);
  }

  casterWheelGeo.dispose();
  casterForkGeo.dispose();

  addSocket('top_stack', lidOff, [0, L.lidThick + L.adfH, lidCenterZ - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0.012 * S, -L.trayD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.12, bayBaseY + 0.055 * S, L.bodyD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(chassisGroup, {
    name: 'col_copier_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (finisherGroup) {
    addAutoCollider(finisherGroup, {
      name: 'col_copier_finisher',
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