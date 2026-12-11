// Asset: office_copier | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Floor-standing multifunction office copier with hinged ADF scanner lid, sliding paper tray, and optional side finisher.

export const meta = {
  id: 'office_copier',
  name: 'Office Multifunction Copier',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_lid', 'prismatic_drawer', 'office_equipment', 'customizable_colorway'],
  sceneTags: ['office', 'copier', 'printer', 'scanner', 'workstation', 'tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Scanner deck platen surface center for placing documents or flat props',
    top_stack: 'Top of the hinged ADF scanner lid for stacking folders or clipboards',
    interior_socket: 'Inside the top sliding paper cassette drawer for paper reams or pickups',
    output_tray: 'Recessed center output catch bay for printed document stacks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_office',
      options: ['arctic_office', 'graphite_pro', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayTiers: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arctic Office MFP',
      values: { colorway: 'arctic_office', accentColor: '', trayTiers: 3, hasSideFinisher: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Copier',
      values: { colorway: 'retro_beige', accentColor: '', trayTiers: 2, hasSideFinisher: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Graphite Print Center',
      values: { colorway: 'graphite_pro', accentColor: '', trayTiers: 4, hasSideFinisher: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Overtime Scan Mode',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', trayTiers: 3, hasSideFinisher: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Standalone Tower',
      values: { colorway: 'arctic_office', accentColor: '#FF9E2C', trayTiers: 4, hasSideFinisher: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'office_rolling_chair',
    'modular_office_desk',
    'paper_shredder_bin',
    'water_cooler_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_office', 'graphite_pro', 'retro_beige'], 'arctic_office');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayTiers = clampInt(options.trayTiers, 2, 4, 3);
  const hasSideFinisher = options.hasSideFinisher !== undefined ? Boolean(options.hasSideFinisher) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({ colorway, accentColor, trayTiers, hasSideFinisher, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    arctic_office: { shell: '#E7ECF2', trim: '#38414E', dark: '#242A33', metal: '#B8C4D0', paper: '#F7F5EE', accent: '#00E5FF', btnStart: '#2ECC71', btnStop: '#E74C3C' },
    graphite_pro:  { shell: '#47505E', trim: '#252B34', dark: '#1B2028', metal: '#A6B2C0', paper: '#F4F2EA', accent: '#38BDF8', btnStart: '#22C55E', btnStop: '#EF4444' },
    retro_beige:   { shell: '#DDD3BE', trim: '#6B6254', dark: '#3D372F', metal: '#A8A399', paper: '#FAF6E8', accent: '#FF9E2C', btnStart: '#3B8C5A', btnStop: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_office;
  const ledHex = resolveHex(accentColor, pal.accent);

  const casterH = 0.056 * S;
  const rCaster = 0.024 * S;
  const plinthH = 0.044 * S;
  const bodyW = 0.64 * S;
  const bodyD = 0.60 * S;
  const tierH = 0.120 * S;
  const lowerCabH = trayTiers * tierH + 0.040 * S;
  const lowerBaseY = casterH + plinthH;
  const lowerTopY = lowerBaseY + lowerCabH;
  const outputBayH = 0.165 * S;
  const outputBayTopY = lowerTopY + outputBayH;
  const scannerDeckH = 0.115 * S;
  const deckTopY = outputBayTopY + scannerDeckH;
  const adfBaseH = 0.048 * S;
  const adfTopH = 0.068 * S;
  const lidHingeY = deckTopY;
  const lidHingeZ = -bodyD * 0.5 + 0.026 * S;
  const drawerW = bodyW - 0.088 * S;
  const drawerH = tierH - 0.016 * S;
  const drawerD = bodyD - 0.090 * S;
  const drawerStroke = 0.28 * S;
  const finW = 0.26 * S;
  const finD = 0.48 * S;
  const finH = lowerCabH + outputBayH + 0.04 * S;
  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, casterH, rCaster, plinthH, bodyW, bodyD, tierH, trayTiers,
    lowerCabH, lowerBaseY, lowerTopY, outputBayH, outputBayTopY,
    scannerDeckH, deckTopY, adfBaseH, adfTopH, lidHingeY, lidHingeZ,
    drawerW, drawerH, drawerD, drawerStroke, finW, finD, finH, smooth
  });

  const matShell = makeMat('mat_copier_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_copier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.08
  });
  const matDark = makeMat('mat_copier_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.64, metalness: 0.06
  });
  const matRubber = makeMat('mat_copier_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matMetal = makeMat('mat_copier_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_copier_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_copier_glass', 'glass_clear', {
    color: '#9AD8F0', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
  });
  const matBtnStart = makeMat('mat_copier_btn_start', 'secondary_trim', {
    color: pal.btnStart, roughness: 0.30, metalness: 0.08
  });
  const matBtnStop = makeMat('mat_copier_btn_stop', 'secondary_trim', {
    color: pal.btnStop, roughness: 0.30, metalness: 0.08
  });
  const matLed = makeMat('mat_copier_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matUiScreen = makeCanvasDecal('mat_copier_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(14, 14, w - 28, 44);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('READY TO COPY · A4', 28, 44, w - 160);
    ctx2d.fillStyle = '#22C55E';
    ctx2d.beginPath();
    ctx2d.arc(w - 42, 36, 10, 0, Math.PI * 2);
    ctx2d.fill();

    const tiles = [
      { x: 18, y: 74, c: '#2563EB', t: 'COPY' },
      { x: 146, y: 74, c: '#0891B2', t: 'SCAN' },
      { x: 274, y: 74, c: '#4F46E5', t: 'PRINT' },
      { x: 402, y: 74, c: '#334155', t: 'FAX' }
    ];
    for (const tile of tiles) {
      ctx2d.fillStyle = tile.c;
      ctx2d.fillRect(tile.x, tile.y, 112, 82);
      ctx2d.fillStyle = '#F8FAFC';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(tile.t, tile.x + 18, tile.y + 48, 84);
    }

    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(18, 174, 310, 64);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TONER  C  M  Y  K', 32, 200, 280);
    const bars = ['#06B6D4', '#EC4899', '#EAB308', '#E2E8F0'];
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = bars[i];
      ctx2d.fillRect(34 + i * 68, 212, 52, 14);
    }

    ctx2d.fillStyle = '#0F766E';
    ctx2d.fillRect(346, 174, 148, 64);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('QTY 01', 362, 218, 120);
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.25,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.15
  });

  const matBadgeDecal = makeCanvasDecal('mat_copier_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.fillRect(8, 8, 14, h - 16);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PRO-4500 MFP', 34, 42, w - 48);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.20, transparent: false });

  const matRearPlate = makeCanvasDecal('mat_copier_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MODEL: MFP-4500', 20, 36, w - 40);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('AC 220-240V ~ 50/60Hz', 20, 68, w - 40);
    ctx2d.fillStyle = '#DC2626';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CAUTION: HOT FUSER', 20, 102, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_office;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_copier_shell) matByName.mat_copier_shell.color.set(p.shell);
    if (matByName.mat_copier_trim) matByName.mat_copier_trim.color.set(p.trim);
    if (matByName.mat_copier_dark) matByName.mat_copier_dark.color.set(p.dark);
    if (matByName.mat_copier_metal) matByName.mat_copier_metal.color.set(p.metal);
    if (matByName.mat_copier_paper) matByName.mat_copier_paper.color.set(p.paper);
    if (matByName.mat_copier_btn_start) matByName.mat_copier_btn_start.color.set(p.btnStart);
    if (matByName.mat_copier_btn_stop) matByName.mat_copier_btn_stop.color.set(p.btnStop);
    if (matByName.mat_copier_led) {
      matByName.mat_copier_led.color.set(gHex);
      setDayEmissive(matByName.mat_copier_led, gHex, 0.30);
      setNightEmissive(matByName.mat_copier_led, gHex, 1.45);
    }
    if (matByName.mat_copier_ui) {
      setDayEmissive(matByName.mat_copier_ui, '#38BDF8', 0.25);
      setNightEmissive(matByName.mat_copier_ui, '#38BDF8', 1.15);
    }
  });

  // 1. Base Plinth & 4 Heavy-Duty Casters
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, L.plinthH, L.bodyD - 0.024 * S, 0.012 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('copier_base_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const casterWheelGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rCaster * 0.85, -0.016 * S], [L.rCaster, -0.010 * S],
    [L.rCaster, 0.010 * S], [L.rCaster * 0.85, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.casterH - L.rCaster + 0.016 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.082 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.082 * S);
      const wheel = makeMesh(`copier_caster_wheel_${tag}`, casterWheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rCaster, cz);
      const fork = makeMesh(`copier_caster_fork_${tag}`, casterForkGeo, matMetal);
      fork.position.set(cx, L.rCaster + (L.casterH - L.rCaster) * 0.5 + 0.008 * S, cz);
      animGroup.add(wheel, fork);
    }
  }
  casterWheelGeo.dispose();
  casterForkGeo.dispose();

  // 2. Lower Paper Cassette Cabinet (recessed top tray bay + lower tray faces)
  const lowerBackH = L.lowerCabH;
  const lowerSideW = 0.044 * S;
  const lowerBackD = L.bodyD - L.drawerD + 0.016 * S;
  const cabBack = markNamedPart(makeMesh('copier_lower_back', makeRoundedBox(L.bodyW, lowerBackH, lowerBackD, 0.016 * S, 2, L.smooth), matShell));
  cabBack.position.set(0, L.lowerBaseY + lowerBackH * 0.5, -L.bodyD * 0.5 + lowerBackD * 0.5);
  animGroup.add(cabBack);

  const cabLowerSolidH = (L.trayTiers - 1) * L.tierH + 0.030 * S;
  const cabLowerCore = makeMesh('copier_lower_core', makeRoundedBox(L.bodyW - 0.016 * S, cabLowerSolidH, L.bodyD - 0.016 * S, 0.014 * S, 2, L.smooth), matShell);
  cabLowerCore.position.set(0, L.lowerBaseY + cabLowerSolidH * 0.5, 0);
  animGroup.add(cabLowerCore);

  for (const sx of [-1, 1]) {
    const sideWall = makeMesh(`copier_upper_bay_wall_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(lowerSideW, L.tierH + 0.022 * S, L.bodyD, 0.012 * S, 2, L.smooth), matShell);
    sideWall.position.set(sx * (L.bodyW * 0.5 - lowerSideW * 0.5), L.lowerTopY - (L.tierH + 0.022 * S) * 0.5, 0);
    animGroup.add(sideWall);
  }

  const cabTopCap = makeMesh('copier_lower_top_plate', makeRoundedBox(L.bodyW, 0.024 * S, L.bodyD, 0.010 * S, 2, L.smooth), matTrim);
  cabTopCap.position.set(0, L.lowerTopY - 0.012 * S, 0);
  animGroup.add(cabTopCap);

  // Static lower cassette tray fronts (tiers 1 .. trayTiers - 1)
  const lowerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH, 0.022 * S, 0.008 * S, 2, L.smooth));
  const pullGeo = makeRecessedPanel(0.14 * S, 0.032 * S, 0.018 * S, 0.008 * S, 0.012 * S, 0.004 * S);
  const tabGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  for (let ti = 0; ti < L.trayTiers - 1; ti++) {
    const ty = L.lowerBaseY + 0.022 * S + (ti + 0.5) * L.tierH;
    const face = makeMesh(`copier_tray_front_${ti + 2}`, lowerFaceGeo, matShell);
    face.position.set(0, ty, L.bodyD * 0.5 + 0.006 * S);
    const pull = makeMesh(`copier_tray_pull_${ti + 2}`, pullGeo, matTrim);
    pull.position.set(0, ty + 0.012 * S, L.bodyD * 0.5 + 0.016 * S);
    const tab = makeMesh(`copier_tray_tab_${ti + 2}`, tabGeo, matMetal);
    tab.position.set(-L.drawerW * 0.36, ty + 0.012 * S, L.bodyD * 0.5 + 0.018 * S);
    animGroup.add(face, pull, tab);
  }
  lowerFaceGeo.dispose();

  // Top Sliding Paper Cassette Tray (prismatic_slide)
  const topTrayY = L.lowerTopY - 0.024 * S - L.tierH * 0.5;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, topTrayY, L.bodyD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const trayBoxGeo = makeRecessedPanel(L.drawerW - 0.008 * S, L.drawerH - 0.012 * S, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' });
  const trayBox = markNamedPart(makeMesh('copier_tray1_box', trayBoxGeo, matTrim));
  trayBox.position.set(0, -0.004 * S, -L.drawerD * 0.5 - 0.004 * S);
  const trayFront = makeMesh('copier_tray1_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH, 0.024 * S, 0.008 * S, 2, L.smooth)), matShell);
  trayFront.position.set(0, 0, 0.006 * S);
  const trayPull = makeMesh('copier_tray1_pull', pullGeo, matTrim);
  trayPull.position.set(0, 0.012 * S, 0.016 * S);
  const trayTab = makeMesh('copier_tray1_tab', tabGeo, matMetal);
  trayTab.position.set(-L.drawerW * 0.36, 0.012 * S, 0.018 * S);
  const reamMesh = markNamedPart(makeMesh('copier_paper_ream', makeRoundedBox(L.drawerW - 0.072 * S, L.drawerH * 0.44, L.drawerD - 0.088 * S, 0.004 * S, 1, 2.8), matPaper));
  reamMesh.position.set(0, -0.012 * S, -L.drawerD * 0.5);
  const guideRail = makeMesh('copier_paper_guide', makeRoundedBox(0.018 * S, L.drawerH * 0.52, 0.090 * S, 0.004 * S, 1, 2.6), matLed, false);
  guideRail.position.set(L.drawerW * 0.5 - 0.036 * S, -0.004 * S, -L.drawerD * 0.42);
  drawerOff.add(trayBox, trayFront, trayPull, trayTab, reamMesh, guideRail);
  trayBoxGeo.dispose();
  pullGeo.dispose();
  tabGeo.dispose();

  // Right-side (-X) Bypass Multi-Purpose Fold-Out Tray & Cooling Grille
  const bypassBracket = makeMesh('copier_bypass_tray', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.19 * S, 0.34 * S, 0.008 * S, 2, L.smooth)), matShell);
  bypassBracket.position.set(-L.bodyW * 0.5 - 0.010 * S, L.lowerTopY - 0.08 * S, 0.02 * S);
  bypassBracket.rotation.z = 0.08;
  const bypassLip = makeMesh('copier_bypass_lip', makeRoundedBox(0.022 * S, 0.026 * S, 0.24 * S, 0.006 * S, 1, 2.6), matTrim);
  bypassLip.position.set(-L.bodyW * 0.5 - 0.022 * S, L.lowerTopY + 0.002 * S, 0.02 * S);
  animGroup.add(bypassBracket, bypassLip);

  // 3. Iconic Open C-Shaped Output Catch Bay (lowerTopY -> outputBayTopY)
  const spineWall = markNamedPart(makeMesh('copier_output_spine', makeRoundedBox(L.bodyW - 0.012 * S, L.outputBayH + 0.024 * S, 0.16 * S, 0.014 * S, 2, L.smooth), matTrim));
  spineWall.position.set(0, L.lowerTopY + L.outputBayH * 0.5, -L.bodyD * 0.5 + 0.085 * S);
  const rightColumn = makeMesh('copier_output_pillar_r', makeRoundedBox(0.14 * S, L.outputBayH + 0.024 * S, L.bodyD - 0.030 * S, 0.014 * S, 2, L.smooth), matShell);
  rightColumn.position.set(-L.bodyW * 0.5 + 0.072 * S, L.lowerTopY + L.outputBayH * 0.5, 0);
  const leftRearPost = makeMesh('copier_output_pillar_l', makeRoundedBox(0.085 * S, L.outputBayH + 0.024 * S, 0.22 * S, 0.012 * S, 2, L.smooth), matShell);
  leftRearPost.position.set(L.bodyW * 0.5 - 0.044 * S, L.lowerTopY + L.outputBayH * 0.5, -L.bodyD * 0.5 + 0.115 * S);
  animGroup.add(spineWall, rightColumn, leftRearPost);

  const outputRamp = makeMesh('copier_output_ramp', makeRoundedBox(L.bodyW * 0.64, 0.018 * S, L.bodyD * 0.62, 0.006 * S, 1, 2.6), matDark);
  outputRamp.position.set(0.055 * S, L.lowerTopY + 0.028 * S, 0.04 * S);
  outputRamp.rotation.z = -0.10;
  const outputPaper = markNamedPart(makeMesh('copier_output_sheets', makeRoundedBox(0.28 * S, 0.014 * S, 0.22 * S, 0.003 * S, 1, 2.8), matPaper));
  outputPaper.position.set(0.045 * S, L.lowerTopY + 0.044 * S, 0.05 * S);
  outputPaper.rotation.set(0, 0.05, -0.10);
  const exitRoller = makeMesh('copier_exit_roller', makeLatheProfile([[0, -0.11 * S], [0.013 * S, -0.11 * S], [0.013 * S, 0.11 * S], [0, 0.11 * S]], 10), matRubber);
  exitRoller.rotation.x = Math.PI * 0.5;
  exitRoller.position.set(-L.bodyW * 0.5 + 0.155 * S, L.lowerTopY + 0.068 * S, 0.05 * S);
  animGroup.add(outputRamp, outputPaper, exitRoller);

  // 4. Upper Scanner Deck (upAxis: '+y' true recessed platen cavity)
  const deckGeo = makeRecessedPanel(L.bodyW + 0.016 * S, L.scannerDeckH, L.bodyD + 0.012 * S, 0.056 * S, 0.026 * S, 0.014 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('copier_scanner_deck', deckGeo, matShell));
  deckMesh.position.set(0, L.outputBayTopY + L.scannerDeckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const scanBed = makeMesh('copier_scan_bed', makeRoundedBox(L.bodyW - 0.115 * S, 0.008 * S, L.bodyD - 0.115 * S, 0.003 * S, 1, 2.8), matDark);
  scanBed.position.set(0, L.deckTopY - 0.022 * S, 0);
  const scanBar = markNamedPart(makeMesh('copier_scan_lamp_bar', makeRoundedBox(0.022 * S, 0.010 * S, L.bodyD - 0.135 * S, 0.004 * S, 1, 2.6), matLed, false));
  scanBar.position.set(-0.08 * S, L.deckTopY - 0.014 * S, 0);
  const platenGlass = markNamedPart(makeMesh('copier_platen_glass', makeRoundedBox(L.bodyW - 0.108 * S, 0.006 * S, L.bodyD - 0.108 * S, 0.002 * S, 1, 3.0), matGlass, false));
  platenGlass.position.set(0, L.deckTopY - 0.006 * S, 0);
  const statusStrip = makeMesh('copier_status_led_strip', makeRoundedBox(0.18 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.8), matLed, false);
  statusStrip.position.set(0.12 * S, L.outputBayTopY + 0.026 * S, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(scanBed, scanBar, platenGlass, statusStrip);

  mountSurfaceDecal('copier_front_badge', deckMesh, matBadgeDecal, [0.16 * S, 0.038 * S], {
    face: '+z',
    offsetUV: [0.16 * S, 0.018 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Front-Right Articulated Control Panel Pod (clears lid sweep completely)
  const ctrlGroup = markNamedPart(makeGroup('copier_control_panel'));
  ctrlGroup.position.set(-0.14 * S, L.outputBayTopY + L.scannerDeckH * 0.72, L.bodyD * 0.5 + 0.068 * S);
  ctrlGroup.rotation.x = -0.46;
  animGroup.add(ctrlGroup);

  makeStrutBetween('copier_ctrl_neck',
    [-0.14 * S, L.outputBayTopY + L.scannerDeckH * 0.54, L.bodyD * 0.5 - 0.010 * S],
    [-0.14 * S, L.outputBayTopY + L.scannerDeckH * 0.68, L.bodyD * 0.5 + 0.058 * S],
    0.022 * S, matTrim, { parent: animGroup, embed: 0.015 * S }
  );

  const ctrlW = 0.28 * S;
  const ctrlH = 0.135 * S;
  const ctrlD = 0.032 * S;
  const ctrlHousing = makeMesh('copier_ctrl_housing', bakeConvexEdgeHighlight(makeRoundedBox(ctrlW, ctrlH, ctrlD, 0.010 * S, 2, L.smooth)), matTrim);
  ctrlGroup.add(ctrlHousing);

  const screenBezel = makeMesh('copier_screen_bezel', makeRecessedPanel(0.165 * S, 0.098 * S, 0.014 * S, 0.008 * S, 0.008 * S, 0.003 * S), matDark);
  screenBezel.position.set(-0.038 * S, 0.002 * S, ctrlD * 0.5 + 0.002 * S);
  ctrlGroup.add(screenBezel);

  mountSurfaceDecal('copier_ui_screen', screenBezel, matUiScreen, [0.145 * S, 0.078 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.006 * S,
    surfaceOffset: 0.0025 * S,
    parent: ctrlGroup
  });

  const rStartBtn = 0.016 * S;
  const startBtnGeo = makeLatheProfile([[0, 0], [rStartBtn, 0], [rStartBtn, 0.010 * S], [rStartBtn * 0.85, 0.014 * S], [0, 0.014 * S]], 12);
  const startBtn = makeMesh('copier_btn_start', startBtnGeo, matBtnStart);
  startBtn.rotation.x = Math.PI * 0.5;
  startBtn.position.set(0.092 * S, -0.026 * S, ctrlD * 0.5);
  const stopBtnGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0, 0.012 * S]], 10);
  const stopBtn = makeMesh('copier_btn_stop', stopBtnGeo, matBtnStop);
  stopBtn.rotation.x = Math.PI * 0.5;
  stopBtn.position.set(0.092 * S, 0.014 * S, ctrlD * 0.5);
  const keypadBlock = makeMesh('copier_keypad_block', makeRoundedBox(0.044 * S, 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.6), matMetal);
  keypadBlock.position.set(0.056 * S, 0.006 * S, ctrlD * 0.5 + 0.003 * S);
  ctrlGroup.add(startBtn, stopBtn, keypadBlock);
  startBtnGeo.dispose();
  stopBtnGeo.dispose();

  // 6. Hinged ADF Scanner Lid (Zeroed Rest Pose + makeOffsetGroup preview)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`copier_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * (L.bodyW * 0.34), 0.004 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidCenterZ = L.bodyD * 0.5 - 0.026 * S;
  const lidSlab = markNamedPart(makeMesh('copier_lid_base', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.008 * S, L.adfBaseH, L.bodyD, 0.014 * S, 2, L.smooth)), matShell));
  lidSlab.position.set(0, L.adfBaseH * 0.5, lidCenterZ);
  const lidFoam = makeMesh('copier_lid_foam_pad', makeRoundedBox(L.bodyW - 0.12 * S, 0.008 * S, L.bodyD - 0.12 * S, 0.003 * S, 1, 2.8), matPaper);
  lidFoam.position.set(0, 0.003 * S, lidCenterZ);
  const lidHandle = makeMesh('copier_lid_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matTrim);
  lidHandle.position.set(0, L.adfBaseH * 0.45, L.bodyD - 0.016 * S);
  lidOffset.add(lidSlab, lidFoam, lidHandle);

  // Automatic Document Feeder (ADF) Asymmetric Top Module
  const adfHousing = markNamedPart(makeMesh('copier_adf_feeder', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.42, L.adfTopH, L.bodyD * 0.78, 0.018 * S, 2, L.smooth)), matShell));
  adfHousing.position.set(L.bodyW * 0.24, L.adfBaseH + L.adfTopH * 0.5 - 0.006 * S, lidCenterZ - 0.01 * S);
  const adfTrimCap = makeMesh('copier_adf_trim', makeRoundedBox(L.bodyW * 0.36, 0.014 * S, L.bodyD * 0.68, 0.006 * S, 1, 2.6), matTrim);
  adfTrimCap.position.set(L.bodyW * 0.24, L.adfBaseH + L.adfTopH - 0.004 * S, lidCenterZ - 0.01 * S);
  const adfInputTray = makeMesh('copier_adf_input_tray', makeRoundedBox(L.bodyW * 0.48, 0.014 * S, L.bodyD * 0.64, 0.005 * S, 1, 2.6), matShell);
  adfInputTray.position.set(-L.bodyW * 0.14, L.adfBaseH + 0.036 * S, lidCenterZ - 0.01 * S);
  adfInputTray.rotation.z = -0.14;
  const adfDocs = makeMesh('copier_adf_documents', makeRoundedBox(0.24 * S, 0.010 * S, 0.28 * S, 0.002 * S, 1, 2.8), matPaper);
  adfDocs.position.set(-L.bodyW * 0.12, L.adfBaseH + 0.048 * S, lidCenterZ - 0.01 * S);
  adfDocs.rotation.z = -0.14;
  lidOffset.add(adfHousing, adfTrimCap, adfInputTray, adfDocs);

  for (const sz of [-1, 1]) {
    const guide = makeMesh(`copier_adf_guide_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.18 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.6), matTrim);
    guide.position.set(-L.bodyW * 0.14, L.adfBaseH + 0.046 * S, lidCenterZ - 0.01 * S + sz * 0.155 * S);
    guide.rotation.z = -0.14;
    lidOffset.add(guide);
  }

  // 7. Back 3/4 Detail (-Z Service Panel, Cooling Louvers & AC Power Inlet)
  const rearDoor = markNamedPart(makeMesh('copier_rear_service_panel', makeRecessedPanel(L.bodyW * 0.72, L.lowerCabH * 0.68, 0.024 * S, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }), matTrim));
  rearDoor.position.set(0, L.lowerBaseY + L.lowerCabH * 0.46, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearDoor);

  const louverGeo = makeRoundedBox(0.22 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.6);
  for (let li = 0; li < 4; li++) {
    const slat = makeMesh(`copier_rear_louver_${li + 1}`, louverGeo, matDark);
    slat.position.set(0.12 * S, L.lowerTopY + 0.036 * S + li * 0.026 * S, -L.bodyD * 0.5 - 0.006 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const powerBox = makeMesh('copier_power_inlet', makeRoundedBox(0.072 * S, 0.064 * S, 0.026 * S, 0.006 * S, 1, 2.6), matDark);
  powerBox.position.set(-L.bodyW * 0.30, L.lowerBaseY + 0.08 * S, -L.bodyD * 0.5 - 0.008 * S);
  const netPort = makeMesh('copier_network_port', makeRoundedBox(0.056 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.6), matMetal);
  netPort.position.set(-L.bodyW * 0.30, L.lowerTopY + 0.06 * S, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(powerBox, netPort);

  mountSurfaceDecal('copier_rear_spec_plate', rearDoor, matRearPlate, [0.16 * S, 0.08 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 8. Optional Left-Side Sorter / Stapler Finisher Unit (+X side)
  let finisherGroup = null;
  if (hasSideFinisher) {
    finisherGroup = markNamedPart(makeGroup('copier_side_finisher'));
    const finX = L.bodyW * 0.5 + L.finW * 0.5 + 0.018 * S;
    animGroup.add(finisherGroup);

    const finBridge = makeMesh('copier_finisher_bridge', makeRoundedBox(0.11 * S, 0.075 * S, 0.34 * S, 0.010 * S, 2, L.smooth), matTrim);
    finBridge.position.set(L.bodyW * 0.5 + 0.016 * S, L.lowerTopY + 0.058 * S, 0);
    finisherGroup.add(finBridge);

    const finBody = makeMesh('copier_finisher_tower', bakeConvexEdgeHighlight(makeRoundedBox(L.finW, L.finH, L.finD, 0.016 * S, 2, L.smooth)), matShell);
    finBody.position.set(finX, L.casterH + L.finH * 0.5, 0);
    finisherGroup.add(finBody);

    const finDoor = makeMesh('copier_finisher_door', makeRecessedPanel(L.finW - 0.044 * S, L.finH * 0.62, 0.018 * S, 0.016 * S, 0.008 * S, 0.005 * S), matShell);
    finDoor.position.set(finX, L.casterH + L.finH * 0.42, L.finD * 0.5 + 0.004 * S);
    const finTopAccent = makeMesh('copier_finisher_cap', makeRoundedBox(L.finW + 0.010 * S, 0.026 * S, L.finD + 0.010 * S, 0.008 * S, 2, L.smooth), matTrim);
    finTopAccent.position.set(finX, L.casterH + L.finH + 0.008 * S, 0);
    finisherGroup.add(finDoor, finTopAccent);

    const finTrayGeo = makeBeveledExtrude(
      [[0, 0], [0.22 * S, 0.042 * S], [0.22 * S, 0.056 * S], [0, 0.016 * S]],
      0.34 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    );
    for (let fi = 0; fi < 2; fi++) {
      const fTray = makeMesh(`copier_finisher_tray_${fi + 1}`, finTrayGeo, matMetal);
      fTray.position.set(finX + L.finW * 0.5 - 0.012 * S, L.lowerTopY - 0.04 * S + fi * 0.145 * S, 0);
      finisherGroup.add(fTray);
    }
    finTrayGeo.dispose();

    const finFootGeo = makeRoundedBox(0.048 * S, L.casterH + 0.012 * S, 0.048 * S, 0.008 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
      const fFoot = makeMesh(`copier_finisher_foot_${sz > 0 ? 'f' : 'b'}`, finFootGeo, matDark);
      fFoot.position.set(finX, (L.casterH + 0.012 * S) * 0.5, sz * (L.finD * 0.5 - 0.068 * S));
      finisherGroup.add(fFoot);
    }
    finFootGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.adfBaseH + L.adfTopH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0.008 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('output_tray', animGroup, [0.045 * S, L.lowerTopY + 0.055 * S, 0.05 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_copier_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (finisherGroup) {
    addAutoCollider(finisherGroup, {
      name: 'col_copier_finisher',
      type: 'box',
      parentNode: finisherGroup,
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