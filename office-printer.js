// Asset: office_printer | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Multifunction office laser printer/copier with hinged ADF scanner lid, sliding paper tray, and optional side finisher.

export const meta = {
  id: 'office_printer',
  name: 'Multifunction Office Printer',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_equipment', 'openable_lid', 'sliding_paper_tray', 'customizable_colorway'],
  sceneTags: ['office', 'printer', 'copier', 'scanner', 'workstation', 'tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Scanner glass platen center for documents when the lid is raised',
    top_stack: 'Top center of closed scanner lid for stacking folders, binders, or paper reams',
    interior_socket: 'Recessed front output bay floor for printed sheets or small office props',
    slot_1: 'Interior cavity of the top sliding paper cassette tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_pearl',
      options: ['studio_pearl', 'executive_graphite', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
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
      label: 'Studio Pearl MFP',
      values: { colorway: 'studio_pearl', accentColor: '', trayCount: 2, hasSideFinisher: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Tray Unit',
      values: { colorway: 'studio_pearl', accentColor: '', trayCount: 1, hasSideFinisher: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Enterprise 3-Tray Finisher',
      values: { colorway: 'executive_graphite', accentColor: '', trayCount: 3, hasSideFinisher: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late-Night Print Queue',
      values: { colorway: 'executive_graphite', accentColor: '#00E5FF', trayCount: 2, hasSideFinisher: false, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Beige 3-Tray Tower',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', trayCount: 3, hasSideFinisher: false, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'office_paper_shredder',
    'ergonomic_office_chair',
    'modular_filing_cabinet',
    'standing_workstation_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_pearl', 'executive_graphite', 'retro_beige'], 'studio_pearl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayCount = clampInt(options.trayCount, 1, 3, 2);
  const hasSideFinisher = options.hasSideFinisher !== undefined ? Boolean(options.hasSideFinisher) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayCount, hasSideFinisher, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_pearl:       { body: '#E8EDF2', trim: '#3B424D', metal: '#B8C4D0', accent: '#2F6FD6', stopBtn: '#D94854', glow: '#00E5FF' },
    executive_graphite: { body: '#3C434F', trim: '#232830', metal: '#C4CFD9', accent: '#3B82F6', stopBtn: '#E05252', glow: '#38BDF8' },
    retro_beige:        { body: '#DFD4BE', trim: '#6B6356', metal: '#A8A295', accent: '#C96A2B', stopBtn: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_pearl;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = 0.62 * S;
  const bodyD = 0.58 * S;
  const casterH = 0.054 * S;
  const plinthH = 0.046 * S;
  const trayTierH = 0.142 * S;
  const feederH = trayCount * trayTierH + 0.024 * S;
  const engineH = 0.295 * S;
  const scannerH = 0.072 * S;
  const lidH = 0.052 * S;
  const adfH = 0.068 * S;

  const feederBotY = casterH + plinthH;
  const engineBotY = feederBotY + feederH;
  const scannerBotY = engineBotY + engineH;
  const scannerTopY = scannerBotY + scannerH;
  const outputBayFloorY = engineBotY + 0.048 * S;

  const drawerW = bodyW - 0.072 * S;
  const drawerH = trayTierH - 0.022 * S;
  const drawerD = bodyD * 0.78;
  const drawerStroke = 0.24 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.024 * S;

  const L = strictLayout({
    S, trayCount, hasSideFinisher: hasSideFinisher ? 1 : 0,
    bodyW, bodyD, casterH, plinthH, trayTierH, feederH, engineH, scannerH, lidH, adfH,
    feederBotY, engineBotY, scannerBotY, scannerTopY, outputBayFloorY,
    drawerW, drawerH, drawerD, drawerStroke, lidHingeZ,
    rCaster: 0.024 * S, rRoller: 0.014 * S
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.06, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_printer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_printer_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.36, metalness: 0.06
  });
  const matStop = makeMat('mat_printer_stop', 'secondary_trim', {
    color: pal.stopBtn, roughness: 0.36, metalness: 0.05
  });
  const matPaper = makeMat('mat_printer_paper', 'cloth_accent', {
    color: '#F7F8FA', roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_printer_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_printer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_printer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(14, 14, w - 28, 46);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('READY · 600 DPI', 26, 46, w - 160);
    ctx2d.fillStyle = '#22C55E';
    ctx2d.beginPath();
    ctx2d.arc(w - 40, 37, 10, 0, Math.PI * 2);
    ctx2d.fill();

    const tiles = [
      { label: 'COPY', col: '#2563EB' },
      { label: 'SCAN', col: '#0891B2' },
      { label: 'PRINT', col: '#0D9488' }
    ];
    tiles.forEach((t, idx) => {
      const tx = 18 + idx * 160;
      ctx2d.fillStyle = t.col;
      ctx2d.fillRect(tx, 76, 146, 86);
      ctx2d.fillStyle = '#F8FAFC';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText(t.label, tx + 24, 128, 108);
    });

    const toners = [
      { code: 'C', col: '#06B6D4', lvl: 0.85 },
      { code: 'M', col: '#EC4899', lvl: 0.72 },
      { code: 'Y', col: '#EAB308', lvl: 0.64 },
      { code: 'K', col: '#94A3B8', lvl: 0.92 }
    ];
    toners.forEach((tn, idx) => {
      const bx = 18 + idx * 120;
      ctx2d.fillStyle = '#1E293B';
      ctx2d.fillRect(bx, 184, 106, 52);
      ctx2d.fillStyle = tn.col;
      ctx2d.fillRect(bx + 28, 198, Math.round(68 * tn.lvl), 24);
      ctx2d.fillStyle = '#E2E8F0';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(tn.code, bx + 8, 217, 18);
    });
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.22,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matRearPlateDecal = makeCanvasDecal('mat_printer_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('MFP-4200 SERIES', 22, 46, w - 44);
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('AC 220-240V · 50/60Hz · CLASS 1 LASER', 22, 82, w - 44);
    ctx2d.fillStyle = '#F59E0B';
    ctx2d.fillRect(22, 96, 86, 18);
    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('CAUTION', 30, 110, 72);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_pearl;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_metal) matByName.mat_printer_metal.color.set(p.metal);
    if (matByName.mat_printer_accent) matByName.mat_printer_accent.color.set(p.accent);
    if (matByName.mat_printer_stop) matByName.mat_printer_stop.color.set(p.stopBtn);
    if (matByName.mat_printer_glow) {
      matByName.mat_printer_glow.color.set(g);
      setDayEmissive(matByName.mat_printer_glow, g, 0.26);
      setNightEmissive(matByName.mat_printer_glow, g, 1.45);
    }
    if (matByName.mat_printer_screen_decal) {
      setDayEmissive(matByName.mat_printer_screen_decal, g, 0.22);
      setNightEmissive(matByName.mat_printer_screen_decal, g, 1.10);
    }
  });

  // 1. Plinth Base & 4 Swivel Casters
  const plinthMesh = markNamedPart(makeMesh(
    'printer_plinth_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.016 * S, L.plinthH, L.bodyD - 0.016 * S, 0.012 * S, 2, smoothVal)),
    matTrim
  ));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const wheelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rCaster * 0.85, -0.014 * S], [L.rCaster, -0.010 * S],
    [L.rCaster, 0.010 * S], [L.rCaster * 0.85, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const forkGeo = makeRoundedBox(0.036 * S, 0.034 * S, 0.038 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.075 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.075 * S);
      const wheel = makeMesh(`printer_caster_${tag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rCaster, cz);
      const fork = makeMesh(`printer_caster_fork_${tag}`, forkGeo, matMetal);
      fork.position.set(cx, L.casterH - 0.010 * S, cz);
      animGroup.add(wheel, fork);
    }
  }
  wheelGeo.dispose();
  forkGeo.dispose();

  // 2. Feeder Cabinet & Paper Trays (Top Tray Slides Out)
  const feederCabinet = markNamedPart(makeMesh(
    'printer_feeder_cabinet',
    makeRoundedBox(L.bodyW, L.feederH, L.bodyD, 0.018 * S, 2, smoothVal),
    matBody
  ));
  feederCabinet.position.set(0, L.feederBotY + L.feederH * 0.5, 0);
  animGroup.add(feederCabinet);

  const topTrayIdx = L.trayCount - 1;
  const topTrayY = L.feederBotY + 0.012 * S + (topTrayIdx + 0.5) * L.trayTierH;

  // Lower static paper trays
  for (let i = 0; i < topTrayIdx; i++) {
    const ty = L.feederBotY + 0.012 * S + (i + 0.5) * L.trayTierH;
    const face = makeMesh(
      `printer_tray_front_${i + 1}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH, 0.022 * S, 0.008 * S, 2, smoothVal)),
      matBody
    );
    face.position.set(0, ty, L.bodyD * 0.5 + 0.006 * S);
    const grip = makeMesh(
      `printer_tray_grip_${i + 1}`,
      makeRecessedPanel(0.16 * S, 0.036 * S, 0.018 * S, 0.008 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
      matTrim
    );
    grip.position.set(0, ty + 0.018 * S, L.bodyD * 0.5 + 0.014 * S);
    const badge = makeMesh(
      `printer_tray_gauge_${i + 1}`,
      makeRoundedBox(0.016 * S, 0.048 * S, 0.010 * S, 0.003 * S, 1, 2.4),
      matAccent
    );
    badge.position.set(L.drawerW * 0.38, ty, L.bodyD * 0.5 + 0.016 * S);
    animGroup.add(face, grip, badge);
  }

  // Top active sliding paper tray (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_paper_pivot', animGroup, [0, topTrayY, L.bodyD * 0.5],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'printer_paper_tray_box',
    makeRecessedPanel(L.drawerW - 0.016 * S, L.drawerH - 0.012 * S, L.drawerD, 0.018 * S, L.drawerH * 0.68, 0.005 * S, { upAxis: '+y' }),
    matTrim
  ));
  drawerBox.position.set(0, -0.004 * S, -L.drawerD * 0.5);

  const drawerFront = makeMesh(
    'printer_paper_tray_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH, 0.024 * S, 0.008 * S, 2, smoothVal)),
    matBody
  );
  drawerFront.position.set(0, 0, 0.008 * S);

  const drawerGrip = makeMesh(
    'printer_paper_tray_grip',
    makeRecessedPanel(0.17 * S, 0.038 * S, 0.018 * S, 0.008 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
    matTrim
  );
  drawerGrip.position.set(0, 0.018 * S, 0.016 * S);

  const drawerReam = makeMesh(
    'printer_paper_ream',
    makeRoundedBox(L.drawerW - 0.075 * S, L.drawerH * 0.44, L.drawerD - 0.08 * S, 0.004 * S, 1, 2.4),
    matPaper
  );
  drawerReam.position.set(0, -0.008 * S, -L.drawerD * 0.5);

  const paperGuide = makeMesh(
    'printer_paper_guide_clip',
    makeRoundedBox(0.018 * S, L.drawerH * 0.52, 0.075 * S, 0.004 * S, 1, 2.5),
    matAccent
  );
  paperGuide.position.set(L.drawerW * 0.5 - 0.044 * S, -0.002 * S, -L.drawerD * 0.45);
  drawerOff.add(drawerBox, drawerFront, drawerGrip, drawerReam, paperGuide);

  // 3. Main Print Engine & Deep Recessed Output Catch Bay
  const engineMesh = markNamedPart(makeMesh(
    'printer_engine_bay',
    makeRecessedPanel(L.bodyW, L.engineH, L.bodyD, 0.052 * S, L.bodyD * 0.58, 0.014 * S, { upAxis: '+z' }),
    matBody
  ));
  engineMesh.position.set(0, L.engineBotY + L.engineH * 0.5, 0);
  animGroup.add(engineMesh);

  const outputFloor = makeMesh(
    'printer_output_catch_deck',
    makeRoundedBox(L.bodyW - 0.12 * S, 0.018 * S, L.bodyD * 0.52, 0.006 * S, 1, 2.5),
    matTrim
  );
  outputFloor.position.set(0, L.outputBayFloorY, L.bodyD * 0.18);
  animGroup.add(outputFloor);

  const printedStack = makeMesh(
    'printer_printed_sheets',
    makeRoundedBox(0.28 * S, 0.014 * S, 0.21 * S, 0.003 * S, 1, 2.2),
    matPaper
  );
  printedStack.position.set(-0.02 * S, L.outputBayFloorY + 0.015 * S, L.bodyD * 0.22);
  printedStack.rotation.y = 0.04;
  animGroup.add(printedStack);

  const exitRollerGeo = makeLatheProfile([
    [0, -0.15 * S], [L.rRoller, -0.15 * S], [L.rRoller, 0.15 * S], [0, 0.15 * S]
  ], 10);
  const exitRoller = makeMesh('printer_exit_roller', exitRollerGeo, matRubber);
  exitRoller.rotation.z = Math.PI * 0.5;
  exitRoller.position.set(0, L.outputBayFloorY + 0.075 * S, -0.03 * S);
  animGroup.add(exitRoller);
  exitRollerGeo.dispose();

  const statusBar = markNamedPart(makeMesh(
    'printer_status_led_bar',
    makeRoundedBox(0.18 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.6),
    matGlow, false
  ));
  statusBar.position.set(-L.bodyW * 0.22, L.engineBotY + L.engineH - 0.024 * S, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(statusBar);

  // Side accent trim bands
  for (const sx of [-1, 1]) {
    const sideBand = makeMesh(
      `printer_side_trim_${sx > 0 ? 'l' : 'r'}`,
      makeRoundedBox(0.014 * S, 0.032 * S, L.bodyD - 0.08 * S, 0.005 * S, 1, 2.5),
      matTrim
    );
    sideBand.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.engineBotY + 0.002 * S, 0);
    animGroup.add(sideBand);
  }

  // 4. Scanner Platen Deck + Glass Bed + Inner Scan Bar
  const scannerDeck = markNamedPart(makeMesh(
    'printer_scanner_deck',
    makeRecessedPanel(L.bodyW + 0.012 * S, L.scannerH, L.bodyD + 0.012 * S, 0.044 * S, 0.030 * S, 0.012 * S, { upAxis: '+y' }),
    matBody
  ));
  scannerDeck.position.set(0, L.scannerBotY + L.scannerH * 0.5, 0);
  animGroup.add(scannerDeck);

  const scanBedBacking = makeMesh(
    'printer_scanner_bed_dark',
    makeRoundedBox(L.bodyW - 0.092 * S, 0.008 * S, L.bodyD - 0.092 * S, 0.002 * S, 1, 2.2),
    matTrim
  );
  scanBedBacking.position.set(0, L.scannerTopY - 0.026 * S, 0);
  animGroup.add(scanBedBacking);

  const scanCarriage = makeMesh(
    'printer_scan_carriage_bar',
    makeRoundedBox(0.026 * S, 0.012 * S, L.bodyD - 0.11 * S, 0.004 * S, 1, 2.4),
    matGlow, false
  );
  scanCarriage.position.set(-L.bodyW * 0.24, L.scannerTopY - 0.018 * S, 0);
  animGroup.add(scanCarriage);

  const platenGlass = markNamedPart(makeMesh(
    'printer_platen_glass',
    makeRoundedBox(L.bodyW - 0.088 * S, 0.006 * S, L.bodyD - 0.088 * S, 0.002 * S, 1, 2.0),
    matGlass, false
  ));
  platenGlass.position.set(0, L.scannerTopY - 0.007 * S, 0);
  animGroup.add(platenGlass);

  // 5. Tilted Asymmetric Front Control Console (+X) with 512px Touchscreen Decal
  const consolePod = markNamedPart(makeMesh(
    'printer_control_console',
    bakeConvexEdgeHighlight(makeRoundedBox(0.245 * S, 0.125 * S, 0.036 * S, 0.010 * S, 2, smoothVal)),
    matTrim
  ));
  consolePod.position.set(L.bodyW * 0.23, L.scannerBotY + 0.010 * S, L.bodyD * 0.5 + 0.048 * S);
  consolePod.rotation.x = -0.52;
  animGroup.add(consolePod);

  makeStrutBetween(
    'printer_console_mount_arm',
    [L.bodyW * 0.23, L.scannerBotY + 0.018 * S, L.bodyD * 0.5 - 0.015 * S],
    [L.bodyW * 0.23, L.scannerBotY + 0.006 * S, L.bodyD * 0.5 + 0.040 * S],
    0.018 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
  );

  mountSurfaceDecal('printer_touchscreen_ui', consolePod, matScreenDecal, [0.145 * S, 0.074 * S], {
    face: '+z',
    offsetUV: [-0.032 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: consolePod
  });

  const startBtn = makeMesh('printer_start_btn', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.012 * S, 12), matGlow, false);
  startBtn.rotation.x = Math.PI * 0.5;
  startBtn.position.set(0.078 * S, -0.020 * S, 0.018 * S);
  const stopBtn = makeMesh('printer_stop_btn', new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.012 * S, 12), matStop);
  stopBtn.rotation.x = Math.PI * 0.5;
  stopBtn.position.set(0.078 * S, 0.022 * S, 0.018 * S);
  consolePod.add(startBtn, stopBtn);

  // 6. Hinged Scanner Lid & Asymmetric ADF Document Feeder (lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal(
    'lid_pivot', animGroup, [0, L.scannerTopY, L.lidHingeZ],
    {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-78, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const lidSlab = markNamedPart(makeMesh(
    'printer_scanner_lid',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.008 * S, L.lidH, L.bodyD, 0.014 * S, 2, smoothVal)),
    matBody
  ));
  lidSlab.position.set(0, L.lidH * 0.5, L.bodyD * 0.5 - 0.024 * S);

  const lidFoamMat = makeMesh(
    'printer_lid_foam_pad',
    makeRoundedBox(L.bodyW - 0.11 * S, 0.008 * S, L.bodyD - 0.11 * S, 0.003 * S, 1, 2.2),
    matPaper
  );
  lidFoamMat.position.set(0, 0.002 * S, L.bodyD * 0.5 - 0.024 * S);

  const adfHump = markNamedPart(makeMesh(
    'printer_adf_feeder_unit',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.36, L.adfH, L.bodyD * 0.78, 0.016 * S, 2, smoothVal)),
    matTrim
  ));
  adfHump.position.set(L.bodyW * 0.24, L.lidH + L.adfH * 0.42, L.bodyD * 0.5 - 0.024 * S);

  const adfTrayPts = [
    [-0.14 * S, 0], [0.14 * S, 0], [0.14 * S, 0.012 * S], [-0.14 * S, 0.032 * S]
  ];
  const adfInputTray = makeMesh(
    'printer_adf_input_tray',
    makeBeveledExtrude(adfTrayPts, L.bodyD * 0.62, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }),
    matBody
  );
  adfInputTray.position.set(-L.bodyW * 0.04, L.lidH + 0.014 * S, L.bodyD * 0.5 - 0.024 * S);

  const adfPaper = makeMesh(
    'printer_adf_paper_stack',
    makeRoundedBox(0.20 * S, 0.009 * S, 0.26 * S, 0.002 * S, 1, 2.0),
    matPaper
  );
  adfPaper.position.set(-L.bodyW * 0.04, L.lidH + 0.038 * S, L.bodyD * 0.5 - 0.024 * S);
  adfPaper.rotation.z = -0.07;

  const lidHandle = makeMesh(
    'printer_lid_front_handle',
    makeRoundedBox(0.16 * S, 0.016 * S, 0.024 * S, 0.006 * S, 1, 2.5),
    matMetal
  );
  lidHandle.position.set(-L.bodyW * 0.14, L.lidH * 0.45, L.bodyD - 0.018 * S);

  lidOffset.add(lidSlab, lidFoamMat, adfHump, adfInputTray, adfPaper, lidHandle);

  // Twin rear lid hinge knuckles
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(
      `printer_lid_hinge_${sx > 0 ? 'l' : 'r'}`,
      makeRoundedBox(0.044 * S, 0.038 * S, 0.038 * S, 0.008 * S, 1, 2.5),
      matMetal
    );
    hinge.position.set(sx * (L.bodyW * 0.34), L.scannerTopY + 0.006 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(hinge);
  }

  // 7. Optional Side Staple Finisher Catch Tray (-X)
  let finisherGroup = null;
  if (hasSideFinisher) {
    finisherGroup = makeOffsetGroup(animGroup, 'printer_side_finisher_group', { pos: [0, 0, 0] });
    const finBody = markNamedPart(makeMesh(
      'printer_finisher_housing',
      bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, L.bodyD * 0.72, 0.014 * S, 2, smoothVal)),
      matBody
    ));
    finBody.position.set(-L.bodyW * 0.5 - 0.044 * S, L.engineBotY + L.engineH * 0.42, 0);

    const finTray = makeMesh(
      'printer_finisher_catch_tray',
      bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.016 * S, L.bodyD * 0.60, 0.006 * S, 1, 2.5)),
      matTrim
    );
    finTray.position.set(-L.bodyW * 0.5 - 0.18 * S, L.engineBotY + L.engineH * 0.48, 0);
    finTray.rotation.z = -0.26;

    const finStopper = makeMesh(
      'printer_finisher_stopper',
      makeRoundedBox(0.014 * S, 0.045 * S, L.bodyD * 0.56, 0.004 * S, 1, 2.4),
      matMetal
    );
    finStopper.position.set(-L.bodyW * 0.5 - 0.28 * S, L.engineBotY + L.engineH * 0.57, 0);

    const finPaper = makeMesh(
      'printer_finisher_pages',
      makeRoundedBox(0.17 * S, 0.012 * S, 0.24 * S, 0.003 * S, 1, 2.0),
      matPaper
    );
    finPaper.position.set(-L.bodyW * 0.5 - 0.17 * S, L.engineBotY + L.engineH * 0.50 + 0.012 * S, 0);
    finPaper.rotation.z = -0.26;

    finisherGroup.add(finBody, finTray, finStopper, finPaper);
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `printer_finisher_bracket_${sz > 0 ? 'f' : 'b'}`,
        [-L.bodyW * 0.5 + 0.015 * S, L.engineBotY + 0.04 * S, sz * (L.bodyD * 0.24)],
        [-L.bodyW * 0.5 - 0.075 * S, L.engineBotY + 0.04 * S, sz * (L.bodyD * 0.24)],
        0.014 * S, matMetal, { parent: finisherGroup, embed: 0.012 * S }
      );
    }
  }

  // 8. Back 3/4 Service Panel, Louvered Exhaust Vents & Power Cord
  const rearPanel = markNamedPart(makeMesh(
    'printer_rear_service_panel',
    makeRecessedPanel(L.bodyW * 0.78, L.feederH * 0.72, 0.032 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
    matTrim
  ));
  rearPanel.position.set(0, L.feederBotY + L.feederH * 0.5, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);

  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(
      `printer_rear_louver_${vi + 1}`,
      makeRoundedBox(L.bodyW * 0.52, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4),
      matTrim
    );
    slat.position.set(0, L.engineBotY + 0.065 * S + vi * 0.042 * S, -L.bodyD * 0.5 - 0.006 * S);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }

  const rearLabelHost = makeMesh(
    'printer_rear_spec_plate',
    makeRoundedBox(0.16 * S, 0.08 * S, 0.012 * S, 0.003 * S, 1, 2.2),
    matMetal
  );
  rearLabelHost.position.set(L.bodyW * 0.18, L.feederBotY + L.feederH * 0.5, -L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(rearLabelHost);
  mountSurfaceDecal('printer_rear_spec_decal', rearLabelHost, matRearPlateDecal, [0.145 * S, 0.070 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: rearLabelHost
  });

  const cordGeo = makeTaperedTube([
    [-L.bodyW * 0.22, L.feederBotY + 0.06 * S, -L.bodyD * 0.5 + 0.01 * S],
    [-L.bodyW * 0.24, L.feederBotY + 0.04 * S, -L.bodyD * 0.5 - 0.045 * S],
    [-L.bodyW * 0.28, L.casterH + 0.025 * S, -L.bodyD * 0.5 - 0.032 * S],
    [-L.bodyW * 0.22, L.casterH + 0.018 * S, -L.bodyD * 0.5 + 0.01 * S]
  ], 0.009 * S, 12, 8);
  const powerCord = makeMesh('printer_rear_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.scannerTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.bodyD * 0.5 - 0.024 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.outputBayFloorY + 0.018 * S, L.bodyD * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', drawerOff, [0, 0.010 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, feederCabinet, engineMesh, scannerDeck], {
    name: 'col_printer_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (finisherGroup) {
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