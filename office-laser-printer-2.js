// Asset: office_laser_printer | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Multifunction office laser printer with hinged flatbed scanner/ADF lid and sliding paper cassette.
// Supports floor-standing rolling pedestal or compact desktop configuration with backlit LCD telemetry.

export const meta = {
  id: 'office_laser_printer',
  name: 'Office Laser Printer',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_equipment', 'openable_scanner_lid', 'sliding_paper_tray', 'customizable_colorway'],
  sceneTags: ['office', 'printer', 'laser_printer', 'workstation', 'tech', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the scanner lid for placing paper reams, folders, or small office supplies',
    interior_socket: 'Inside the slide-out lower paper cassette tray for paper stacks or small pickups',
    slot_1: 'Center output catch bay for freshly printed documents or small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_white',
      options: ['arctic_white', 'executive_graphite', 'retro_putty']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.68,
      step: 0.02
    },
    hasFloorStand: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Enterprise Floor MFP',
      values: { colorway: 'arctic_white', accentColor: '', bodyWidth: 0.56, hasFloorStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Desktop Laser Printer',
      values: { colorway: 'arctic_white', accentColor: '', bodyWidth: 0.46, hasFloorStand: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide-Format Workhorse',
      values: { colorway: 'executive_graphite', accentColor: '', bodyWidth: 0.68, hasFloorStand: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Overtime Print Run',
      values: { colorway: 'executive_graphite', accentColor: '#00E5FF', bodyWidth: 0.58, hasFloorStand: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Studio Tabletop',
      values: { colorway: 'retro_putty', accentColor: '#FF9E2C', bodyWidth: 0.60, hasFloorStand: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ergonomic_office_chair',
    'standing_workstation_desk',
    'rolling_file_cabinet',
    'dual_monitor_setup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_white', 'executive_graphite', 'retro_putty'], 'arctic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.46, 0.68, 0.56);
  const hasFloorStand = options.hasFloorStand !== undefined ? Boolean(options.hasFloorStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasFloorStand, openAmount, nightMode, scale: scaleVal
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
    arctic_white:       { body: '#E9EEF3', trim: '#3B424D', stand: '#D4DCE4', metal: '#BAC5D1', rubber: '#262A31', accent: '#2F6FD6', glow: '#00E5FF', screenBg: '#0E1C2F' },
    executive_graphite: { body: '#3C434E', trim: '#22272F', stand: '#2D333C', metal: '#A8B5C4', rubber: '#1B1E24', accent: '#3B8C5A', glow: '#00E5FF', screenBg: '#0B1926' },
    retro_putty:        { body: '#DCD5C5', trim: '#5B564D', stand: '#C8C0AE', metal: '#B8B0A0', rubber: '#33302B', accent: '#C95B2B', glow: '#FF9E2C', screenBg: '#1C2418' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.5;
  const bodyW = bodyWidth * S;
  const bodyD = 0.52 * S;
  const footH = (hasFloorStand ? 0.056 : 0.020) * S;
  const standH = (hasFloorStand ? 0.34 : 0.0) * S;
  const baseY = footH + standH;
  const lowerH = 0.20 * S;
  const bayH = 0.105 * S;
  const scannerH = 0.062 * S;
  const lidH = 0.036 * S;
  const adfH = 0.038 * S;
  const trayW = bodyW - 0.10 * S;
  const trayH = lowerH * 0.62;
  const trayD = bodyD * 0.70;
  const trayStroke = 0.24 * S;
  const scannerTopY = baseY + lowerH + bayH + scannerH;
  const lidHingeY = scannerTopY;
  const lidHingeZ = -bodyD * 0.5 + 0.024 * S;
  const rCaster = 0.021 * S;
  const rFoot = 0.028 * S;
  const rRoller = 0.011 * S;

  const L = strictLayout({
    S, smooth, bodyW, bodyD, footH, standH, baseY,
    lowerH, bayH, scannerH, lidH, adfH,
    trayW, trayH, trayD, trayStroke,
    scannerTopY, lidHingeY, lidHingeZ,
    rCaster, rFoot, rRoller, hasFloorStand
  });

  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.03, microKind: 'panel_lines'
  });
  const matStand = makeMat('mat_printer_stand', 'primary_surface', {
    color: pal.stand, roughness: 0.48, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.06
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matMetal = makeMat('mat_printer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_printer_paper', 'cloth_accent', {
    color: '#F7F8FA', roughness: 0.88, metalness: 0.01
  });
  const matAccent = makeMat('mat_printer_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.36, metalness: 0.06
  });
  const matStop = makeMat('mat_printer_stop', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.38, metalness: 0.04
  });
  const matGlass = makeMat('mat_printer_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_printer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_printer_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(24, 24, w - 48, 36);
    ctx2d.fillStyle = '#0B131E';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('LASER MFP • READY', 36, 50, w - 72);
    ctx2d.fillStyle = '#E8F2FC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TRAY 1: A4  85%', 32, 98, w - 64);
    const bars = [['C', '#00C8FF', 0.84], ['M', '#FF3B7F', 0.72], ['Y', '#FFD028', 0.91], ['K', '#9AA6B8', 0.65]];
    bars.forEach(([lbl, col, pct], i) => {
      const bx = 32 + i * 112;
      ctx2d.fillStyle = '#243448';
      ctx2d.fillRect(bx, 122, 92, 24);
      ctx2d.fillStyle = col;
      ctx2d.fillRect(bx, 122, Math.round(92 * pct), 24);
      ctx2d.fillStyle = '#D6E4F0';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(`${lbl} ${Math.round(pct * 100)}%`, bx, 174, 92);
    });
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(32, 198, 160, 32);
    ctx2d.fillStyle = '#08120B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('COPY / PRINT', 48, 220, 130);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matSheetDecal = makeCanvasDecal('mat_printer_sheet', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F8FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(24, 24, w - 48, 18);
    ctx2d.fillStyle = '#4A5568';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(24, 58 + i * 20, w - 48 - (i % 2) * 42, 8);
    }
    const cols = ['#2F6FD6', '#3FB950', '#FF9E2C', '#C93B4B'];
    cols.forEach((c, idx) => {
      const bh = 42 + idx * 14;
      ctx2d.fillStyle = c;
      ctx2d.fillRect(34 + idx * 46, h - 26 - bh, 30, bh);
    });
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.01, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_stand) matByName.mat_printer_stand.color.set(p.stand);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_metal) matByName.mat_printer_metal.color.set(p.metal);
    if (matByName.mat_printer_rubber) matByName.mat_printer_rubber.color.set(p.rubber);
    if (matByName.mat_printer_accent) matByName.mat_printer_accent.color.set(p.accent);
    if (matByName.mat_printer_glow) {
      matByName.mat_printer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_printer_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_printer_glow, gHex, 1.45);
    }
    if (matByName.mat_printer_screen) {
      setDayEmissive(matByName.mat_printer_screen, gHex, 0.30);
      setNightEmissive(matByName.mat_printer_screen, gHex, 0.95);
    }
  });

  // 1. Base Foundation: Rolling Pedestal Stand or Desktop Rubber Feet
  if (L.hasFloorStand) {
    const standW = L.bodyW * 0.96;
    const standD = L.bodyD * 0.94;
    const standBody = markNamedPart(makeMesh(
      'printer_stand_body',
      makeRoundedBox(standW, L.standH, standD, 0.016 * S, 2, L.smooth),
      matStand
    ));
    standBody.position.set(0, L.footH + L.standH * 0.5, 0);
    animGroup.add(standBody);

    const standDoor = markNamedPart(makeMesh(
      'printer_stand_front_door',
      makeRecessedPanel(standW - 0.056 * S, L.standH - 0.056 * S, 0.024 * S, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
      matBody
    ));
    standDoor.position.set(0, L.footH + L.standH * 0.5, standD * 0.5 + 0.004 * S);
    const standHandle = makeMesh(
      'printer_stand_handle',
      bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.11 * S, 0.022 * S, 0.005 * S, 1, 2.6)),
      matMetal
    );
    standHandle.position.set(standW * 0.36, L.footH + L.standH * 0.56, standD * 0.5 + 0.022 * S);
    const standBackPanel = makeMesh(
      'printer_stand_rear_panel',
      makeRecessedPanel(standW - 0.07 * S, L.standH - 0.07 * S, 0.020 * S, 0.022 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
      matTrim
    );
    standBackPanel.position.set(0, L.footH + L.standH * 0.5, -standD * 0.5 - 0.003 * S);
    animGroup.add(standDoor, standHandle, standBackPanel);

    const wheelGeo = makeLatheProfile([
      [0, -0.013 * S], [L.rCaster * 0.85, -0.013 * S], [L.rCaster, -0.008 * S],
      [L.rCaster, 0.008 * S], [L.rCaster * 0.85, 0.013 * S], [0, 0.013 * S]
    ], 12);
    const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.footH - L.rCaster + 0.012 * S, 0.036 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * (standW * 0.5 - 0.055 * S);
        const cz = sz * (standD * 0.5 - 0.055 * S);
        const casterWheel = makeMesh(`printer_caster_wheel_${tag}`, wheelGeo, matRubber);
        casterWheel.rotation.z = Math.PI * 0.5;
        casterWheel.position.set(cx, L.rCaster, cz);
        const casterFork = makeMesh(`printer_caster_fork_${tag}`, forkGeo, matMetal);
        casterFork.position.set(cx, L.rCaster + (L.footH - L.rCaster) * 0.5 + 0.004 * S, cz);
        animGroup.add(casterWheel, casterFork);
      }
    }
    wheelGeo.dispose();
    forkGeo.dispose();
  } else {
    const footGeo = makeLatheProfile([
      [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45],
      [L.rFoot * 0.88, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`printer_foot_${tag}`, footGeo, matRubber);
        foot.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), 0, sz * (L.bodyD * 0.5 - 0.055 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  // 2. Lower Main Print Engine Chassis (Hollow Front Cavity for Paper Cassette)
  const lowerBody = markNamedPart(makeMesh(
    'printer_lower_body',
    makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, 0.036 * S, L.bodyD * 0.72, 0.014 * S, { upAxis: '+z' }),
    matBody
  ));
  lowerBody.position.set(0, L.baseY + L.lowerH * 0.5, 0);
  animGroup.add(lowerBody);

  const trimBand = makeMesh(
    'printer_base_trim_band',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.008 * S, 0.020 * S, L.bodyD + 0.008 * S, 0.006 * S, 1, 2.5)),
    matTrim
  );
  trimBand.position.set(0, L.baseY + 0.012 * S, 0);
  animGroup.add(trimBand);

  const ventGeo = makeRoundedBox(0.012 * S, 0.010 * S, L.bodyD * 0.44, 0.003 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (let vi = 0; vi < 4; vi++) {
      const vent = makeMesh(`printer_vent_${sideTag}_${vi + 1}`, ventGeo, matTrim);
      vent.position.set(
        sx * (L.bodyW * 0.5 + 0.002 * S),
        L.baseY + L.lowerH * 0.30 + vi * 0.026 * S,
        -0.02 * S
      );
      animGroup.add(vent);
    }
  }
  ventGeo.dispose();

  // Rear Service Duplexer Module & Cable Port Block (-Z Back View Detail)
  const rearDuplex = markNamedPart(makeMesh(
    'printer_rear_duplexer',
    makeRecessedPanel(L.bodyW * 0.72, L.lowerH * 0.76, 0.032 * S, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
    matTrim
  ));
  rearDuplex.position.set(0, L.baseY + L.lowerH * 0.52, -L.bodyD * 0.5 - 0.012 * S);
  const rearPortBox = makeMesh(
    'printer_rear_io_ports',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
    matMetal
  );
  rearPortBox.position.set(-L.bodyW * 0.24, L.baseY + 0.048 * S, -L.bodyD * 0.5 - 0.014 * S);
  const rearPowerSocket = makeMesh(
    'printer_rear_power_socket',
    makeRoundedBox(0.038 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.5),
    matRubber
  );
  rearPowerSocket.position.set(L.bodyW * 0.26, L.baseY + 0.048 * S, -L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(rearDuplex, rearPortBox, rearPowerSocket);

  // 3. Sliding Paper Cassette Drawer (Prismatic Slide Joint)
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_paper_pivot',
    animGroup,
    [0, L.baseY + L.lowerH * 0.44, L.bodyD * 0.5 - 0.020 * S],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.trayStroke] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_paper_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayBox = markNamedPart(makeMesh(
    'printer_tray_box',
    makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.78, 0.005 * S, { upAxis: '+y' }),
    matTrim
  ));
  trayBox.position.set(0, 0, -L.trayD * 0.5);

  const trayFront = markNamedPart(makeMesh(
    'printer_tray_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.022 * S, L.trayH + 0.016 * S, 0.024 * S, 0.008 * S, 2, L.smooth)),
    matBody
  ));
  trayFront.position.set(0, 0, 0.010 * S);

  const trayHandle = makeMesh(
    'printer_tray_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.34, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.6)),
    matTrim
  );
  trayHandle.position.set(0, 0.016 * S, 0.024 * S);

  const trayGauge = makeMesh(
    'printer_tray_level_gauge',
    makeRoundedBox(0.014 * S, L.trayH * 0.48, 0.008 * S, 0.003 * S, 1, 2.5),
    matAccent
  );
  trayGauge.position.set(-L.trayW * 0.38, 0, 0.023 * S);

  const paperStack = markNamedPart(makeMesh(
    'printer_paper_stack',
    makeRoundedBox(L.trayW - 0.056 * S, L.trayH * 0.48, L.trayD - 0.056 * S, 0.003 * S, 1, 2.8),
    matPaper
  ));
  paperStack.position.set(0, -L.trayH * 0.08, -L.trayD * 0.5);

  const guideGeo = makeRoundedBox(0.012 * S, L.trayH * 0.55, 0.065 * S, 0.003 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const guide = makeMesh(`printer_paper_guide_${sx > 0 ? 'l' : 'r'}`, guideGeo, matAccent);
    guide.position.set(sx * (L.trayW * 0.5 - 0.024 * S), -L.trayH * 0.04, -L.trayD * 0.46);
    drawerOff.add(guide);
  }
  guideGeo.dispose();
  drawerOff.add(trayBox, trayFront, trayHandle, trayGauge, paperStack);

  // 4. Center Output Catch Bay (Recessed Open Bay + Printed Document + Rollers)
  const bayBotY = L.baseY + L.lowerH;
  const bayCenterY = bayBotY + L.bayH * 0.5;
  const pillarW = 0.068 * S;
  const pillarGeo = makeRoundedBox(pillarW, L.bayH + 0.014 * S, L.bodyD * 0.94, 0.010 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    const pillar = markNamedPart(makeMesh(`printer_bay_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matBody));
    pillar.position.set(sx * (L.bodyW * 0.5 - pillarW * 0.5), bayCenterY, -0.010 * S);
    animGroup.add(pillar);
  }
  pillarGeo.dispose();

  const bayBack = makeMesh(
    'printer_bay_back_wall',
    makeRoundedBox(L.bodyW - pillarW * 1.6, L.bayH + 0.014 * S, 0.14 * S, 0.008 * S, 1, 2.5),
    matTrim
  );
  bayBack.position.set(0, bayCenterY, -L.bodyD * 0.5 + 0.08 * S);

  const outputRamp = markNamedPart(makeMesh(
    'printer_output_ramp',
    makeRoundedBox(L.bodyW - pillarW * 2.15, 0.016 * S, L.bodyD * 0.58, 0.005 * S, 1, 2.6),
    matTrim
  ));
  outputRamp.position.set(0, bayBotY + 0.020 * S, 0.055 * S);
  outputRamp.rotation.x = -0.10;

  const outputStopper = makeMesh(
    'printer_output_stopper',
    bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
    matMetal
  );
  outputStopper.position.set(0, bayBotY + 0.044 * S, L.bodyD * 0.36);
  outputStopper.rotation.x = 0.25;

  const rollerShaft = makeMesh(
    'printer_output_roller_shaft',
    new THREE.CylinderGeometry(L.rRoller * 0.55, L.rRoller * 0.55, L.bodyW - pillarW * 2.1, 8),
    matMetal
  );
  rollerShaft.rotation.z = Math.PI * 0.5;
  rollerShaft.position.set(0, bayBotY + L.bayH * 0.56, -L.bodyD * 0.5 + 0.16 * S);

  const rollerTireGeo = new THREE.CylinderGeometry(L.rRoller, L.rRoller, 0.030 * S, 8);
  for (const [ri, rx] of [[1, -0.11 * S], [2, 0], [3, 0.11 * S]]) {
    const rTire = makeMesh(`printer_output_roller_${ri}`, rollerTireGeo, matRubber);
    rTire.rotation.z = Math.PI * 0.5;
    rTire.position.set(rx, bayBotY + L.bayH * 0.56, -L.bodyD * 0.5 + 0.16 * S);
    animGroup.add(rTire);
  }
  rollerTireGeo.dispose();

  const printedSheet = markNamedPart(makeMesh(
    'printer_printed_sheet',
    makeRoundedBox(0.21 * S, 0.004 * S, 0.26 * S, 0.001 * S, 1, 2.6),
    matPaper,
    false
  ));
  printedSheet.position.set(-0.015 * S, bayBotY + 0.032 * S, 0.065 * S);
  printedSheet.rotation.set(-0.10, 0.05, 0);
  animGroup.add(bayBack, outputRamp, outputStopper, rollerShaft, printedSheet);

  mountSurfaceDecal('printer_sheet_graphic', printedSheet, matSheetDecal, [0.19 * S, 0.24 * S], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 5. Upper Flatbed Scanner Deck & Tilted Control Panel Pod
  const scannerDeck = markNamedPart(makeMesh(
    'printer_scanner_deck',
    makeRecessedPanel(L.bodyW, L.scannerH, L.bodyD, 0.038 * S, L.scannerH * 0.55, 0.012 * S, { upAxis: '+y' }),
    matBody
  ));
  scannerDeck.position.set(0, bayBotY + L.bayH + L.scannerH * 0.5, 0);

  const scannerBedDark = makeMesh(
    'printer_scanner_bed_interior',
    makeRoundedBox(L.bodyW - 0.085 * S, 0.010 * S, L.bodyD - 0.085 * S, 0.002 * S, 1, 2.5),
    matTrim,
    false
  );
  scannerBedDark.position.set(0, L.scannerTopY - 0.026 * S, 0);

  const scanBar = markNamedPart(makeMesh(
    'printer_scan_led_bar',
    makeRoundedBox(0.022 * S, 0.010 * S, L.bodyD - 0.11 * S, 0.004 * S, 1, 2.5),
    matGlow,
    false
  ));
  scanBar.position.set(-L.bodyW * 0.18, L.scannerTopY - 0.018 * S, 0);

  const scannerGlass = markNamedPart(makeMesh(
    'printer_scanner_glass',
    makeRoundedBox(L.bodyW - 0.082 * S, 0.005 * S, L.bodyD - 0.082 * S, 0.001 * S, 1, 2.8),
    matGlass,
    false
  ));
  scannerGlass.position.set(0, L.scannerTopY - 0.008 * S, 0);
  animGroup.add(scannerDeck, scannerBedDark, scanBar, scannerGlass);

  // Asymmetric Front-Right Tilted Control Panel Console
  const panelW = Math.min(0.28 * S, L.bodyW * 0.48);
  const panelH = 0.095 * S;
  const panelD = 0.036 * S;
  const panelX = L.bodyW * 0.5 - panelW * 0.5 - 0.022 * S;
  const panelY = bayBotY + L.bayH + L.scannerH * 0.42;
  const panelZ = L.bodyD * 0.5 + 0.026 * S;

  const panelGroup = makeOffsetGroup(animGroup, 'printer_control_pod', {
    rot: [-0.46, 0, 0],
    pos: [panelX, panelY, panelZ]
  });
  const panelHousing = markNamedPart(makeMesh(
    'printer_control_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(panelW, panelH, panelD, 0.010 * S, 2, L.smooth)),
    matTrim
  ));
  panelGroup.add(panelHousing);

  const screenBezel = makeMesh(
    'printer_screen_bezel',
    makeRoundedBox(panelW * 0.54, panelH * 0.68, 0.008 * S, 0.003 * S, 1, 2.6),
    matRubber,
    false
  );
  screenBezel.position.set(-panelW * 0.17, 0.004 * S, panelD * 0.5 + 0.002 * S);
  panelGroup.add(screenBezel);

  mountSurfaceDecal('printer_lcd_display', screenBezel, matScreenDecal, [panelW * 0.49, panelH * 0.58], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: panelGroup
  });

  const startBtn = makeMesh(
    'printer_btn_start',
    bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.5)),
    matAccent
  );
  startBtn.position.set(panelW * 0.30, -0.016 * S, panelD * 0.5 + 0.005 * S);

  const stopBtn = makeMesh(
    'printer_btn_stop',
    bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
    matStop
  );
  stopBtn.position.set(panelW * 0.30, 0.018 * S, panelD * 0.5 + 0.004 * S);

  const keyGeo = makeRoundedBox(0.013 * S, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const key = makeMesh(`printer_keypad_${row}_${col}`, keyGeo, matMetal);
      key.position.set(
        panelW * 0.145 + col * 0.018 * S,
        -0.012 * S + row * 0.018 * S,
        panelD * 0.5 + 0.004 * S
      );
      panelGroup.add(key);
    }
  }
  keyGeo.dispose();

  const statusLed = markNamedPart(makeMesh(
    'printer_status_led',
    makeRoundedBox(0.036 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.5),
    matGlow,
    false
  ));
  statusLed.position.set(-panelW * 0.17, -panelH * 0.36, panelD * 0.5 + 0.004 * S);
  panelGroup.add(startBtn, stopBtn, statusLed);

  // 6. Hinged Top Scanner Lid & Asymmetric Automatic Document Feeder (ADF)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.036 * S, 0.038 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`printer_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * (L.bodyW * 0.32), L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const lidCenterZ = L.bodyD * 0.5 - 0.024 * S;
  const lidSlab = markNamedPart(makeMesh(
    'printer_scanner_lid',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lidH, L.bodyD, 0.012 * S, 2, L.smooth)),
    matBody
  ));
  lidSlab.position.set(0, L.lidH * 0.5 + 0.002 * S, lidCenterZ);

  const lidPad = makeMesh(
    'printer_lid_foam_pad',
    makeRoundedBox(L.bodyW - 0.10 * S, 0.008 * S, L.bodyD - 0.10 * S, 0.002 * S, 1, 2.6),
    matPaper,
    false
  );
  lidPad.position.set(0, 0.001 * S, lidCenterZ);

  const lidLip = makeMesh(
    'printer_lid_front_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.28, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6)),
    matMetal
  );
  lidLip.position.set(-L.bodyW * 0.20, L.lidH * 0.45, L.bodyD - 0.016 * S);

  // Asymmetric Automatic Document Feeder (ADF) Hood on Left Half of Lid
  const adfW = L.bodyW * 0.46;
  const adfProfile = [
    [-adfW * 0.5, 0], [adfW * 0.5, 0],
    [adfW * 0.44, L.adfH], [-adfW * 0.36, L.adfH]
  ];
  const adfHood = markNamedPart(makeMesh(
    'printer_adf_hood',
    bakeConvexEdgeHighlight(makeBeveledExtrude(adfProfile, L.bodyD * 0.72, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    })),
    matBody
  ));
  adfHood.position.set(L.bodyW * 0.22, L.lidH, lidCenterZ);

  const adfTray = makeMesh(
    'printer_adf_input_tray',
    makeRoundedBox(L.bodyW * 0.42, 0.010 * S, L.bodyD * 0.58, 0.004 * S, 1, 2.6),
    matTrim
  );
  adfTray.position.set(-L.bodyW * 0.18, L.lidH + 0.016 * S, lidCenterZ);
  adfTray.rotation.z = -0.08;

  const adfGuideGeo = makeRoundedBox(L.bodyW * 0.36, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const adfGuide = makeMesh(`printer_adf_guide_${sz > 0 ? 'f' : 'b'}`, adfGuideGeo, matAccent);
    adfGuide.position.set(-L.bodyW * 0.18, L.lidH + 0.025 * S, lidCenterZ + sz * L.bodyD * 0.21);
    adfGuide.rotation.z = -0.08;
    lidOff.add(adfGuide);
  }
  adfGuideGeo.dispose();

  lidOff.add(lidSlab, lidPad, lidLip, adfHood, adfTray);

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', lidOff, [0, L.lidH + L.adfH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0.012 * S, -L.trayD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, bayBotY + 0.042 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_printer_main',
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