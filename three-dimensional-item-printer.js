// Asset: three_dimensional_item_printer | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Enclosed desktop 3D item printer with hinged acrylic door, sliding extruder gantry, spool rack, and LCD console.
// Rig: hinge_mechanism (door_l_pivot, extruder_x_pivot, spool_pivot) | Sockets: interior_socket, top_stack, slot_1.

export const meta = {
  id: 'three_dimensional_item_printer',
  name: 'Three-Dimensional Item Printer',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['3d_printer', 'fabricator', 'crafting', 'maker', 'workshop', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the heated build plate for printed items, prototypes, or glowing fabrication VFX',
    top_stack: 'Top enclosure deck for stacking spare filament spools, toolboxes, or small props',
    slot_1: 'Side-mounted auxiliary spool or calibration tool holder'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_ceramic',
      options: ['studio_ceramic', 'cyber_graphite', 'maker_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    printerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.52,
      max: 0.78,
      step: 0.02
    },
    buildConfig: {
      type: 'select',
      group: 'structure',
      default: 'active_print',
      options: ['active_print', 'spool_ready', 'minimal_enclosure']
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Ceramic Active Print',
      values: { colorway: 'studio_ceramic', accentColor: '', printerWidth: 0.62, buildConfig: 'active_print', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Enclosure',
      values: { colorway: 'cyber_graphite', accentColor: '', printerWidth: 0.52, buildConfig: 'minimal_enclosure', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Maker Bay Open',
      values: { colorway: 'maker_orange', accentColor: '', printerWidth: 0.78, buildConfig: 'active_print', openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Cyber Fabrication',
      values: { colorway: 'cyber_graphite', accentColor: '#00E5FF', printerWidth: 0.66, buildConfig: 'active_print', openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Spool-Ready Calibration Rig',
      values: { colorway: 'maker_orange', accentColor: '#FF9E2C', printerWidth: 0.70, buildConfig: 'spool_ready', openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'filament_spool_rack',
    'maker_workbench_table',
    'precision_caliper_kit',
    'resin_curing_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_ceramic', 'cyber_graphite', 'maker_orange'], 'studio_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const printerWidth = clamp(options.printerWidth, 0.52, 0.78, 0.62);
  const buildConfig = pick(options.buildConfig, ['active_print', 'spool_ready', 'minimal_enclosure'], 'active_print');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, printerWidth, buildConfig, openAmount, nightMode, scale: scaleVal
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
    studio_ceramic: { body: '#EAECEF', dark: '#363C45', trim: '#56606E', steel: '#B8C4D0', brass: '#D4A24C', filament: '#2F6FD6', glow: '#00E5FF' },
    cyber_graphite: { body: '#3B424D', dark: '#232830', trim: '#525B69', steel: '#A8B6C4', brass: '#D9A74A', filament: '#FF3B6B', glow: '#00E5FF' },
    maker_orange:   { body: '#E06D2B', dark: '#2D323A', trim: '#48505C', steel: '#BCC7D2', brass: '#E2B24E', filament: '#3FB950', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);
  const filamentHex = resolveHex(accentColor, pal.filament);

  const S = scaleVal;
  const bodyW = printerWidth * S;
  const bodyD = 0.54 * S;
  const footH = 0.032 * S;
  const plinthH = 0.148 * S;
  const chamberH = 0.50 * S;
  const topCapH = 0.056 * S;
  const frameT = 0.048 * S;
  const backWallT = 0.052 * S;
  const chamberFloorY = footH + plinthH;
  const chamberCenterY = chamberFloorY + chamberH * 0.5;
  const chamberTopY = chamberFloorY + chamberH;
  const totalTopY = chamberTopY + topCapH;
  const innerW = bodyW - frameT * 2;
  const innerH = chamberH - frameT * 2;
  const innerD = bodyD - backWallT;
  const bedW = innerW * 0.72;
  const bedD = innerD * 0.72;
  const bedY = chamberFloorY + frameT + 0.042 * S;
  const gantryY = chamberFloorY + frameT + innerH * 0.72;
  const doorHingeX = -bodyW * 0.5 + 0.018 * S;
  const doorHingeZ = bodyD * 0.5 + 0.008 * S;
  const hasSpool = buildConfig !== 'minimal_enclosure';
  const hasPrint = buildConfig === 'active_print';

  const L = strictLayout({
    S, bodyW, bodyD, footH, plinthH, chamberH, topCapH, frameT, backWallT,
    chamberFloorY, chamberCenterY, chamberTopY, totalTopY,
    innerW, innerH, innerD, bedW, bedD, bedY, gantryY,
    doorHingeX, doorHingeZ, hasSpool, hasPrint,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.05, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_printer_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.74, metalness: 0.06, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.14
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_printer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_printer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFilament = makeMat('mat_printer_filament', 'cloth_accent', {
    color: filamentHex, roughness: 0.36, metalness: 0.04
  });
  const matGlass = makeMat('mat_printer_glass', 'glass_clear', {
    color: '#9AD8F5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_printer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcd = makeCanvasDecal('mat_printer_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('3D FABRICATOR', 26, 52, w - 52);
    ctx2d.fillStyle = '#DCE6F2';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('NOZ 210C   BED 60C', 26, 104, w - 52);
    ctx2d.fillStyle = '#8FA6BF';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('LAYER 142 / 180   78%', 26, 144, w - 52);
    ctx2d.fillStyle = '#1D2C3D';
    ctx2d.fillRect(26, 168, w - 52, 26);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(30, 172, Math.floor((w - 60) * 0.78), 18);
  }, {
    width: 512, height: 224, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matBedGrid = makeCanvasDecal('mat_printer_bed_grid', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5566';
    ctx2d.lineWidth = 2;
    const step = w / 10;
    for (let i = 1; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * step, 14);
      ctx2d.lineTo(i * step, h - 14);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(14, i * step);
      ctx2d.lineTo(w - 14, i * step);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('HEATED PEI 220C', 28, h - 26, w - 56);
  }, { width: 256, height: 256, transparent: false, roughness: 0.54, metalness: 0.22 });

  const matRearPlate = makeCanvasDecal('mat_printer_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MODEL OP3D-MK4', 20, 44, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('240V AC  350W  CE', 20, 78, w - 40);
    ctx2d.fillStyle = '#8B949E';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('CAUTION: HOT SURFACE', 20, 108, w - 40);
  }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_ceramic;
    const gHex = rHex(applied.accentColor, p.glow);
    const fHex = rHex(applied.accentColor, p.filament);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_dark) matByName.mat_printer_dark.color.set(p.dark);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_steel) matByName.mat_printer_steel.color.set(p.steel);
    if (matByName.mat_printer_brass) matByName.mat_printer_brass.color.set(p.brass);
    if (matByName.mat_printer_filament) matByName.mat_printer_filament.color.set(fHex);
    if (matByName.mat_printer_glow) {
      matByName.mat_printer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_printer_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_printer_glow, gHex, 1.45);
    }
    if (matByName.mat_printer_lcd) {
      setDayEmissive(matByName.mat_printer_lcd, '#FFFFFF', 0.35);
      setNightEmissive(matByName.mat_printer_lcd, '#FFFFFF', 1.15);
    }
  });

  const rFoot = 0.042 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.88, 0], [rFoot, 0.008 * S], [rFoot * 0.92, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`printer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), 0, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, L.plinthH, L.bodyD + 0.012 * S, 0.022 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('printer_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const consoleBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.58, L.plinthH * 0.70, 0.036 * S, 0.010 * S, 2, 2.4));
  const consoleBezel = markNamedPart(makeMesh('printer_control_bezel', consoleBezelGeo, matTrim));
  consoleBezel.position.set(-L.bodyW * 0.09, L.footH + L.plinthH * 0.50, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(consoleBezel);
  consoleBezelGeo.dispose();

  mountSurfaceDecal('printer_lcd_screen', consoleBezel, matLcd, [L.bodyW * 0.48, L.plinthH * 0.52], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rDial = 0.026 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, 0.018 * S], [rDial * 0.86, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const dialRing = makeMesh('printer_dial_ring', new THREE.TorusGeometry(rDial * 1.12, 0.005 * S, 8, 16), matGlow, false);
  dialRing.position.set(L.bodyW * 0.30, L.footH + L.plinthH * 0.50, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(dialRing);

  const dialMesh = markNamedPart(makeMesh('printer_control_dial', dialGeo, matBrass));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(L.bodyW * 0.30, L.footH + L.plinthH * 0.50, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const chamberGeo = makeRecessedPanel(L.bodyW, L.chamberH, L.bodyD, L.frameT, L.innerD, 0.018 * S, { face: '+z' });
  const chamberMesh = markNamedPart(makeMesh('printer_chamber_shell', chamberGeo, matBody));
  chamberMesh.position.set(0, L.chamberCenterY, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const sideBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.chamberH * 0.62, L.bodyD * 0.68, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const band = makeMesh(`printer_side_trim_${sx > 0 ? 'l' : 'r'}`, sideBandGeo, matTrim);
    band.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.chamberCenterY, -0.02 * S);
    animGroup.add(band);
  }
  sideBandGeo.dispose();

  const topFrameGeo = makeRecessedPanel(L.bodyW - 0.014 * S, L.topCapH, L.bodyD - 0.014 * S, 0.068 * S, L.topCapH * 0.58, 0.014 * S, { upAxis: '+y' });
  const topFrameMesh = markNamedPart(makeMesh('printer_top_deck', topFrameGeo, matDark));
  topFrameMesh.position.set(0, L.chamberTopY + L.topCapH * 0.5 - 0.004 * S, 0);
  animGroup.add(topFrameMesh);
  topFrameGeo.dispose();

  const skylightGeo = makeRoundedBox(L.bodyW - 0.16 * S, 0.010 * S, L.bodyD - 0.16 * S, 0.004 * S, 1, 2.2);
  const skylightMesh = makeMesh('printer_top_skylight', skylightGeo, matGlass, false);
  skylightMesh.position.set(0, L.chamberTopY + L.topCapH * 0.55, 0);
  animGroup.add(skylightMesh);
  skylightGeo.dispose();

  const topLedGeo = makeRoundedBox(L.bodyW * 0.52, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const topLed = makeMesh('printer_top_status_led', topLedGeo, matGlow, false);
  topLed.position.set(0, L.chamberTopY + L.topCapH * 0.46, L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(topLed);

  const chamberLed = makeMesh('printer_chamber_led_bar', topLedGeo, matGlow, false);
  chamberLed.position.set(0, L.chamberTopY - L.frameT - 0.006 * S, L.bodyD * 0.5 - 0.055 * S);
  animGroup.add(chamberLed);
  topLedGeo.dispose();

  const rRod = 0.009 * S;
  const rodGeo = new THREE.CylinderGeometry(rRod, rRod, L.innerH + 0.024 * S, 10);
  for (const [rName, rx, rz] of [
    ['z_rod_l', L.innerW * 0.42, -L.bodyD * 0.5 + L.backWallT + 0.048 * S],
    ['z_rod_r', -L.innerW * 0.42, -L.bodyD * 0.5 + L.backWallT + 0.048 * S],
    ['z_leadscrew_back', 0, -L.bodyD * 0.5 + L.backWallT + 0.032 * S]
  ]) {
    const rod = makeMesh(`printer_${rName}`, rodGeo, matSteel);
    rod.position.set(rx, L.chamberCenterY, rz);
    animGroup.add(rod);
  }
  rodGeo.dispose();

  const bedCarriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.022 * S, 0.024 * S, L.bedD + 0.022 * S, 0.008 * S, 1, 2.4));
  const bedCarriage = markNamedPart(makeMesh('printer_bed_carriage', bedCarriageGeo, matDark));
  bedCarriage.position.set(0, L.bedY - 0.016 * S, 0.01 * S);
  animGroup.add(bedCarriage);
  bedCarriageGeo.dispose();

  const bedPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.014 * S, L.bedD, 0.005 * S, 1, 2.4));
  const bedPlate = markNamedPart(makeMesh('printer_build_plate', bedPlateGeo, matSteel));
  bedPlate.position.set(0, L.bedY, 0.01 * S);
  animGroup.add(bedPlate);
  bedPlateGeo.dispose();

  mountSurfaceDecal('printer_bed_grid_decal', bedPlate, matBedGrid, [L.bedW * 0.90, L.bedD * 0.90], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const knobGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.014 * S, 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const knob = makeMesh(`bed_level_knob_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, knobGeo, matBrass);
      knob.position.set(sx * (L.bedW * 0.40), L.bedY - 0.032 * S, 0.01 * S + sz * (L.bedD * 0.40));
      animGroup.add(knob);
    }
  }
  knobGeo.dispose();

  const gantryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.018 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.4));
  const gantryMesh = markNamedPart(makeMesh('printer_x_gantry_rail', gantryGeo, matSteel));
  gantryMesh.position.set(0, L.gantryY, 0.01 * S);
  animGroup.add(gantryMesh);
  gantryGeo.dispose();

  const railBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.052 * S, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const block = makeMesh(`gantry_carriage_${sx > 0 ? 'l' : 'r'}`, railBlockGeo, matDark);
    block.position.set(sx * (L.innerW * 0.44), L.gantryY, 0.01 * S);
    animGroup.add(block);
  }
  railBlockGeo.dispose();

  const extruderSlideMax = L.innerW * 0.28;
  const extruderPivot = markNamedPart(mountPivotAtLocal('extruder_x_pivot', animGroup, [0, L.gantryY, 0.01 * S], {
    role: 'extruder_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-extruderSlideMax, extruderSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const extruderOffset = makeOffsetGroup(extruderPivot, 'extruder_x_offset', {
    rot: [0, 0, 0],
    pos: [openAmount * (extruderSlideMax * 0.65), 0, 0]
  });

  const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.105 * S, 0.078 * S, 0.014 * S, 2, 2.4));
  const shroudMesh = markNamedPart(makeMesh('printer_extruder_head', shroudGeo, matTrim));
  shroudMesh.position.set(0, -0.022 * S, 0.016 * S);
  extruderOffset.add(shroudMesh);
  shroudGeo.dispose();

  const fanRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14);
  const fanRing = makeMesh('extruder_fan_shroud', fanRingGeo, matDark);
  fanRing.position.set(0, -0.018 * S, 0.056 * S);
  extruderOffset.add(fanRing);
  fanRingGeo.dispose();

  const heaterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.020 * S, 0.034 * S, 0.004 * S, 1, 2.4));
  const heaterBlock = makeMesh('extruder_heater_block', heaterGeo, matSteel);
  heaterBlock.position.set(0, -0.082 * S, 0.012 * S);
  extruderOffset.add(heaterBlock);
  heaterGeo.dispose();

  const rNozzle = 0.011 * S;
  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.003 * S, 0], [rNozzle * 0.75, 0.014 * S], [rNozzle, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const nozzleMesh = markNamedPart(makeMesh('extruder_brass_nozzle', nozzleGeo, matBrass));
  nozzleMesh.position.set(0, -0.112 * S, 0.012 * S);
  extruderOffset.add(nozzleMesh);
  nozzleGeo.dispose();

  const nozGlowGeo = makeRoundedBox(0.032 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.0);
  const nozGlow = makeMesh('extruder_worklight', nozGlowGeo, matGlow, false);
  nozGlow.position.set(0, -0.072 * S, 0.038 * S);
  extruderOffset.add(nozGlow);
  nozGlowGeo.dispose();

  if (L.hasPrint) {
    const printBaseY = L.bedY + 0.007 * S;
    const brimGeo = makeLatheProfile([
      [0, 0], [0.074 * S, 0], [0.076 * S, 0.006 * S], [0.060 * S, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const brimMesh = makeMesh('printed_item_brim', brimGeo, matFilament);
    brimMesh.position.set(0, printBaseY, 0.01 * S);
    animGroup.add(brimMesh);
    brimGeo.dispose();

    const gearPts = makeCogPoints(8, 0.056 * S, 0.042 * S, 0.45);
    const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.046 * S, 0.005 * S, {
      axis: 'y', bevelSegments: 1
    }));
    const gearMesh = markNamedPart(makeMesh('printed_item_gear_base', gearGeo, matFilament));
    gearMesh.position.set(0, printBaseY + 0.006 * S, 0.01 * S);
    animGroup.add(gearMesh);
    gearGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const spireMesh = makeMesh('printed_item_crystal_top', spireGeo, matFilament);
    spireMesh.scale.set(0.95, 1.35, 0.95);
    spireMesh.position.set(0, printBaseY + 0.092 * S, 0.01 * S);
    animGroup.add(spireMesh);
    spireGeo.dispose();
  }

  const rearPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, L.chamberH * 0.44, 0.022 * S, 0.008 * S, 1, 2.4));
  const rearPanel = markNamedPart(makeMesh('printer_rear_panel', rearPanelGeo, matDark));
  rearPanel.position.set(0, L.chamberCenterY - 0.04 * S, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  mountSurfaceDecal('printer_rear_spec_plate', rearPanel, matRearPlate, [L.bodyW * 0.42, L.chamberH * 0.16], {
    face: '-z',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearFanGeo = new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 16);
  const rearFan = makeMesh('printer_rear_exhaust_fan', rearFanGeo, matTrim);
  rearFan.position.set(-L.bodyW * 0.18, L.chamberTopY - 0.085 * S, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearFan);
  rearFanGeo.dispose();

  const psuSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.046 * S, 0.020 * S, 0.006 * S, 1, 2.4));
  const psuSocket = makeMesh('printer_rear_psu_socket', psuSocketGeo, matRubber);
  psuSocket.position.set(L.bodyW * 0.24, L.footH + L.plinthH * 0.52, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(psuSocket);
  psuSocketGeo.dispose();

  if (L.hasSpool) {
    const spoolMountX = L.bodyW * 0.5 + 0.095 * S;
    const spoolMountY = L.chamberCenterY + 0.06 * S;
    const spoolMountZ = -0.02 * S;

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.4));
    const armMesh = markNamedPart(makeMesh('spool_holder_arm', armGeo, matDark));
    armMesh.position.set(L.bodyW * 0.5 + 0.052 * S, spoolMountY, spoolMountZ);
    animGroup.add(armMesh);
    armGeo.dispose();

    const spoolPivot = markNamedPart(mountPivotAtLocal('spool_pivot', animGroup, [spoolMountX, spoolMountY, spoolMountZ], {
      role: 'filament_spool',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const rSpool = 0.115 * S;
    const flangeGeo = makeLatheProfile([
      [0, -0.036 * S], [rSpool, -0.036 * S], [rSpool, -0.026 * S], [rSpool * 0.42, -0.024 * S],
      [rSpool * 0.42, 0.024 * S], [rSpool, 0.026 * S], [rSpool, 0.036 * S], [0, 0.036 * S]
    ], 18);
    const spoolFlange = markNamedPart(makeMesh('filament_spool_reel', flangeGeo, matDark));
    spoolFlange.rotation.z = -Math.PI * 0.5;
    spoolPivot.add(spoolFlange);
    flangeGeo.dispose();

    const coilGeo = makeLatheProfile([
      [0, -0.025 * S], [rSpool * 0.88, -0.025 * S], [rSpool * 0.90, 0], [rSpool * 0.88, 0.025 * S], [0, 0.025 * S]
    ], 18);
    const coilMesh = markNamedPart(makeMesh('filament_spool_coil', coilGeo, matFilament));
    coilMesh.rotation.z = -Math.PI * 0.5;
    spoolPivot.add(coilMesh);
    coilGeo.dispose();

    const couplerGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.026 * S, 10);
    const coupler = makeMesh('bowden_top_coupler', couplerGeo, matBrass);
    coupler.position.set(L.bodyW * 0.28, L.totalTopY + 0.008 * S, spoolMountZ);
    animGroup.add(coupler);
    couplerGeo.dispose();

    const bowdenGeo = makeTaperedTube([
      [spoolMountX, spoolMountY + rSpool * 0.86, spoolMountZ],
      [spoolMountX + 0.03 * S, L.totalTopY + 0.09 * S, spoolMountZ],
      [L.bodyW * 0.36, L.totalTopY + 0.12 * S, spoolMountZ],
      [L.bodyW * 0.28, L.totalTopY + 0.012 * S, spoolMountZ]
    ], 0.007 * S, 14, 8, { capEnds: true });
    const bowdenTube = markNamedPart(makeMesh('bowden_guide_tube', bowdenGeo, matSteel));
    animGroup.add(bowdenTube);
    bowdenGeo.dispose();
  }

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.chamberCenterY, L.doorHingeZ], {
    role: 'enclosure_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorW = L.bodyW - 0.036 * S;
  const doorH = L.chamberH - 0.028 * S;
  const railW = 0.032 * S;
  const railD = 0.018 * S;

  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, railW, railD, 0.005 * S, 1, 2.4));
  for (const [rTag, ry] of [['top', doorH * 0.5 - railW * 0.5], ['bot', -doorH * 0.5 + railW * 0.5]]) {
    const rail = makeMesh(`door_rail_${rTag}`, hRailGeo, matDark);
    rail.position.set(doorW * 0.5, ry, 0);
    doorOffset.add(rail);
  }
  hRailGeo.dispose();

  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, doorH - railW * 2 + 0.006 * S, railD, 0.005 * S, 1, 2.4));
  for (const [vTag, vx] of [['hinge', railW * 0.5], ['latch', doorW - railW * 0.5]]) {
    const vRail = makeMesh(`door_stile_${vTag}`, vRailGeo, matDark);
    vRail.position.set(vx, 0, 0);
    doorOffset.add(vRail);
  }
  vRailGeo.dispose();

  const paneGeo = makeRoundedBox(doorW - railW * 2 + 0.008 * S, doorH - railW * 2 + 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.0);
  const paneMesh = markNamedPart(makeMesh('door_acrylic_glass', paneGeo, matGlass, false));
  paneMesh.position.set(doorW * 0.5, 0, 0);
  doorOffset.add(paneMesh);
  paneGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.044 * S, 10);
  for (const [hIdx, hy] of [[1, doorH * 0.30], [2, -doorH * 0.30]]) {
    const hinge = makeMesh(`door_hinge_knuckle_${hIdx}`, hingeGeo, matSteel);
    hinge.position.set(0, hy, -0.004 * S);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.115 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const handleMesh = markNamedPart(makeMesh('door_pull_handle', handleGeo, matBrass));
  handleMesh.position.set(doorW - railW * 0.5, 0, 0.016 * S);
  doorOffset.add(handleMesh);
  handleGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.bedY + 0.012 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.02 * S, L.chamberCenterY, -0.02 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_printer_chassis',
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