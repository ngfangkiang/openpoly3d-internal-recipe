// Asset: medical_supply_trolley | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical crash & supply cart with recessed drawer bay, prismatic slide drawers, caster chassis, rear O2 tank, and optional IV pole + ECG monitor.
// Align: bottom-only | Rig: hinge_mechanism | Target: ergonomic_furniture (clinical_lab_pro)

export const meta = {
  id: 'medical_supply_trolley',
  name: 'Medical Supply Trolley',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_cart', 'openable_drawer', 'medical_supply', 'surface_placement'],
  sceneTags: ['hospital', 'clinic', 'medical', 'trolley', 'crash_cart', 'workstation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top recessed clinical work tray center for instruments, trays, or portable scanners',
    interior_socket: 'Inside top sliding supply drawer cavity for syringes, bandages, or medicine vials',
    iv_hook_slot: 'Upper IV pole hook anchor for hanging saline bags or infusion packs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emergency_red',
      options: ['emergency_red', 'clinical_teal', 'sterile_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.96,
      step: 0.04
    },
    drawerCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasIvPoleAndMonitor: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Emergency Crash Cart',
      values: { colorway: 'emergency_red', accentColor: '', cartWidth: 0.78, drawerCount: 4, hasIvPoleAndMonitor: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Ward Trolley',
      values: { colorway: 'sterile_white', accentColor: '', cartWidth: 0.64, drawerCount: 3, hasIvPoleAndMonitor: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'ICU Full-Load Cart',
      values: { colorway: 'emergency_red', accentColor: '', cartWidth: 0.96, drawerCount: 5, hasIvPoleAndMonitor: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Telemetry Cart',
      values: { colorway: 'clinical_teal', accentColor: '#00E5FF', cartWidth: 0.80, drawerCount: 4, hasIvPoleAndMonitor: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Surgical Supply Cart',
      values: { colorway: 'clinical_teal', accentColor: '#FF9E2C', cartWidth: 0.84, drawerCount: 5, hasIvPoleAndMonitor: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'hospital_patient_bed',
    'defibrillator_monitor_unit',
    'iv_drip_stand',
    'biohazard_sharps_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emergency_red', 'clinical_teal', 'sterile_white'], 'emergency_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.64, 0.96, 0.78);
  const drawerCount = clampInt(options.drawerCount, 3, 5, 4);
  const hasIvPoleAndMonitor = options.hasIvPoleAndMonitor !== undefined ? Boolean(options.hasIvPoleAndMonitor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cartWidth, drawerCount, hasIvPoleAndMonitor, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    emergency_red: { body: '#C93B4B', shell: '#F2F5F8', trim: '#DCE4EC', rubber: '#323842', steel: '#C2CDD8', bio: '#E8A825', accent: '#2F6FD6', glow: '#00E5FF', ecg: '#2BFF88' },
    clinical_teal: { body: '#2B8C8A', shell: '#F4F7F9', trim: '#D6E6E8', rubber: '#333B44', steel: '#BFCAD6', bio: '#E5A92A', accent: '#C93B4B', glow: '#00E5FF', ecg: '#00E5FF' },
    sterile_white: { body: '#DDE6EE', shell: '#F7FAFC', trim: '#C6D4E0', rubber: '#3A414A', steel: '#B8C4D0', bio: '#E5A92A', accent: '#2F6FD6', glow: '#3FB950', ecg: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.emergency_red;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ecgHex = resolveHex(accentColor, pal.ecg);

  const S = 1.0;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const rWheel = 0.050 * S;
  const bumperBotY = 0.112 * S;
  const bumperH = 0.048 * S;
  const cabinetBotY = bumperBotY + bumperH;
  const cabinetH = 0.620 * S;
  const cabinetTopY = cabinetBotY + cabinetH;
  const trayH = 0.044 * S;
  const trayTopY = cabinetTopY + trayH - 0.004 * S;
  const workSurfaceY = trayTopY - 0.020 * S;
  const cartW = cartWidth * S;
  const cartD = 0.520 * S;
  const bayMargin = 0.036 * S;
  const drawerStroke = 0.280 * S;
  const poleTopY = 1.480 * S;

  const L = strictLayout({
    S, smooth, rWheel, bumperBotY, bumperH, cabinetBotY, cabinetH, cabinetTopY,
    trayH, trayTopY, workSurfaceY, cartW, cartD, bayMargin, drawerStroke, poleTopY,
    drawerCount, hasIvPoleAndMonitor
  });

  const matBody = makeMat('mat_trolley_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.06, surfaceFinish: 'satin'
  });
  const matShell = makeMat('mat_trolley_shell', 'secondary_trim', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matTrim = makeMat('mat_trolley_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.06
  });
  const matSteel = makeMat('mat_trolley_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_trolley_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBio = makeMat('mat_trolley_bio', 'cloth_accent', {
    color: pal.bio, roughness: 0.44, metalness: 0.04
  });
  const matAccent = makeMat('mat_trolley_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.42, metalness: 0.05
  });
  const matGlass = makeMat('mat_trolley_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_trolley_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matEcgScreen = makeCanvasDecal('mat_trolley_ecg_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#18344A';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = ecgHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    const pts = [
      [20, 145], [85, 145], [105, 128], [122, 145], [148, 145],
      [162, 170], [182, 54], [202, 198], [220, 145], [255, 145],
      [280, 120], [308, 145], [375, 145], [392, 165], [412, 62],
      [430, 192], [448, 145], [492, 145]
    ];
    ctx2d.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx2d.lineTo(pts[i][0], pts[i][1]);
    ctx2d.stroke();
    ctx2d.fillStyle = ecgHex;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('HR 74', 24, 58, 180);
    ctx2d.fillStyle = '#58D6FF';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('SpO2 99%', 290, 56, 200);
    ctx2d.fillStyle = '#FFE066';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('BP 118/76  READY', 24, 286, 464);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.38,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.38,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matCrossDecal = makeCanvasDecal('mat_trolley_cross_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(36, 20, 24, 88);
    ctx2d.fillRect(14, 48, 68, 28);
    ctx2d.fillStyle = '#24303C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MED-04', 96, 58, 144);
    ctx2d.fillStyle = '#526273';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('EMERGENCY', 96, 94, 144);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emergency_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trolley_body) matByName.mat_trolley_body.color.set(p.body);
    if (matByName.mat_trolley_shell) matByName.mat_trolley_shell.color.set(p.shell);
    if (matByName.mat_trolley_trim) matByName.mat_trolley_trim.color.set(p.trim);
    if (matByName.mat_trolley_accent) matByName.mat_trolley_accent.color.set(p.accent);
    if (matByName.mat_trolley_glow) {
      matByName.mat_trolley_glow.color.set(gHex);
      setDayEmissive(matByName.mat_trolley_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_trolley_glow, gHex, 1.45);
    }
    if (matByName.mat_trolley_ecg_screen) {
      setDayEmissive(matByName.mat_trolley_ecg_screen, '#FFFFFF', 0.38);
      setNightEmissive(matByName.mat_trolley_ecg_screen, '#FFFFFF', 1.15);
    }
  });

  // 1. Caster Chassis & Protective Rubber Bumper Plinth
  const bumperMesh = markNamedPart(makeMesh(
    'trolley_bumper_base',
    makeRoundedBox(L.cartW + 0.056 * S, L.bumperH, L.cartD + 0.056 * S, 0.022 * S, 2, L.smooth),
    matRubber
  ));
  bumperMesh.position.set(0, L.bumperBotY + L.bumperH * 0.5, 0);
  animGroup.add(bumperMesh);

  const casterTireGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rWheel * 0.72, -0.016 * S], [L.rWheel, -0.012 * S],
    [L.rWheel, 0.012 * S], [L.rWheel * 0.72, 0.016 * S], [0, 0.016 * S]
  ], 14);
  casterTireGeo.rotateZ(Math.PI * 0.5);
  const casterHubGeo = makeLatheProfile([
    [0, -0.019 * S], [L.rWheel * 0.44, -0.019 * S], [L.rWheel * 0.44, 0.019 * S], [0, 0.019 * S]
  ], 10);
  casterHubGeo.rotateZ(Math.PI * 0.5);
  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.048 * S, 0.008 * S, 1, 2.6));

  const casterX = L.cartW * 0.5 - 0.068 * S;
  const casterZ = L.cartD * 0.5 - 0.068 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * casterX;
      const cz = sz * casterZ;
      const wheel = markNamedPart(makeMesh(`trolley_caster_wheel_${tag}`, casterTireGeo, matRubber));
      wheel.position.set(cx, L.rWheel, cz);
      const hub = makeMesh(`trolley_caster_hub_${tag}`, casterHubGeo, matSteel);
      hub.position.set(cx, L.rWheel, cz);
      const fork = makeMesh(`trolley_caster_fork_${tag}`, casterForkGeo, matSteel);
      fork.position.set(cx, L.rWheel + 0.042 * S, cz);
      animGroup.add(wheel, hub, fork);
      if (sz > 0) {
        const brakePedal = makeMesh(`trolley_caster_brake_${tag}`, makeRoundedBox(0.022 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5), matBody);
        brakePedal.position.set(cx, L.rWheel + 0.036 * S, cz + 0.032 * S);
        animGroup.add(brakePedal);
      }
    }
  }
  casterTireGeo.dispose(); casterHubGeo.dispose(); casterForkGeo.dispose();

  // 2. Main Recessed Cabinet Shell & Corner Bumpers
  const cabinetGeo = makeRecessedPanel(L.cartW, L.cabinetH, L.cartD, L.bayMargin, L.cartD * 0.82, 0.014 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('trolley_cabinet_body', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.cabinetBotY + L.cabinetH * 0.5, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const cornerStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.cabinetH - 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strip = makeMesh(`trolley_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStripGeo, matTrim);
      strip.position.set(sx * (L.cartW * 0.5 - 0.006 * S), L.cabinetBotY + L.cabinetH * 0.5, sz * (L.cartD * 0.5 - 0.006 * S));
      animGroup.add(strip);
    }
  }
  cornerStripGeo.dispose();

  // 3. Rear Service Panel, Louvered Vents & Strapped Oxygen Tank (Back-3/4 Polish)
  const rearPanel = markNamedPart(makeMesh(
    'trolley_rear_service_panel',
    makeRecessedPanel(L.cartW * 0.78, L.cabinetH * 0.78, 0.024 * S, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
    matShell
  ));
  rearPanel.position.set(0, L.cabinetBotY + L.cabinetH * 0.5, -L.cartD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);

  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`trolley_rear_vent_${vi + 1}`, makeRoundedBox(L.cartW * 0.34, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matTrim);
    vent.position.set(L.cartW * 0.16, L.cabinetBotY + 0.18 * S + vi * 0.036 * S, -L.cartD * 0.5 - 0.016 * S);
    animGroup.add(vent);
  }

  const rTank = 0.048 * S;
  const tankX = -L.cartW * 0.24;
  const tankZ = -L.cartD * 0.5 - rTank - 0.018 * S;
  const tankGeo = makeLatheProfile([
    [0, 0], [rTank * 0.92, 0.008 * S], [rTank, 0.04 * S], [rTank, 0.34 * S],
    [rTank * 0.72, 0.40 * S], [rTank * 0.28, 0.44 * S], [rTank * 0.28, 0.48 * S], [0, 0.48 * S]
  ], 14);
  const o2Tank = markNamedPart(makeMesh('trolley_rear_o2_tank', tankGeo, matAccent));
  o2Tank.position.set(tankX, L.cabinetBotY + 0.05 * S, tankZ);
  const o2Valve = makeMesh('trolley_o2_valve', makeRoundedBox(0.034 * S, 0.036 * S, 0.034 * S, 0.008 * S, 1, 2.5), matSteel);
  o2Valve.position.set(tankX, L.cabinetBotY + 0.545 * S, tankZ);
  animGroup.add(o2Tank, o2Valve);
  tankGeo.dispose();

  for (const [si, sy] of [[1, 0.16 * S], [2, 0.34 * S]]) {
    const strap = makeMesh(`trolley_o2_strap_${si}`, makeRoundedBox(rTank * 2.28, 0.022 * S, rTank * 2.15, 0.008 * S, 1, 2.5), matRubber);
    strap.position.set(tankX, L.cabinetBotY + sy, tankZ + 0.010 * S);
    animGroup.add(strap);
  }
  const o2BaseCup = makeMesh('trolley_o2_cradle', makeRoundedBox(rTank * 2.35, 0.032 * S, rTank * 2.30, 0.008 * S, 1, 2.5), matSteel);
  o2BaseCup.position.set(tankX, L.cabinetBotY + 0.042 * S, tankZ + 0.012 * S);
  animGroup.add(o2BaseCup);

  // 4. Sliding Prismatic Drawers & Interior Medical Supplies
  const bayInnerW = L.cartW - L.bayMargin * 2 - 0.010 * S;
  const bayInnerH = L.cabinetH - L.bayMargin * 2;
  const drawerGap = 0.010 * S;
  const singleDrawerH = (bayInnerH - drawerGap * (L.drawerCount - 1)) / L.drawerCount;
  const drawerDepth = L.cartD * 0.74;
  const drawerFrontZ = L.cartD * 0.5 - 0.010 * S;

  let topDrawerOff = null;
  let bottomDrawerFront = null;

  for (let di = 0; di < L.drawerCount; di++) {
    const dy = (L.cabinetTopY - L.bayMargin) - singleDrawerH * 0.5 - di * (singleDrawerH + drawerGap);
    const isTop = di === 0;
    const isSecond = di === 1;
    let host = animGroup;
    let baseZ = drawerFrontZ;
    let baseY = dy;

    if (isTop || isSecond) {
      const slideRatio = isTop ? openAmount : openAmount * 0.45;
      const pName = isTop ? 'drawer_top_pivot' : 'drawer_mid_pivot';
      const dPivot = markNamedPart(mountPivotAtLocal(pName, animGroup, [0, dy, drawerFrontZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: slideRatio
      }));
      const dOff = makeOffsetGroup(dPivot, isTop ? 'drawer_top_offset' : 'drawer_mid_offset', {
        pos: [0, 0, slideRatio * L.drawerStroke]
      });
      host = dOff;
      baseZ = 0;
      baseY = 0;
      if (isTop) topDrawerOff = dOff;

      const dBoxGeo = makeRecessedPanel(bayInnerW - 0.014 * S, singleDrawerH - 0.012 * S, drawerDepth, 0.014 * S, (singleDrawerH - 0.012 * S) * 0.78, 0.005 * S, { upAxis: '+y' });
      const dBox = markNamedPart(makeMesh(`trolley_drawer_box_${di + 1}`, dBoxGeo, matTrim));
      dBox.position.set(0, baseY, baseZ - drawerDepth * 0.5);
      host.add(dBox);
      dBoxGeo.dispose();

      if (isTop) {
        const divBar = makeMesh('trolley_drawer_divider', makeRoundedBox(0.010 * S, singleDrawerH * 0.52, drawerDepth - 0.04 * S, 0.003 * S, 1, 2.5), matShell);
        divBar.position.set(0, baseY - 0.008 * S, baseZ - drawerDepth * 0.5);
        host.add(divBar);

        const bandageGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.056 * S], [0, 0.056 * S]], 10);
        for (const [bi, bx, bz] of [[1, -bayInnerW * 0.24, -drawerDepth * 0.34], [2, -bayInnerW * 0.14, -drawerDepth * 0.44]]) {
          const bRoll = makeMesh(`trolley_supply_bandage_${bi}`, bandageGeo, matShell);
          bRoll.rotation.set(0, (rand() - 0.5) * 0.2, Math.PI * 0.5);
          bRoll.position.set(bx, baseY - singleDrawerH * 0.16, baseZ + bz);
          host.add(bRoll);
        }
        bandageGeo.dispose();

        const syrGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.095 * S], [0.003 * S, 0.112 * S], [0, 0.112 * S]], 8);
        for (const [si, sx] of [[1, bayInnerW * 0.16], [2, bayInnerW * 0.26]]) {
          const syr = makeMesh(`trolley_supply_syringe_${si}`, syrGeo, matGlass);
          syr.rotation.set(Math.PI * 0.5, 0, (rand() - 0.5) * 0.14);
          syr.position.set(sx, baseY - singleDrawerH * 0.20, baseZ - drawerDepth * 0.22);
          host.add(syr);
        }
        syrGeo.dispose();
      }
    }

    const faceFront = markNamedPart(makeMesh(
      `trolley_drawer_front_${di + 1}`,
      bakeConvexEdgeHighlight(makeRoundedBox(bayInnerW, singleDrawerH, 0.024 * S, 0.008 * S, 2, L.smooth)),
      matShell
    ));
    faceFront.position.set(0, baseY, baseZ + 0.006 * S);
    host.add(faceFront);
    if (di === L.drawerCount - 1) bottomDrawerFront = faceFront;

    const pullBar = makeMesh(
      `trolley_drawer_pull_${di + 1}`,
      bakeConvexEdgeHighlight(makeRoundedBox(bayInnerW * 0.56, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
      matSteel
    );
    pullBar.position.set(0, baseY + singleDrawerH * 0.18, baseZ + 0.024 * S);
    host.add(pullBar);

    const tagColorMat = di === 0 ? matBody : (di === 1 ? matAccent : matBio);
    const labelStrip = makeMesh(
      `trolley_drawer_tag_${di + 1}`,
      makeRoundedBox(bayInnerW * 0.22, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.5),
      tagColorMat
    );
    labelStrip.position.set(-bayInnerW * 0.34, baseY + singleDrawerH * 0.18, baseZ + 0.018 * S);
    host.add(labelStrip);
  }

  if (bottomDrawerFront) {
    mountSurfaceDecal('trolley_front_med_badge', bottomDrawerFront, matCrossDecal, [Math.min(0.18 * S, bayInnerW * 0.34), Math.min(0.088 * S, singleDrawerH * 0.62)], {
      face: '+z',
      offsetUV: [bayInnerW * 0.22, -singleDrawerH * 0.08],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Central Safety Lock Bar on Front-Right Cabinet Stile
  const lockBar = makeMesh('trolley_central_lock_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.cabinetH - 0.06 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matSteel);
  lockBar.position.set(-L.cartW * 0.5 + 0.018 * S, L.cabinetBotY + L.cabinetH * 0.5, L.cartD * 0.5 + 0.006 * S);
  animGroup.add(lockBar);

  // 5. Recessed Clinical Worktop Tray, Perimeter Gallery Rail & Tabletop Supplies
  const trayGeo = makeRecessedPanel(L.cartW + 0.032 * S, L.trayH, L.cartD + 0.032 * S, 0.026 * S, 0.022 * S, 0.012 * S, { upAxis: '+y' });
  const topTray = markNamedPart(makeMesh('trolley_worktop_tray', trayGeo, matShell));
  topTray.position.set(0, L.cabinetTopY + L.trayH * 0.5 - 0.004 * S, 0);
  animGroup.add(topTray);
  trayGeo.dispose();

  const railY = L.trayTopY + 0.052 * S;
  const railX = L.cartW * 0.5 + 0.004 * S;
  const railZBack = -L.cartD * 0.5 - 0.004 * S;
  const railZFront = L.cartD * 0.5 - 0.060 * S;
  for (const [pi, px, pz] of [
    [1, -railX, railZFront], [2, -railX, railZBack],
    [3, railX, railZBack], [4, railX, railZFront]
  ]) {
    makeStrutBetween(`trolley_rail_post_${pi}`, [px, L.trayTopY - 0.010 * S, pz], [px, railY, pz], 0.009 * S, matSteel, { parent: animGroup });
  }
  makeStrutBetween('trolley_rail_bar_r', [-railX, railY, railZFront], [-railX, railY, railZBack], 0.009 * S, matSteel, { parent: animGroup });
  makeStrutBetween('trolley_rail_bar_back', [-railX, railY, railZBack], [railX, railY, railZBack], 0.009 * S, matSteel, { parent: animGroup });
  makeStrutBetween('trolley_rail_bar_l', [railX, railY, railZBack], [railX, railY, railZFront], 0.009 * S, matSteel, { parent: animGroup });

  // Tabletop Sterile Tray & Medicine Vials (Asymmetric Focal Props)
  const kidneyTray = makeMesh(
    'trolley_sterile_tray',
    makeRecessedPanel(0.18 * S, 0.024 * S, 0.12 * S, 0.012 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }),
    matSteel
  );
  kidneyTray.position.set(-L.cartW * 0.24, L.workSurfaceY + 0.012 * S, 0.08 * S);
  kidneyTray.rotation.y = 0.12;
  animGroup.add(kidneyTray);

  const rVial = 0.018 * S;
  const vialGeo = makeLatheProfile([
    [0, 0], [rVial, 0.004 * S], [rVial, 0.068 * S], [rVial * 0.58, 0.082 * S],
    [rVial * 0.65, 0.094 * S], [0, 0.094 * S]
  ], 10);
  for (const [vi, vx, vz, vMat] of [
    [1, L.cartW * 0.26, 0.10 * S, matAccent],
    [2, L.cartW * 0.32, 0.05 * S, matBody]
  ]) {
    const vial = makeMesh(`trolley_vial_${vi}`, vialGeo, vMat);
    vial.position.set(vx, L.workSurfaceY, vz);
    animGroup.add(vial);
  }
  vialGeo.dispose();

  // 6. Side Accessories: Right Push Handle + Sharps Bin (-X), Left Glove Dispenser (+X)
  const handleX = -L.cartW * 0.5 - 0.068 * S;
  const handleY = L.trayTopY - 0.012 * S;
  const pushHandleGeo = makeTaperedTube([
    [-L.cartW * 0.5 + 0.010 * S, handleY, -L.cartD * 0.30],
    [handleX, handleY, -L.cartD * 0.28],
    [handleX, handleY, L.cartD * 0.28],
    [-L.cartW * 0.5 + 0.010 * S, handleY, L.cartD * 0.30]
  ], 0.014 * S, 18, 10, { capEnds: true });
  const pushHandle = markNamedPart(makeMesh('trolley_push_handle', pushHandleGeo, matSteel));
  const gripSleeve = makeMesh('trolley_handle_grip', makeRoundedBox(0.036 * S, 0.036 * S, L.cartD * 0.44, 0.014 * S, 2, 2.4), matRubber);
  gripSleeve.position.set(handleX, handleY, 0);
  animGroup.add(pushHandle, gripSleeve);
  pushHandleGeo.dispose();

  const binX = -L.cartW * 0.5 - 0.072 * S;
  const binY = L.cabinetBotY + 0.24 * S;
  const sharpsBin = markNamedPart(makeMesh(
    'trolley_sharps_bin',
    makeRoundedBox(0.125 * S, 0.220 * S, 0.145 * S, 0.016 * S, 2, L.smooth, 1.10),
    matBio
  ));
  sharpsBin.position.set(binX, binY, 0.04 * S);
  const sharpsLid = makeMesh('trolley_sharps_lid', makeRoundedBox(0.138 * S, 0.030 * S, 0.158 * S, 0.008 * S, 1, 2.5), matBody);
  sharpsLid.position.set(binX, binY + 0.118 * S, 0.04 * S);
  const sharpsBracket = makeMesh('trolley_sharps_bracket', makeRoundedBox(0.042 * S, 0.034 * S, 0.165 * S, 0.006 * S, 1, 2.5), matSteel);
  sharpsBracket.position.set(-L.cartW * 0.5 - 0.014 * S, binY + 0.04 * S, 0.04 * S);
  animGroup.add(sharpsBin, sharpsLid, sharpsBracket);

  const gloveBox = markNamedPart(makeMesh(
    'trolley_glove_dispenser',
    makeRecessedPanel(0.088 * S, 0.230 * S, 0.148 * S, 0.018 * S, 0.018 * S, 0.008 * S, { upAxis: '+x' }),
    matShell
  ));
  gloveBox.position.set(L.cartW * 0.5 + 0.042 * S, L.cabinetBotY + 0.42 * S, 0.02 * S);
  animGroup.add(gloveBox);

  // 7. Optional Telescoping IV Pole, Saline Bag & Patient Vitals Monitor
  if (L.hasIvPoleAndMonitor) {
    const poleX = L.cartW * 0.5 + 0.026 * S;
    const poleZ = -L.cartD * 0.34;
    makeStrutBetween('trolley_iv_pole_lower', [poleX, L.cabinetBotY + 0.14 * S, poleZ], [poleX, L.trayTopY + 0.24 * S, poleZ], 0.013 * S, matSteel, { parent: animGroup });
    makeStrutBetween('trolley_iv_pole_upper', [poleX, L.trayTopY + 0.22 * S, poleZ], [poleX, L.poleTopY, poleZ], 0.009 * S, matSteel, { parent: animGroup });

    for (const [ci, cy] of [[1, L.cabinetBotY + 0.24 * S], [2, L.cabinetTopY - 0.08 * S]]) {
      const clampBlk = makeMesh(`trolley_iv_clamp_${ci}`, makeRoundedBox(0.056 * S, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.5), matRubber);
      clampBlk.position.set(L.cartW * 0.5 + 0.012 * S, cy, poleZ);
      animGroup.add(clampBlk);
    }

    const hookGeo = makeTaperedTube([
      [poleX, L.poleTopY - 0.01 * S, poleZ],
      [poleX + 0.055 * S, L.poleTopY + 0.028 * S, poleZ],
      [poleX + 0.095 * S, L.poleTopY - 0.008 * S, poleZ],
      [poleX + 0.088 * S, L.poleTopY - 0.030 * S, poleZ]
    ], 0.006 * S, 12, 8, { capEnds: true });
    const hookR = makeMesh('trolley_iv_hook_l', hookGeo, matSteel);
    const hookL = makeMesh('trolley_iv_hook_r', hookGeo, matSteel);
    hookL.position.set(poleX * 2, 0, poleZ * 2);
    hookL.rotation.y = Math.PI;
    animGroup.add(hookR, hookL);
    hookGeo.dispose();

    const bagX = poleX + 0.090 * S;
    const bagY = L.poleTopY - 0.135 * S;
    const ivBag = markNamedPart(makeMesh('trolley_iv_saline_bag', makeRoundedBox(0.092 * S, 0.165 * S, 0.040 * S, 0.018 * S, 2, 2.3), matGlass, false));
    ivBag.position.set(bagX, bagY, poleZ);
    const ivFluid = makeMesh('trolley_iv_fluid_core', makeRoundedBox(0.072 * S, 0.110 * S, 0.024 * S, 0.010 * S, 1, 2.4), matAccent, false);
    ivFluid.position.set(bagX, bagY - 0.018 * S, poleZ);
    const ivCap = makeMesh('trolley_iv_bag_port', makeRoundedBox(0.026 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.4), matShell);
    ivCap.position.set(bagX, bagY - 0.090 * S, poleZ);
    makeStrutBetween('trolley_iv_hanger_loop', [bagX, L.poleTopY - 0.022 * S, poleZ], [bagX, bagY + 0.075 * S, poleZ], 0.004 * S, matSteel, { parent: animGroup });
    animGroup.add(ivBag, ivFluid, ivCap);

    // Articulated Patient Vitals Monitor on Rear-Right Swivel Stand
    const monX = -L.cartW * 0.16;
    const monZ = -L.cartD * 0.24;
    const monY = L.trayTopY + 0.195 * S;
    const monStand = makeMesh('trolley_monitor_base', makeRoundedBox(0.11 * S, 0.026 * S, 0.10 * S, 0.008 * S, 1, 2.5), matRubber);
    monStand.position.set(monX, L.workSurfaceY + 0.013 * S, monZ);
    animGroup.add(monStand);
    makeStrutBetween('trolley_monitor_post', [monX, L.workSurfaceY + 0.020 * S, monZ], [monX, monY - 0.04 * S, monZ - 0.015 * S], 0.016 * S, matSteel, { parent: animGroup });

    const monPivot = markNamedPart(mountPivotAtLocal('monitor_pivot', animGroup, [monX, monY, monZ], {
      role: 'monitor_swivel',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y', 'x'],
      limitsDeg: { y: [-45, 45], x: [-20, 15] }
    }));
    const monOff = makeOffsetGroup(monPivot, 'monitor_tilt_offset', { rot: [-0.14, 0.18, 0] });

    const monShell = markNamedPart(makeMesh(
      'trolley_vitals_monitor',
      makeRecessedPanel(0.265 * S, 0.205 * S, 0.088 * S, 0.018 * S, 0.014 * S, 0.012 * S, { upAxis: '+z' }),
      matShell
    ));
    monOff.add(monShell);

    mountSurfaceDecal('trolley_monitor_screen', monShell, matEcgScreen, [0.212 * S, 0.132 * S], {
      face: '+z',
      offsetUV: [0, 0.014 * S],
      insideRecess: true,
      recessDepth: 0.014 * S,
      surfaceOffset: 0.0045 * S,
      parent: monOff
    });

    const monGlass = makeMesh('trolley_monitor_glass', makeRoundedBox(0.218 * S, 0.138 * S, 0.004 * S, 0.002 * S, 1, 2.5), matGlass, false);
    monGlass.position.set(0, 0.014 * S, 0.038 * S);
    const monLed = makeMesh('trolley_monitor_status_led', makeRoundedBox(0.058 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlow, false);
    monLed.position.set(0, 0.098 * S, 0.034 * S);
    const monHandle = makeMesh('trolley_monitor_carry_handle', makeRoundedBox(0.135 * S, 0.016 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBody);
    monHandle.position.set(0, 0.118 * S, -0.006 * S);
    makeStrutBetween('trolley_mon_handle_l', [0.056 * S, 0.098 * S, -0.006 * S], [0.056 * S, 0.118 * S, -0.006 * S], 0.007 * S, matBody, { parent: monOff });
    makeStrutBetween('trolley_mon_handle_r', [-0.056 * S, 0.098 * S, -0.006 * S], [-0.056 * S, 0.118 * S, -0.006 * S], 0.007 * S, matBody, { parent: monOff });
    monOff.add(monGlass, monLed, monHandle);

    for (const [bi, bx] of [[1, -0.072 * S], [2, -0.042 * S], [3, -0.012 * S]]) {
      const btn = makeMesh(`trolley_monitor_btn_${bi}`, makeRoundedBox(0.018 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5), bi === 1 ? matBody : matTrim);
      btn.position.set(bx, -0.076 * S, 0.044 * S);
      monOff.add(btn);
    }

    addSocket('iv_hook_slot', animGroup, [poleX + 0.090 * S, L.poleTopY - 0.025 * S, poleZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  } else {
    const statusLedStrip = makeMesh('trolley_chassis_status_led', makeRoundedBox(0.085 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlow, false);
    statusLedStrip.position.set(0, L.cabinetTopY - 0.014 * S, L.cartD * 0.5 + 0.004 * S);
    animGroup.add(statusLedStrip);
  }

  // 8. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.workSurfaceY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (topDrawerOff) {
    addSocket('interior_socket', topDrawerOff, [0, -0.012 * S, -drawerDepth * 0.45], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_trolley_main',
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