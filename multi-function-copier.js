// Asset: multi_function_copier | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Standing office multi-function copier with hinged ADF scanner lid, sliding paper cassette,
// recessed output catch bay, tilting touchscreen console, and optional side stapler finisher.

export const meta = {
  id: 'multi_function_copier',
  name: 'Multi-Function Copier',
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
  affordances: [
    'placeable_floor',
    'openable_lid',
    'openable_drawer',
    'office_equipment',
    'customizable_colorway'
  ],
  sceneTags: ['office', 'copier', 'printer', 'scanner', 'workstation', 'tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Scanner glass platen center for documents, books, or calibration cards',
    top_stack: 'Top of the articulated ADF scanner lid for stacking folders or paper reams',
    interior_socket: 'Inside the sliding top paper cassette tray for paper stacks or small props'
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
    trayCount: {
      type: 'integer',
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
      label: 'Arctic Pro MFP',
      values: {
        colorway: 'arctic_office',
        accentColor: '',
        trayCount: 3,
        hasSideFinisher: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact 2-Tray Copier',
      values: {
        colorway: 'retro_beige',
        accentColor: '',
        trayCount: 2,
        hasSideFinisher: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Enterprise 4-Tray Print Hub',
      values: {
        colorway: 'graphite_pro',
        accentColor: '',
        trayCount: 4,
        hasSideFinisher: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night Standby Copier',
      values: {
        colorway: 'graphite_pro',
        accentColor: '#00E5FF',
        trayCount: 3,
        hasSideFinisher: false,
        openAmount: 0.3,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall 4-Tray Narrow Unit',
      values: {
        colorway: 'arctic_office',
        accentColor: '#3B8C5A',
        trayCount: 4,
        hasSideFinisher: false,
        openAmount: 0.2,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'standing_ergonomic_desk',
    'office_paper_shredder',
    'mesh_task_chair',
    'conference_display_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_office', 'graphite_pro', 'retro_beige'], 'arctic_office');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayCount = clampInt(options.trayCount, 2, 4, 3);
  const hasSideFinisher = options.hasSideFinisher !== undefined ? Boolean(options.hasSideFinisher) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayCount, hasSideFinisher, openAmount, nightMode, scale: S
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
    arctic_office: {
      body: '#EAEFF5',
      trim: '#363E4A',
      panel: '#C9D3DF',
      metal: '#B8C4D0',
      rubber: '#282D35',
      paper: '#FBFBF8',
      guide: '#2F6FD6',
      glow: '#00E5FF',
      startBtn: '#3FB950'
    },
    graphite_pro: {
      body: '#4A525F',
      trim: '#252A33',
      panel: '#626C7C',
      metal: '#C2CDD8',
      rubber: '#1E2229',
      paper: '#F8F9FA',
      guide: '#FF9E2C',
      glow: '#00E5FF',
      startBtn: '#3FB950'
    },
    retro_beige: {
      body: '#DFD4BE',
      trim: '#5A5349',
      panel: '#C5B89E',
      metal: '#AEB6BF',
      rubber: '#34302B',
      paper: '#FFFDF5',
      guide: '#C93B4B',
      glow: '#FF9E2C',
      startBtn: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_office;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.45);
  const bodyW = 0.64 * S;
  const bodyD = 0.62 * S;
  const casterH = 0.052 * S;
  const rCaster = 0.022 * S;
  const plinthH = 0.036 * S;
  const trayH = 0.125 * S;
  const trayBayH = trayCount * trayH + 0.032 * S;
  const pedestalBotY = casterH + plinthH;
  const pedestalTopY = pedestalBotY + trayBayH;
  const outputBayH = 0.165 * S;
  const outputTopY = pedestalTopY + outputBayH;
  const scannerH = 0.095 * S;
  const platenY = outputTopY + scannerH;
  const lidBaseH = 0.042 * S;
  const adfH = 0.068 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.036 * S;
  const drawerW = bodyW - 0.096 * S;
  const drawerH = trayH - 0.018 * S;
  const drawerD = bodyD - 0.11 * S;
  const drawerStroke = 0.28 * S;
  const topTrayY = pedestalTopY - 0.016 * S - trayH * 0.5;
  const finisherW = 0.25 * S;
  const finisherH = pedestalTopY + outputBayH * 0.92 - casterH;
  const finisherD = bodyD * 0.84;

  const L = strictLayout({
    S, smooth, bodyW, bodyD, casterH, rCaster, plinthH,
    trayCount, trayH, trayBayH, pedestalBotY, pedestalTopY,
    outputBayH, outputTopY, scannerH, platenY,
    lidBaseH, adfH, lidHingeZ,
    drawerW, drawerH, drawerD, drawerStroke, topTrayY,
    finisherW, finisherH, finisherD,
    hasSideFinisher: hasSideFinisher ? 1 : 0
  });

  const matBody = makeMat('mat_copier_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_copier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.06, microKind: 'rubber'
  });
  const matPanel = makeMat('mat_copier_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.48, metalness: 0.05, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_copier_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_copier_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_copier_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matGuide = makeMat('mat_copier_guide', 'cloth_accent', {
    color: pal.guide, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_copier_glass', 'glass_clear', {
    color: '#9BD9F2', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_copier_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStartBtn = makeMat('mat_copier_start_btn', 'emissive_core', {
    color: pal.startBtn, roughness: 0.22, metalness: 0.05,
    emissive: pal.startBtn, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: pal.startBtn, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.startBtn, nightEmissiveIntensity: 1.15
  });

  const matScreenDecal = makeCanvasDecal('mat_copier_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1A2B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B2D47';
    ctx2d.fillRect(14, 14, w - 28, 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('READY  |  A4  100%', 26, 47, w - 52);

    const tiles = [
      { label: 'COPY', col: '#2F6FD6', x: 20, y: 80 },
      { label: 'SCAN', col: '#3B8C5A', x: 184, y: 80 },
      { label: 'PRINT', col: '#D4A24C', x: 348, y: 80 }
    ];
    for (const t of tiles) {
      ctx2d.fillStyle = t.col;
      ctx2d.fillRect(t.x, t.y, 144, 112);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText(t.label, t.x + 22, t.y + 66, 100);
    }

    ctx2d.fillStyle = '#1E314D';
    ctx2d.fillRect(20, 210, w - 40, 88);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TONER  C  M  Y  K', 34, 244, 240);
    const toners = ['#00C8FF', '#FF3B6B', '#FFCA3A', '#CBD5E1'];
    toners.forEach((hex, idx) => {
      const bx = 34 + idx * 112;
      ctx2d.fillStyle = '#0B1320';
      ctx2d.fillRect(bx, 258, 92, 20);
      ctx2d.fillStyle = hex;
      ctx2d.fillRect(bx + 2, 260, 74 - idx * 8, 16);
    });
  }, {
    width: 512, height: 320, roughness: 0.16, metalness: 0.08,
    transparent: false,
    emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.95 : 0.24,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.24,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
  });

  const matBadgeDecal = makeCanvasDecal('mat_copier_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('MFP-9000 PRO', 20, 58, w - 40);
  }, { width: 256, height: 84, roughness: 0.30, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_office;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_copier_body) matByName.mat_copier_body.color.set(p.body);
    if (matByName.mat_copier_trim) matByName.mat_copier_trim.color.set(p.trim);
    if (matByName.mat_copier_panel) matByName.mat_copier_panel.color.set(p.panel);
    if (matByName.mat_copier_metal) matByName.mat_copier_metal.color.set(p.metal);
    if (matByName.mat_copier_rubber) matByName.mat_copier_rubber.color.set(p.rubber);
    if (matByName.mat_copier_paper) matByName.mat_copier_paper.color.set(p.paper);
    if (matByName.mat_copier_guide) matByName.mat_copier_guide.color.set(p.guide);
    if (matByName.mat_copier_glow) {
      matByName.mat_copier_glow.color.set(gHex);
      setDayEmissive(matByName.mat_copier_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_copier_glow, gHex, 1.45);
    }
    if (matByName.mat_copier_start_btn) {
      matByName.mat_copier_start_btn.color.set(p.startBtn);
      setDayEmissive(matByName.mat_copier_start_btn, p.startBtn, 0.22);
      setNightEmissive(matByName.mat_copier_start_btn, p.startBtn, 1.15);
    }
    if (matByName.mat_copier_screen_decal) {
      setDayEmissive(matByName.mat_copier_screen_decal, '#38BDF8', 0.24);
      setNightEmissive(matByName.mat_copier_screen_decal, '#38BDF8', 0.95);
    }
  });

  // 1. Base Plinth & Industrial Caster Wheels
  const plinthMesh = markNamedPart(makeMesh(
    'copier_base_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.02 * S, L.plinthH, L.bodyD - 0.02 * S, 0.010 * S, 2, L.smooth)),
    matTrim
  ));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const wheelGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rCaster * 0.85, -0.015 * S], [L.rCaster, -0.010 * S],
    [L.rCaster, 0.010 * S], [L.rCaster * 0.85, 0.015 * S], [0, 0.015 * S]
  ], 12);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const forkGeo = makeRoundedBox(0.044 * S, L.casterH - L.rCaster + 0.016 * S, 0.048 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.075 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.075 * S);
      const wheel = makeMesh(`copier_caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.position.set(cx, L.rCaster, cz);
      const fork = makeMesh(`copier_caster_fork_${tag}`, forkGeo, matMetal);
      fork.position.set(cx, L.rCaster + (L.casterH - L.rCaster + 0.016 * S) * 0.5, cz);
      animGroup.add(wheel, fork);
    }
  }
  wheelGeo.dispose();
  forkGeo.dispose();

  // 2. Lower Paper-Tray Pedestal Cabinet & Paper Cassettes
  const pedGeo = makeRoundedBox(L.bodyW, L.trayBayH + 0.012 * S, L.bodyD, 0.018 * S, 2, L.smooth);
  const pedMesh = markNamedPart(makeMesh('copier_pedestal_cabinet', pedGeo, matBody));
  pedMesh.position.set(0, L.pedestalBotY + L.trayBayH * 0.5 - 0.004 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Recessed front tray bay aperture so sliding top cassette opens cleanly from a real recess
  const trayBayRecessGeo = makeRecessedPanel(
    L.drawerW + 0.018 * S, L.trayBayH - 0.016 * S, 0.045 * S,
    0.014 * S, 0.032 * S, 0.006 * S, { upAxis: '+z' }
  );
  const trayBayRecess = makeMesh('copier_tray_bay_frame', trayBayRecessGeo, matTrim);
  trayBayRecess.position.set(0, L.pedestalBotY + L.trayBayH * 0.5, L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(trayBayRecess);
  trayBayRecessGeo.dispose();

  // Articulated Top Paper Cassette (Drawer 1: prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_tray_1_pivot', animGroup,
    [0, L.topTrayY, L.bodyD * 0.5 - 0.012 * S],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_1_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const cassetteBoxGeo = makeRecessedPanel(
    L.drawerW, L.drawerH, L.drawerD,
    0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }
  );
  const cassetteBox = markNamedPart(makeMesh('copier_tray_1_box', cassetteBoxGeo, matPanel));
  cassetteBox.position.set(0, 0, -L.drawerD * 0.5);
  cassetteBoxGeo.dispose();

  const cassetteFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.drawerW + 0.012 * S, L.drawerH + 0.006 * S, 0.026 * S, 0.008 * S, 2, L.smooth
  ));
  const cassetteFront = markNamedPart(makeMesh('copier_tray_1_front', cassetteFrontGeo, matBody));
  cassetteFront.position.set(0, 0, 0.014 * S);
  cassetteFrontGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.024 * S, 0.022 * S, 0.007 * S, 1, 2.5));
  const tray1Handle = makeMesh('copier_tray_1_handle', handleGeo, matTrim);
  tray1Handle.position.set(0, 0.012 * S, 0.028 * S);

  const paperStackGeo = makeRoundedBox(L.drawerW - 0.065 * S, L.drawerH * 0.52, L.drawerD - 0.075 * S, 0.004 * S, 1, 2.6);
  const tray1Paper = makeMesh('copier_tray_1_paper', paperStackGeo, matPaper);
  tray1Paper.position.set(0, -0.004 * S, -L.drawerD * 0.5);
  paperStackGeo.dispose();

  const levelGaugeGeo = makeRoundedBox(0.016 * S, L.drawerH * 0.44, 0.008 * S, 0.003 * S, 1, 2.4);
  const tray1Gauge = makeMesh('copier_tray_1_gauge', levelGaugeGeo, matGuide);
  tray1Gauge.position.set(-L.drawerW * 0.36, 0, 0.028 * S);
  drawerOff.add(cassetteBox, cassetteFront, tray1Handle, tray1Paper, tray1Gauge);

  // Lower Paper Cassettes (2..trayCount)
  const lowerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.drawerW + 0.010 * S, L.drawerH + 0.004 * S, 0.024 * S, 0.008 * S, 2, L.smooth
  ));
  for (let i = 1; i < L.trayCount; i++) {
    const ty = L.topTrayY - i * L.trayH;
    const tFront = makeMesh(`copier_tray_${i + 1}_front`, lowerFrontGeo, matBody);
    tFront.position.set(0, ty, L.bodyD * 0.5 + 0.001 * S);
    const tHandle = makeMesh(`copier_tray_${i + 1}_handle`, handleGeo, matTrim);
    tHandle.position.set(0, ty + 0.012 * S, L.bodyD * 0.5 + 0.015 * S);
    const tGauge = makeMesh(`copier_tray_${i + 1}_gauge`, levelGaugeGeo, matGuide);
    tGauge.position.set(-L.drawerW * 0.36, ty, L.bodyD * 0.5 + 0.015 * S);
    animGroup.add(tFront, tHandle, tGauge);
  }
  lowerFrontGeo.dispose();
  handleGeo.dispose();
  levelGaugeGeo.dispose();

  // 3. Central Recessed Output Catch Bay & Printed Paper Stack
  const spineD = 0.17 * S;
  const rearSpine = markNamedPart(makeMesh(
    'copier_rear_spine',
    makeRoundedBox(L.bodyW - 0.016 * S, L.outputBayH + 0.024 * S, spineD, 0.014 * S, 2, L.smooth),
    matBody
  ));
  rearSpine.position.set(0, L.pedestalTopY + L.outputBayH * 0.5, -L.bodyD * 0.5 + spineD * 0.5);
  animGroup.add(rearSpine);

  const pillarW = 0.095 * S;
  const pillarD = L.bodyD - spineD - 0.09 * S;
  const pillarGeo = makeRoundedBox(pillarW, L.outputBayH + 0.024 * S, pillarD, 0.012 * S, 2, L.smooth);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pillar = makeMesh(`copier_bay_pillar_${tag}`, pillarGeo, matTrim);
    pillar.position.set(sgn * (L.bodyW * 0.5 - pillarW * 0.5 - 0.008 * S), L.pedestalTopY + L.outputBayH * 0.5, -L.bodyD * 0.5 + spineD + pillarD * 0.5 - 0.012 * S);
    animGroup.add(pillar);
  }
  pillarGeo.dispose();

  const catchTray = makeMesh(
    'copier_output_catch_tray',
    makeRoundedBox(L.bodyW - pillarW * 2 - 0.04 * S, 0.014 * S, L.bodyD - spineD - 0.04 * S, 0.005 * S, 1, 2.5),
    matTrim
  );
  catchTray.position.set(0, L.pedestalTopY + 0.012 * S, 0.055 * S);
  catchTray.rotation.x = -0.055;
  animGroup.add(catchTray);

  const outPaperGeo = makeRoundedBox(0.24 * S, 0.018 * S, 0.30 * S, 0.003 * S, 1, 2.5);
  const outPaper = makeMesh('copier_output_paper_stack', outPaperGeo, matPaper);
  outPaper.position.set(-0.02 * S, L.pedestalTopY + 0.028 * S, 0.075 * S);
  outPaper.rotation.set(-0.055, 0.05, 0);
  animGroup.add(outPaper);
  outPaperGeo.dispose();

  const bayLed = makeMesh(
    'copier_output_bay_led',
    makeRoundedBox(L.bodyW * 0.44, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4),
    matGlow,
    false
  );
  bayLed.position.set(0, L.outputTopY - 0.008 * S, 0.04 * S);
  animGroup.add(bayLed);

  // 4. Upper Scanner Deck with Recessed Optical Platen Cavity
  const scannerDeckGeo = makeRecessedPanel(
    L.bodyW, L.scannerH, L.bodyD,
    0.054 * S, 0.036 * S, 0.014 * S, { upAxis: '+y' }
  );
  const scannerDeck = markNamedPart(makeMesh('copier_scanner_deck', scannerDeckGeo, matBody));
  scannerDeck.position.set(0, L.outputTopY + L.scannerH * 0.5, 0);
  animGroup.add(scannerDeck);
  scannerDeckGeo.dispose();

  const platenInnerW = L.bodyW - 0.118 * S;
  const platenInnerD = L.bodyD - 0.118 * S;
  const platenFloor = makeMesh(
    'copier_platen_cavity_floor',
    makeRoundedBox(platenInnerW, 0.008 * S, platenInnerD, 0.002 * S, 1, 2.4),
    matRubber
  );
  platenFloor.position.set(0, L.platenY - 0.030 * S, 0);
  animGroup.add(platenFloor);

  const ccdBar = makeMesh(
    'copier_scanner_ccd_bar',
    makeRoundedBox(0.036 * S, 0.018 * S, platenInnerD - 0.024 * S, 0.005 * S, 1, 2.4),
    matMetal
  );
  ccdBar.position.set(-platenInnerW * 0.24, L.platenY - 0.018 * S, 0);
  const ccdLamp = makeMesh(
    'copier_scanner_lamp_bar',
    makeRoundedBox(0.014 * S, 0.009 * S, platenInnerD - 0.040 * S, 0.003 * S, 1, 2.4),
    matGlow,
    false
  );
  ccdLamp.position.set(-platenInnerW * 0.24, L.platenY - 0.007 * S, 0);
  animGroup.add(ccdBar, ccdLamp);

  const platenGlass = markNamedPart(makeMesh(
    'copier_platen_glass',
    makeRoundedBox(platenInnerW - 0.006 * S, 0.006 * S, platenInnerD - 0.006 * S, 0.002 * S, 1, 2.6),
    matGlass,
    false
  ));
  platenGlass.position.set(0, L.platenY - 0.003 * S, 0);
  animGroup.add(platenGlass);

  // Front Scanner Fascia Status LED Bar & Model Badge Decal
  const frontStatusStrip = makeMesh(
    'copier_front_status_led',
    makeRoundedBox(0.14 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4),
    matGlow,
    false
  );
  frontStatusStrip.position.set(L.bodyW * 0.28, L.outputTopY + L.scannerH * 0.56, L.bodyD * 0.5 + 0.003 * S);
  animGroup.add(frontStatusStrip);

  const badgePlate = makeMesh(
    'copier_front_badge_plate',
    makeRoundedBox(0.16 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.5),
    matTrim
  );
  badgePlate.position.set(L.bodyW * 0.28, L.outputTopY + L.scannerH * 0.28, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(badgePlate);
  mountSurfaceDecal('copier_front_badge_decal', badgePlate, matBadgeDecal, [0.146 * S, 0.040 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 5. Articulated Tilting Touchscreen Control Console (Front-Right -X, +Z)
  const panelX = -L.bodyW * 0.21;
  const panelY = L.platenY - 0.014 * S;
  const panelZ = L.bodyD * 0.5 + 0.036 * S;
  makeStrutBetween(
    'copier_panel_neck_arm',
    [panelX, panelY - 0.012 * S, L.bodyD * 0.5 - 0.015 * S],
    [panelX, panelY, panelZ],
    0.018 * S,
    matTrim,
    { parent: animGroup, embed: 0.015 * S }
  );

  const panelPivot = markNamedPart(mountPivotAtLocal(
    'panel_tilt_pivot', animGroup,
    [panelX, panelY, panelZ],
    {
      role: 'panel_tilt',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 15] }
    }
  ));
  const panelOff = makeOffsetGroup(panelPivot, 'panel_tilt_offset', { rot: [-0.42, 0, 0] });

  const consoleW = 0.27 * S;
  const consoleH = 0.135 * S;
  const consoleD = 0.034 * S;
  const consoleBody = markNamedPart(makeMesh(
    'copier_control_console',
    bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, consoleD, 0.010 * S, 2, L.smooth)),
    matTrim
  ));
  consoleBody.position.set(0, 0.025 * S, 0.012 * S);
  panelOff.add(consoleBody);

  const screenBezel = makeMesh(
    'copier_screen_bezel',
    makeRecessedPanel(0.175 * S, 0.108 * S, 0.016 * S, 0.009 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' }),
    matRubber
  );
  screenBezel.position.set(0.034 * S, 0.025 * S, 0.028 * S);
  panelOff.add(screenBezel);

  mountSurfaceDecal('copier_touchscreen_ui', screenBezel, matScreenDecal, [0.152 * S, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: panelOff
  });

  const screenGlass = makeMesh(
    'copier_screen_glass',
    makeRoundedBox(0.156 * S, 0.092 * S, 0.004 * S, 0.002 * S, 1, 2.5),
    matGlass,
    false
  );
  screenGlass.position.set(0.034 * S, 0.025 * S, 0.041 * S);
  panelOff.add(screenGlass);

  const startBtn = makeMesh(
    'copier_start_button',
    makeRoundedBox(0.036 * S, 0.036 * S, 0.012 * S, 0.009 * S, 1, 2.4),
    matStartBtn,
    false
  );
  startBtn.position.set(-0.088 * S, 0.004 * S, 0.032 * S);
  const stopBtn = makeMesh(
    'copier_stop_button',
    makeRoundedBox(0.026 * S, 0.020 * S, 0.010 * S, 0.005 * S, 1, 2.4),
    matGuide
  );
  stopBtn.position.set(-0.088 * S, 0.044 * S, 0.031 * S);
  panelOff.add(startBtn, stopBtn);

  // 6. Hinged Top ADF Scanner Lid Assembly (lid_pivot at upper-rear rim)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.054 * S, 0.010 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`copier_rear_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sgn * (L.bodyW * 0.32), L.platenY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal(
    'lid_pivot', animGroup,
    [0, L.platenY, L.lidHingeZ],
    {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-75, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });
  const lidCenterZ = L.bodyD * 0.5 - 0.036 * S;

  const lidSlab = markNamedPart(makeMesh(
    'copier_scanner_lid',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.014 * S, L.lidBaseH, L.bodyD - 0.016 * S, 0.014 * S, 2, L.smooth)),
    matBody
  ));
  lidSlab.position.set(0, L.lidBaseH * 0.5, lidCenterZ);
  lidOff.add(lidSlab);

  const lidMatPad = makeMesh(
    'copier_lid_pressure_mat',
    makeRoundedBox(platenInnerW - 0.016 * S, 0.008 * S, platenInnerD - 0.016 * S, 0.003 * S, 1, 2.4),
    matPaper
  );
  lidMatPad.position.set(0, -0.002 * S, lidCenterZ);
  lidOff.add(lidMatPad);

  // Asymmetric Automatic Document Feeder (ADF) Head on +X Side of Lid
  const adfHeadW = L.bodyW * 0.42;
  const adfHead = markNamedPart(makeMesh(
    'copier_adf_feeder_head',
    bakeConvexEdgeHighlight(makeRoundedBox(adfHeadW, L.adfH, L.bodyD - 0.06 * S, 0.016 * S, 2, L.smooth)),
    matPanel
  ));
  adfHead.position.set(L.bodyW * 0.5 - adfHeadW * 0.5 - 0.025 * S, L.lidBaseH + L.adfH * 0.5 - 0.006 * S, lidCenterZ);
  lidOff.add(adfHead);

  const adfRamp = makeMesh(
    'copier_adf_input_tray',
    makeRoundedBox(L.bodyW * 0.48, 0.014 * S, L.bodyD * 0.62, 0.005 * S, 1, 2.5),
    matBody
  );
  adfRamp.position.set(-L.bodyW * 0.16, L.lidBaseH + 0.026 * S, lidCenterZ);
  adfRamp.rotation.z = -0.09;
  lidOff.add(adfRamp);

  const adfPaper = makeMesh(
    'copier_adf_doc_stack',
    makeRoundedBox(L.bodyW * 0.34, 0.012 * S, L.bodyD * 0.44, 0.003 * S, 1, 2.5),
    matPaper
  );
  adfPaper.position.set(-L.bodyW * 0.14, L.lidBaseH + 0.038 * S, lidCenterZ);
  adfPaper.rotation.z = -0.09;
  lidOff.add(adfPaper);

  const guideGeo = makeRoundedBox(0.18 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const gRail = makeMesh(`copier_adf_guide_${sgn > 0 ? 'f' : 'b'}`, guideGeo, matGuide);
    gRail.position.set(-L.bodyW * 0.15, L.lidBaseH + 0.042 * S, lidCenterZ + sgn * (L.bodyD * 0.24));
    gRail.rotation.z = -0.09;
    lidOff.add(gRail);
  }
  guideGeo.dispose();

  const lidGrip = makeMesh(
    'copier_lid_front_grip',
    makeRoundedBox(0.22 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.4),
    matTrim
  );
  lidGrip.position.set(0, L.lidBaseH * 0.45, L.bodyD - 0.044 * S);
  lidOff.add(lidGrip);

  // 7. Right Side (-X) Manual Bypass Feed Tray & Side Cooling Louvers
  const bypassTray = markNamedPart(makeMesh(
    'copier_right_bypass_tray',
    makeRoundedBox(0.18 * S, 0.016 * S, 0.34 * S, 0.006 * S, 1, 2.5),
    matPanel
  ));
  bypassTray.position.set(-L.bodyW * 0.5 - 0.072 * S, L.pedestalTopY + 0.04 * S, 0.02 * S);
  bypassTray.rotation.z = 0.28;
  animGroup.add(bypassTray);

  const sideVentRecess = makeMesh(
    'copier_right_vent_panel',
    makeRecessedPanel(0.024 * S, 0.18 * S, 0.28 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '-x' }),
    matTrim
  );
  sideVentRecess.position.set(-L.bodyW * 0.5 - 0.004 * S, L.pedestalBotY + L.trayBayH * 0.5, -0.04 * S);
  animGroup.add(sideVentRecess);

  // 8. Back (-Z) Service Access Panel, Exhaust Louvers & Power Module
  const rearServicePanel = markNamedPart(makeMesh(
    'copier_rear_service_panel',
    makeRecessedPanel(L.bodyW * 0.72, L.trayBayH * 0.72, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
    matPanel
  ));
  rearServicePanel.position.set(0, L.pedestalBotY + L.trayBayH * 0.5, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearServicePanel);

  const louverGeo = makeRoundedBox(L.bodyW * 0.42, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let lv = 0; lv < 4; lv++) {
    const slat = makeMesh(`copier_rear_louver_${lv + 1}`, louverGeo, matTrim);
    slat.position.set(0, L.pedestalTopY + L.outputBayH * 0.28 + lv * 0.028 * S, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const powerBox = makeMesh(
    'copier_rear_power_box',
    makeRoundedBox(0.11 * S, 0.08 * S, 0.032 * S, 0.006 * S, 1, 2.4),
    matRubber
  );
  powerBox.position.set(-L.bodyW * 0.28, L.pedestalBotY + 0.08 * S, -L.bodyD * 0.5 - 0.010 * S);
  animGroup.add(powerBox);

  // 9. Optional Left-Side (+X) Multi-Bin Stapler Finisher Tower
  let finisherMesh = null;
  if (hasSideFinisher) {
    const finX = L.bodyW * 0.5 + L.finisherW * 0.5 + 0.036 * S;
    const bridgeChute = makeMesh(
      'copier_finisher_bridge',
      makeRoundedBox(0.095 * S, 0.088 * S, L.finisherD * 0.62, 0.010 * S, 1, 2.5),
      matTrim
    );
    bridgeChute.position.set(L.bodyW * 0.5 + 0.018 * S, L.pedestalTopY + 0.068 * S, -0.02 * S);
    animGroup.add(bridgeChute);

    finisherMesh = markNamedPart(makeMesh(
      'copier_side_finisher_tower',
      bakeConvexEdgeHighlight(makeRoundedBox(L.finisherW, L.finisherH, L.finisherD, 0.016 * S, 2, L.smooth)),
      matBody
    ));
    finisherMesh.position.set(finX, L.casterH + L.finisherH * 0.5, -0.02 * S);
    animGroup.add(finisherMesh);

    const finFootGeo = makeRoundedBox(L.finisherW * 0.78, L.casterH + 0.012 * S, 0.085 * S, 0.010 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
      const fFoot = makeMesh(`copier_finisher_foot_${sz > 0 ? 'f' : 'b'}`, finFootGeo, matRubber);
      fFoot.position.set(finX, (L.casterH + 0.012 * S) * 0.5, -0.02 * S + sz * (L.finisherD * 0.34));
      animGroup.add(fFoot);
    }
    finFootGeo.dispose();

    const finTrayGeo = makeRoundedBox(0.20 * S, 0.014 * S, L.finisherD * 0.72, 0.005 * S, 1, 2.5);
    const finPaperGeo = makeRoundedBox(0.15 * S, 0.014 * S, L.finisherD * 0.54, 0.003 * S, 1, 2.5);
    for (const [ti, ty] of [[1, L.casterH + L.finisherH * 0.82], [2, L.casterH + L.finisherH * 0.58]]) {
      const fTray = makeMesh(`copier_finisher_tray_${ti}`, finTrayGeo, matTrim);
      fTray.position.set(finX + L.finisherW * 0.5 + 0.072 * S, ty, -0.02 * S);
      fTray.rotation.z = -0.22;
      const fPaper = makeMesh(`copier_finisher_paper_${ti}`, finPaperGeo, matPaper);
      fPaper.position.set(finX + L.finisherW * 0.5 + 0.068 * S, ty + 0.016 * S, -0.02 * S);
      fPaper.rotation.z = -0.22;
      animGroup.add(fTray, fPaper);
    }
    finTrayGeo.dispose();
    finPaperGeo.dispose();

    const finDoor = makeMesh(
      'copier_finisher_staple_door',
      makeRecessedPanel(L.finisherW * 0.76, L.finisherH * 0.52, 0.020 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }),
      matPanel
    );
    finDoor.position.set(finX, L.casterH + L.finisherH * 0.42, -0.02 * S + L.finisherD * 0.5 + 0.002 * S);
    animGroup.add(finDoor);
  }

  // 10. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.platenY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOff, [0, L.lidBaseH + L.adfH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0.012 * S, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, pedMesh, scannerDeck], {
    name: 'col_copier_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (finisherMesh) {
    addAutoCollider(finisherMesh, {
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