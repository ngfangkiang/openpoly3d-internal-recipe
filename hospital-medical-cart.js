// Asset: hospital_medical_cart | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical crash cart with prismatic sliding drawers, swivel casters, O2 cradle, and optional ECG vitals monitor.
export const meta = {
  id: 'hospital_medical_cart',
  name: 'Hospital Medical Cart',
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
  affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'cart', 'crash_cart', 'workstation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top clinical work surface for trays, charts, or portable instruments',
    interior_socket: 'Inside top sliding medication drawer cavity for vials or pickups',
    slot_1: 'Inside second sliding supply drawer cavity for bandages or medical tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_red',
      options: ['clinical_red', 'mint_surgical', 'cobalt_icu']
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
      min: 0.68,
      max: 0.92,
      step: 0.04
    },
    hasVitalMonitor: {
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
      step: 0.2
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
      label: 'Emergency Crash Cart',
      values: { colorway: 'clinical_red', accentColor: '', cartWidth: 0.78, hasVitalMonitor: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Trolley',
      values: { colorway: 'mint_surgical', accentColor: '', cartWidth: 0.68, hasVitalMonitor: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand ICU Workstation',
      values: { colorway: 'cobalt_icu', accentColor: '', cartWidth: 0.92, hasVitalMonitor: true, openAmount: 0.8, nightMode: false, scale: 1.08 }
    },
    night_or_state: {
      label: 'Night Shift Telemetry',
      values: { colorway: 'cobalt_icu', accentColor: '#00E5FF', cartWidth: 0.80, hasVitalMonitor: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Procedure Cart',
      values: { colorway: 'mint_surgical', accentColor: '#FF9E2C', cartWidth: 0.86, hasVitalMonitor: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_adjustable_bed',
    'clinic_iv_drip_stand',
    'medical_vital_monitor',
    'hospital_medicine_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_red', 'mint_surgical', 'cobalt_icu'], 'clinical_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.68, 0.92, 0.78);
  const hasVitalMonitor = options.hasVitalMonitor !== undefined ? Boolean(options.hasVitalMonitor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, cartWidth, hasVitalMonitor, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_red:  { shell: '#EEF3F7', drawer: '#C93B4B', steel: '#B8C4D0', rubber: '#2E333B', bin: '#E2A634', tank: '#2E8B6E', led: '#00E5FF' },
    mint_surgical: { shell: '#F2F6F4', drawer: '#3B8C7A', steel: '#BDC8D2', rubber: '#323942', bin: '#E2B43B', tank: '#2F6FD6', led: '#3FB950' },
    cobalt_icu:    { shell: '#E9EFF6', drawer: '#2F6FD6', steel: '#C2CDD8', rubber: '#272D36', bin: '#D9822B', tank: '#3B8C5A', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_red;
  const ledHex = resolveHex(accentColor, pal.led);
  const sm = roleProfile.smoothness || 2.45;

  const rWheel = 0.054 * S;
  const casterH = 0.130 * S;
  const bumperH = 0.048 * S;
  const bodyBotY = casterH + bumperH - 0.008 * S;
  const topDeckY = 0.82 * S;
  const topThick = 0.040 * S;
  const bodyTopY = topDeckY - topThick + 0.008 * S;
  const bodyH = bodyTopY - bodyBotY;
  const cartW = cartWidth * S;
  const cartD = 0.54 * S;
  const bayBorder = 0.036 * S;
  const bayInnerW = cartW - bayBorder * 2;
  const bayInnerH = bodyH - bayBorder * 2;
  const drawerW = bayInnerW - 0.016 * S;
  const drawerD = cartD * 0.72;
  const drawerStroke = 0.28 * S;

  const L = strictLayout({
    S, rWheel, casterH, bumperH, bodyBotY, topDeckY, topThick, bodyTopY, bodyH,
    cartW, cartD, bayBorder, bayInnerW, bayInnerH, drawerW, drawerD, drawerStroke,
    rTank: 0.052 * S, rPole: 0.011 * S, rRail: 0.009 * S
  });

  const matShell = makeMat('mat_cart_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matDrawer = makeMat('mat_cart_drawer', 'secondary_trim', {
    color: pal.drawer, roughness: 0.44, metalness: 0.10
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBin = makeMat('mat_cart_bin', 'cloth_accent', {
    color: pal.bin, roughness: 0.52, metalness: 0.06
  });
  const matTank = makeMat('mat_cart_tank', 'secondary_trim', {
    color: pal.tank, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.55
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLed = makeMat('mat_cart_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_cart_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(14, 14, 36, 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(28, 19, 8, 26);
    ctx2d.fillRect(19, 28, 26, 8);
    ctx2d.fillStyle = '#222831';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLINICAL CART', 62, h * 0.5, w - 74);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.05, transparent: false });

  const matSharpsDecal = makeCanvasDecal('mat_cart_sharps_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B83A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2E34';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w - 22, h - 42);
    ctx2d.lineTo(22, h - 42);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SHARPS', w * 0.5, h - 22, w - 24);
  }, { width: 128, height: 128, roughness: 0.42, metalness: 0.04, transparent: false });

  const matEcgDecal = makeCanvasDecal('mat_cart_ecg_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1721';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1B3448';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) { ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke(); }
    for (let gy = 32; gy < h; gy += 48) { ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke(); }
    ctx2d.strokeStyle = '#39FF88';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(20, 115); ctx2d.lineTo(95, 115); ctx2d.lineTo(118, 92);
    ctx2d.lineTo(138, 132); ctx2d.lineTo(156, 38); ctx2d.lineTo(176, 152);
    ctx2d.lineTo(196, 115); ctx2d.lineTo(270, 115); ctx2d.lineTo(290, 96);
    ctx2d.lineTo(310, 130); ctx2d.lineTo(328, 42); ctx2d.lineTo(346, 148);
    ctx2d.lineTo(366, 115);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let sx = 20; sx <= 360; sx += 10) {
      const sy = 220 + Math.sin(sx * 0.055) * 24;
      if (sx === 20) ctx2d.moveTo(sx, sy); else ctx2d.lineTo(sx, sy);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#39FF88';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('72', w - 24, 96, 110);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HR BPM', w - 24, 128, 110);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('98%', w - 24, 218, 110);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('NIBP 120/80', 22, h - 22, 220);
  }, {
    width: 512, height: 320, roughness: 0.16, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_red;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cart_shell) matByName.mat_cart_shell.color.set(p.shell);
    if (matByName.mat_cart_drawer) matByName.mat_cart_drawer.color.set(p.drawer);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_rubber) matByName.mat_cart_rubber.color.set(p.rubber);
    if (matByName.mat_cart_bin) matByName.mat_cart_bin.color.set(p.bin);
    if (matByName.mat_cart_tank) matByName.mat_cart_tank.color.set(p.tank);
    if (matByName.mat_cart_led) {
      matByName.mat_cart_led.color.set(gHex);
      setDayEmissive(matByName.mat_cart_led, gHex, 0.26);
      setNightEmissive(matByName.mat_cart_led, gHex, 1.45);
    }
    if (matByName.mat_cart_ecg_decal) {
      setDayEmissive(matByName.mat_cart_ecg_decal, '#FFFFFF', 0.35);
      setNightEmissive(matByName.mat_cart_ecg_decal, '#FFFFFF', 1.15);
    }
  });

  const bumper = markNamedPart(makeMesh(
    'cart_bumper_plinth',
    makeRoundedBox(L.cartW + 0.044 * S, L.bumperH, L.cartD + 0.044 * S, 0.018 * S, 2, sm),
    matRubber
  ));
  bumper.position.set(0, L.casterH + L.bumperH * 0.5 - 0.008 * S, 0);
  animGroup.add(bumper);

  const tireW = 0.032 * S;
  const wheelGeo = makeLatheProfile([
    [0, -tireW * 0.5], [L.rWheel * 0.80, -tireW * 0.5],
    [L.rWheel, -tireW * 0.36], [L.rWheel, tireW * 0.36],
    [L.rWheel * 0.80, tireW * 0.5], [0, tireW * 0.5]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -tireW * 0.56], [L.rWheel * 0.48, -tireW * 0.56],
    [L.rWheel * 0.48, tireW * 0.56], [0, tireW * 0.56]
  ], 10);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.068 * S, 0.004 * S, 1, 2.6));
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.casterH - L.rWheel + 0.012 * S, 0.034 * S, 0.003 * S, 1, 2.6));
  const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.038 * S, 0.003 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cartW * 0.5 - 0.075 * S);
      const cz = sz * (L.cartD * 0.5 - 0.075 * S);

      const plate = makeMesh(`cart_caster_plate_${tag}`, plateGeo, matSteel);
      plate.position.set(cx, L.casterH - 0.006 * S, cz);
      animGroup.add(plate);

      for (const fx of [-1, 1]) {
        const fork = makeMesh(`cart_caster_fork_${tag}_${fx > 0 ? 'a' : 'b'}`, forkGeo, matSteel);
        fork.position.set(cx + fx * (tireW * 0.5 + 0.007 * S), (L.rWheel + L.casterH) * 0.5 - 0.004 * S, cz);
        animGroup.add(fork);
      }

      const wheel = markNamedPart(makeMesh(`cart_caster_wheel_${tag}`, wheelGeo, matRubber));
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);
      const hub = makeMesh(`cart_caster_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(wheel, hub);

      if (sz > 0) {
        const brake = makeMesh(`cart_caster_brake_${tag}`, brakeGeo, matDrawer);
        brake.position.set(cx, L.rWheel + 0.032 * S, cz + 0.036 * S);
        brake.rotation.x = 0.24;
        animGroup.add(brake);
      }
    }
  }
  wheelGeo.dispose(); hubGeo.dispose(); plateGeo.dispose(); forkGeo.dispose(); brakeGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.cartW, L.bodyH, L.cartD, L.bayBorder, L.cartD * 0.78, 0.014 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('cart_cabinet_body', bodyGeo, matShell));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.bodyH - 0.012 * S, 0.034 * S, 0.010 * S, 2, sm));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const col = makeMesh(`cart_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matSteel);
      col.position.set(sx * (L.cartW * 0.5 - 0.010 * S), L.bodyBotY + L.bodyH * 0.5, sz * (L.cartD * 0.5 - 0.010 * S));
      animGroup.add(col);
    }
  }
  cornerGeo.dispose();

  const drawerHeights = [0.095 * S, 0.115 * S, 0.135 * S, 0.165 * S];
  const gapY = (L.bayInnerH - drawerHeights.reduce((a, b) => a + b, 0)) / 5;
  let cursorY = L.bodyTopY - L.bayBorder - gapY;
  let drawerTopOff = null;
  let drawerMidOff = null;

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.34, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const labelGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.008 * S, 0.002 * S, 1, 2.6);

  for (let i = 0; i < 4; i++) {
    const dH = drawerHeights[i];
    const centerY = cursorY - dH * 0.5;
    cursorY -= (dH + gapY);

    if (i < 2) {
      const nameTag = i === 0 ? 'top' : 'mid';
      const slideRatio = i === 0 ? openAmount : openAmount * 0.55;
      const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${nameTag}_pivot`, animGroup, [0, centerY, L.cartD * 0.5 - 0.012 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: slideRatio
      }));
      const dOff = makeOffsetGroup(dPivot, `drawer_${nameTag}_offset`, { pos: [0, 0, slideRatio * L.drawerStroke] });
      if (i === 0) drawerTopOff = dOff; else drawerMidOff = dOff;

      const boxGeo = makeRecessedPanel(L.drawerW, dH - 0.008 * S, L.drawerD, 0.014 * S, (dH - 0.008 * S) * 0.78, 0.004 * S, { upAxis: '+y' });
      const boxMesh = markNamedPart(makeMesh(`cart_drawer_${nameTag}_box`, boxGeo, matShell));
      boxMesh.position.set(0, 0, -L.drawerD * 0.5);
      boxGeo.dispose();

      const frontMesh = makeMesh(
        `cart_drawer_${nameTag}_front`,
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.010 * S, dH, 0.022 * S, 0.007 * S, 2, sm)),
        matDrawer
      );
      frontMesh.position.set(0, 0, 0.010 * S);

      const pullMesh = makeMesh(`cart_drawer_${nameTag}_pull`, pullGeo, matSteel);
      pullMesh.position.set(0, 0.006 * S, 0.026 * S);

      const labelMesh = makeMesh(`cart_drawer_${nameTag}_label`, labelGeo, matShell);
      labelMesh.position.set(-L.drawerW * 0.33, 0, 0.022 * S);

      dOff.add(boxMesh, frontMesh, pullMesh, labelMesh);

      if (i === 0) {
        const vialGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.044 * S], [0.011 * S, 0.052 * S], [0.013 * S, 0.060 * S], [0, 0.060 * S]], 10);
        for (let vi = 0; vi < 3; vi++) {
          const vial = makeMesh(`cart_med_vial_${vi + 1}`, vialGeo, vi === 1 ? matTank : matGlass);
          vial.position.set((-0.14 + vi * 0.055) * S, -dH * 0.34, -L.drawerD * 0.32);
          dOff.add(vial);
        }
        vialGeo.dispose();
        const kitBox = makeMesh('cart_sterile_pack', makeRoundedBox(0.14 * S, 0.036 * S, 0.11 * S, 0.006 * S, 1, 2.6), matBin);
        kitBox.position.set(0.11 * S, -dH * 0.24, -L.drawerD * 0.34);
        dOff.add(kitBox);
      }
    } else {
      const staticFront = makeMesh(
        `cart_drawer_lower_${i - 1}`,
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.010 * S, dH, 0.028 * S, 0.007 * S, 2, sm)),
        matDrawer
      );
      staticFront.position.set(0, centerY, L.cartD * 0.5 - 0.004 * S);
      const staticPull = makeMesh(`cart_drawer_lower_pull_${i - 1}`, pullGeo, matSteel);
      staticPull.position.set(0, centerY + 0.010 * S, L.cartD * 0.5 + 0.014 * S);
      const staticLabel = makeMesh(`cart_drawer_lower_label_${i - 1}`, labelGeo, matShell);
      staticLabel.position.set(-L.drawerW * 0.33, centerY, L.cartD * 0.5 + 0.010 * S);
      animGroup.add(staticFront, staticPull, staticLabel);
    }
  }
  pullGeo.dispose(); labelGeo.dispose();

  const headerStrip = makeMesh('cart_front_header', makeRoundedBox(L.cartW * 0.62, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.6), matShell);
  headerStrip.position.set(0, L.topDeckY - L.topThick * 0.5, L.cartD * 0.5 + 0.012 * S);
  animGroup.add(headerStrip);
  mountSurfaceDecal('cart_front_badge_decal', headerStrip, matBadgeDecal, [0.22 * S, 0.036 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const ledStrip = makeMesh('cart_status_led_strip', makeRoundedBox(L.cartW * 0.26, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.6), matLed, false);
  ledStrip.position.set(L.cartW * 0.28, L.topDeckY - L.topThick * 0.5, L.cartD * 0.5 + 0.014 * S);
  animGroup.add(ledStrip);

  const topDeck = markNamedPart(makeMesh(
    'cart_top_workdeck',
    makeRoundedBox(L.cartW + 0.024 * S, L.topThick, L.cartD + 0.024 * S, 0.014 * S, 2, sm),
    matShell
  ));
  topDeck.position.set(0, L.topDeckY - L.topThick * 0.5, 0);
  animGroup.add(topDeck);

  const workMat = makeMesh('cart_top_silicone_mat', makeRoundedBox(L.cartW * 0.72, 0.008 * S, L.cartD * 0.66, 0.004 * S, 1, 2.6), matRubber);
  workMat.position.set(0, L.topDeckY + 0.004 * S, 0.02 * S);
  animGroup.add(workMat);

  const railY = L.topDeckY + 0.052 * S;
  const rx = L.cartW * 0.5 - 0.012 * S;
  const rzF = L.cartD * 0.5 - 0.035 * S;
  const rzB = -L.cartD * 0.5 + 0.016 * S;
  for (const [pi, px, pz] of [[1, -rx, rzF], [2, -rx, rzB], [3, rx, rzB], [4, rx, rzF]]) {
    makeStrutBetween(`cart_rail_post_${pi}`, [px, L.topDeckY - 0.012 * S, pz], [px, railY, pz], L.rRail, matSteel, { parent: animGroup, embed: 0.008 * S });
  }
  makeStrutBetween('cart_rail_left', [rx, railY, rzF], [rx, railY, rzB], L.rRail, matSteel, { parent: animGroup, embed: 0.006 * S });
  makeStrutBetween('cart_rail_back', [rx, railY, rzB], [-rx, railY, rzB], L.rRail, matSteel, { parent: animGroup, embed: 0.006 * S });
  makeStrutBetween('cart_rail_right', [-rx, railY, rzB], [-rx, railY, rzF], L.rRail, matSteel, { parent: animGroup, embed: 0.006 * S });

  const handleX = L.cartW * 0.5 + 0.088 * S;
  const handleY = L.topDeckY + 0.044 * S;
  for (const [hi, hz] of [[1, -L.cartD * 0.28], [2, L.cartD * 0.28]]) {
    makeStrutBetween(`cart_handle_arm_${hi}`, [L.cartW * 0.5 - 0.014 * S, L.topDeckY - 0.020 * S, hz], [handleX, handleY, hz], 0.012 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
  }
  const pushGrip = markNamedPart(makeStrutBetween('cart_push_handle_grip', [handleX, handleY, -L.cartD * 0.30], [handleX, handleY, L.cartD * 0.30], 0.016 * S, matRubber, { parent: animGroup, embed: 0.006 * S }));
  void pushGrip;

  const sharpsX = -L.cartW * 0.5 - 0.072 * S;
  const sharpsY = L.bodyBotY + L.bodyH * 0.62;
  const sharpsBracket = makeMesh('cart_sharps_bracket', makeRoundedBox(0.044 * S, 0.042 * S, 0.14 * S, 0.006 * S, 1, 2.6), matSteel);
  sharpsBracket.position.set(-L.cartW * 0.5 - 0.010 * S, sharpsY + 0.04 * S, 0.04 * S);
  const sharpsBin = markNamedPart(makeMesh('cart_sharps_bin', makeRoundedBox(0.125 * S, 0.22 * S, 0.16 * S, 0.014 * S, 2, sm, 1.06), matBin));
  sharpsBin.position.set(sharpsX, sharpsY, 0.04 * S);
  const sharpsLid = makeMesh('cart_sharps_lid', makeRoundedBox(0.135 * S, 0.032 * S, 0.17 * S, 0.010 * S, 1, 2.6), matShell);
  sharpsLid.position.set(sharpsX, sharpsY + 0.120 * S, 0.04 * S);
  animGroup.add(sharpsBracket, sharpsBin, sharpsLid);
  mountSurfaceDecal('cart_sharps_label', sharpsBin, matSharpsDecal, [0.11 * S, 0.11 * S], {
    face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearPanel = markNamedPart(makeMesh(
    'cart_rear_service_panel',
    makeRecessedPanel(L.cartW * 0.58, L.bodyH * 0.62, 0.028 * S, 0.024 * S, 0.014 * S, 0.005 * S),
    matShell
  ));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(L.cartW * 0.12, L.bodyBotY + L.bodyH * 0.52, -L.cartD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);

  for (let vi = 0; vi < 3; vi++) {
    const slat = makeMesh(`cart_rear_vent_${vi + 1}`, makeRoundedBox(L.cartW * 0.42, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.6), matRubber);
    slat.position.set(L.cartW * 0.12, L.bodyBotY + L.bodyH * (0.34 + vi * 0.08), -L.cartD * 0.5 - 0.016 * S);
    animGroup.add(slat);
  }
  for (const [ci, cx] of [[1, L.cartW * 0.02], [2, L.cartW * 0.22]]) {
    makeStrutBetween(`cart_cable_cleat_${ci}`, [cx, L.bodyBotY + L.bodyH * 0.72, -L.cartD * 0.5 + 0.008 * S], [cx, L.bodyBotY + L.bodyH * 0.72, -L.cartD * 0.5 - 0.048 * S], 0.009 * S, matSteel, { parent: animGroup });
  }

  const tankX = -L.cartW * 0.30;
  const tankZ = -L.cartD * 0.5 - L.rTank - 0.012 * S;
  const tankBotY = L.bodyBotY + 0.036 * S;
  const tankGeo = makeLatheProfile([
    [0, 0], [L.rTank, 0], [L.rTank, 0.34 * S],
    [L.rTank * 0.78, 0.39 * S], [L.rTank * 0.32, 0.42 * S],
    [L.rTank * 0.32, 0.46 * S], [0, 0.46 * S]
  ], 14);
  const tankMesh = markNamedPart(makeMesh('cart_oxygen_tank', tankGeo, matTank));
  tankMesh.position.set(tankX, tankBotY, tankZ);
  tankGeo.dispose();

  const tankValve = makeMesh('cart_oxygen_valve', makeRoundedBox(0.044 * S, 0.048 * S, 0.044 * S, 0.008 * S, 1, 2.6), matSteel);
  tankValve.position.set(tankX, tankBotY + 0.48 * S, tankZ);
  const tankFoot = makeMesh('cart_oxygen_cradle_base', makeRoundedBox(0.13 * S, 0.024 * S, 0.14 * S, 0.006 * S, 1, 2.6), matSteel);
  tankFoot.position.set(tankX, tankBotY - 0.006 * S, tankZ + 0.02 * S);
  const tankStrap = makeMesh('cart_oxygen_strap', makeRoundedBox(0.125 * S, 0.026 * S, 0.135 * S, 0.006 * S, 1, 2.6), matRubber);
  tankStrap.position.set(tankX, tankBotY + 0.24 * S, tankZ + 0.016 * S);
  animGroup.add(tankMesh, tankValve, tankFoot, tankStrap);

  const trayMesh = makeMesh('cart_kidney_tray', makeRecessedPanel(0.18 * S, 0.024 * S, 0.12 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }), matSteel);
  trayMesh.position.set(-L.cartW * 0.20, L.topDeckY + 0.018 * S, 0.07 * S);
  trayMesh.rotation.y = 0.14;
  animGroup.add(trayMesh);

  if (hasVitalMonitor) {
    const monX = L.cartW * 0.18;
    const monZ = -L.cartD * 0.22;
    const monMastTopY = L.topDeckY + 0.22 * S;
    const monBase = makeMesh('cart_monitor_base', makeRoundedBox(0.12 * S, 0.022 * S, 0.12 * S, 0.008 * S, 1, 2.6), matSteel);
    monBase.position.set(monX, L.topDeckY + 0.011 * S, monZ);
    animGroup.add(monBase);
    makeStrutBetween('cart_monitor_mast', [monX, L.topDeckY + 0.01 * S, monZ], [monX, monMastTopY, monZ - 0.02 * S], 0.018 * S, matSteel, { parent: animGroup });

    const monPivot = markNamedPart(mountPivotAtLocal('monitor_pivot', animGroup, [monX, monMastTopY, monZ - 0.02 * S], {
      role: 'display_tilt', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
      limitsDeg: { x: [-20, 25], y: [-45, 45] }
    }));
    const monOff = makeOffsetGroup(monPivot, 'monitor_tilt_offset', { rot: [-0.12, -0.18, 0] });

    const monBody = markNamedPart(makeMesh('cart_vital_monitor', makeRoundedBox(0.32 * S, 0.23 * S, 0.078 * S, 0.016 * S, 2, sm), matShell));
    monBody.position.set(0, 0.06 * S, 0.032 * S);
    const monBezel = makeMesh('cart_monitor_bezel', makeRecessedPanel(0.28 * S, 0.175 * S, 0.018 * S, 0.014 * S, 0.010 * S, 0.004 * S), matRubber);
    monBezel.position.set(0, 0.068 * S, 0.066 * S);
    const monAlarm = makeMesh('cart_monitor_alarm_bar', makeRoundedBox(0.11 * S, 0.018 * S, 0.028 * S, 0.006 * S, 1, 2.6), matLed, false);
    monAlarm.position.set(0, 0.182 * S, 0.034 * S);
    monOff.add(monBody, monBezel, monAlarm);

    mountSurfaceDecal('cart_ecg_screen', monBezel, matEcgDecal, [0.246 * S, 0.146 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.0035 * S, parent: monOff
    });

    const poleX = -L.cartW * 0.36;
    const poleZ = -L.cartD * 0.34;
    const poleTopY = L.topDeckY + 0.58 * S;
    const poleClamp = makeMesh('cart_iv_pole_clamp', makeRoundedBox(0.052 * S, 0.044 * S, 0.052 * S, 0.008 * S, 1, 2.6), matRubber);
    poleClamp.position.set(poleX, L.topDeckY + 0.018 * S, poleZ);
    animGroup.add(poleClamp);
    makeStrutBetween('cart_iv_pole_mast', [poleX, L.topDeckY - 0.015 * S, poleZ], [poleX, poleTopY, poleZ], L.rPole, matSteel, { parent: animGroup });

    const hookGeo = makeTaperedTube([
      [0, 0, 0], [0.055 * S, 0.035 * S, 0], [0.095 * S, 0.015 * S, 0], [0.095 * S, -0.018 * S, 0]
    ], 0.006 * S, 10, 8);
    for (const sgn of [-1, 1]) {
      const hook = makeMesh(`cart_iv_hook_${sgn > 0 ? 'l' : 'r'}`, hookGeo, matSteel);
      hook.position.set(poleX, poleTopY - 0.010 * S, poleZ);
      hook.rotation.y = sgn > 0 ? 0.35 : Math.PI - 0.35;
      animGroup.add(hook);
    }
    hookGeo.dispose();

    const ivBag = markNamedPart(makeMesh('cart_iv_saline_bag', makeRoundedBox(0.088 * S, 0.145 * S, 0.034 * S, 0.014 * S, 2, sm), matGlass, false));
    ivBag.position.set(poleX + 0.082 * S, poleTopY - 0.115 * S, poleZ - 0.025 * S);
    const ivFluid = makeMesh('cart_iv_saline_fluid', makeRoundedBox(0.072 * S, 0.096 * S, 0.022 * S, 0.008 * S, 1, 2.6), matLed, false);
    ivFluid.position.set(poleX + 0.082 * S, poleTopY - 0.132 * S, poleZ - 0.025 * S);
    animGroup.add(ivBag, ivFluid);
  } else {
    const clipboard = makeMesh('cart_patient_clipboard', makeRoundedBox(0.18 * S, 0.012 * S, 0.24 * S, 0.004 * S, 1, 2.6), matTank);
    clipboard.position.set(L.cartW * 0.16, L.topDeckY + 0.012 * S, -0.02 * S);
    clipboard.rotation.y = -0.16;
    const clipBar = makeMesh('cart_clipboard_clip', makeRoundedBox(0.075 * S, 0.014 * S, 0.024 * S, 0.003 * S, 1, 2.6), matSteel);
    clipBar.position.set(L.cartW * 0.142, L.topDeckY + 0.020 * S, -0.125 * S);
    clipBar.rotation.y = -0.16;
    animGroup.add(clipboard, clipBar);
  }

  addSocket('tabletop_center', animGroup, [0, L.topDeckY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (drawerTopOff) {
    addSocket('interior_socket', drawerTopOff, [0, 0, -L.drawerD * 0.45], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }
  if (drawerMidOff) {
    addSocket('slot_1', drawerMidOff, [0, 0, -L.drawerD * 0.45], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_cart_body',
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