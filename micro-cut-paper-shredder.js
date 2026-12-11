// Asset: micro_cut_paper_shredder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Office micro-cut paper shredder with pull-out waste bin (prismatic_slide), hinged safety feed lid (rigid_pivot), micro-cut cutter blades, and 512px status console.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'micro_cut_paper_shredder',
  name: 'Micro-Cut Paper Shredder',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'workstation_appliance',
    'openable_drawer',
    'hinged_safety_lid',
    'status_indicator',
    'customizable_colorway'
  ],
  sceneTags: ['office', 'shredder', 'paper_shredder', 'micro_cut', 'tech', 'appliance', 'workstation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the pull-out waste bin for shredded confetti or paper props',
    top_stack: 'Top deck of the shredder head for stacking folders or small office items',
    slot_1: 'Paper feed throat entry on the top housing for document sheets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'graphite_pro',
      options: ['graphite_pro', 'arctic_studio', 'retro_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.50,
      max: 0.78,
      step: 0.04
    },
    hasPaperFeedStack: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Graphite Pro Shredder',
      values: { colorway: 'graphite_pro', accentColor: '', binHeight: 0.64, hasPaperFeedStack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arctic Under-Desk',
      values: { colorway: 'arctic_studio', accentColor: '', binHeight: 0.50, hasPaperFeedStack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy-Duty Open Bin',
      values: { colorway: 'graphite_pro', accentColor: '', binHeight: 0.78, hasPaperFeedStack: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Standby',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', binHeight: 0.68, hasPaperFeedStack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Sage Clean Top',
      values: { colorway: 'retro_sage', accentColor: '#FF9E2C', binHeight: 0.72, hasPaperFeedStack: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ergonomic_mesh_office_chair',
    'multi_function_laser_printer',
    'desktop_document_organizer',
    'under_desk_rolling_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['graphite_pro', 'arctic_studio', 'retro_sage'], 'graphite_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.50, 0.78, 0.64);
  const hasPaperFeedStack = options.hasPaperFeedStack !== undefined ? Boolean(options.hasPaperFeedStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasPaperFeedStack, openAmount, nightMode, scale: S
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
    graphite_pro:  { body: '#363C46', head: '#2B3038', trim: '#22262E', metal: '#B8C4D0', steel: '#3A414A', led: '#00E5FF', paper: '#F6F4EE' },
    arctic_studio: { body: '#E6EBF0', head: '#D5DCE4', trim: '#464E59', metal: '#C4CFD9', steel: '#3E4652', led: '#2F81F7', paper: '#FFFDF8' },
    retro_sage:    { body: '#7C9386', head: '#5E7468', trim: '#363D39', metal: '#D4A24C', steel: '#3B4248', led: '#FF9E2C', paper: '#F7F1E1' }
  };
  const pal = PALETTES[colorway] || PALETTES.graphite_pro;
  const ledHex = resolveHex(accentColor, pal.led);

  const totalH = binHeight * S;
  const casterH = 0.044 * S;
  const plinthH = 0.032 * S;
  const headH = 0.128 * S;
  const seamH = 0.016 * S;
  const bodyW = 0.39 * S;
  const bodyD = 0.31 * S;
  const wallThick = 0.026 * S;
  const plinthTopY = casterH + plinthH;
  const binBayH = totalH - plinthTopY - seamH - headH;
  const seamCenterY = plinthTopY + binBayH + seamH * 0.5;
  const headCenterY = plinthTopY + binBayH + seamH + headH * 0.5;
  const headTopY = plinthTopY + binBayH + seamH + headH;
  const binW = bodyW - wallThick * 2 - 0.016 * S;
  const binH = binBayH - wallThick * 2 - 0.016 * S;
  const binD = bodyD - wallThick - 0.018 * S;
  const binStroke = bodyD * 0.72;
  const throatW = bodyW * 0.64;
  const throatD = 0.056 * S;
  const rCaster = 0.019 * S;
  const rRoller = 0.012 * S;

  const L = strictLayout({
    S, totalH, casterH, plinthH, headH, seamH, bodyW, bodyD, wallThick,
    plinthTopY, binBayH, seamCenterY, headCenterY, headTopY,
    binW, binH, binD, binStroke, throatW, throatD, rCaster, rRoller,
    hasPaperFeedStack
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const matBody = makeMat('mat_shredder_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.05, microKind: 'panel_lines'
  });
  const matHead = makeMat('mat_shredder_head', 'primary_surface', {
    color: pal.head, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_shredder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_shredder_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_shredder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_shredder_glass', 'glass_clear', {
    color: '#9EC5D8', roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matPaper = makeMat('mat_shredder_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matLed = makeMat('mat_shredder_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matConsoleDecal = makeCanvasDecal('mat_shredder_console', (ctx, w, h) => {
    ctx.fillStyle = '#14181F';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#384352';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#00E5FF';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('P-5 MICRO-CUT', 24, 48, w * 0.55);
    ctx.fillStyle = '#9BA8B8';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('12 SHEETS · 2x10mm', 24, 78, w * 0.58);
    const labels = ['REV', 'AUTO', 'FWD'];
    labels.forEach((lbl, idx) => {
      const bx = 304 + idx * 64;
      ctx.fillStyle = idx === 1 ? '#1E3446' : '#1E242E';
      ctx.fillRect(bx, 24, 54, 46);
      ctx.strokeStyle = idx === 1 ? '#00E5FF' : '#4E5B6E';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, 24, 54, 46);
      ctx.fillStyle = idx === 1 ? '#E6FAFF' : '#B8C4D0';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(lbl, bx + 27, 52, 46);
    });
    ctx.fillStyle = '#2B3340';
    ctx.fillRect(24, 96, w - 48, 12);
    ctx.fillStyle = '#3FB950';
    ctx.fillRect(24, 96, (w - 48) * 0.42, 12);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.12, transparent: false,
    dayEmissive: '#102430', dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
  });

  const matBinWindowBack = makeCanvasDecal('mat_shredder_confetti_view', (ctx, w, h) => {
    ctx.fillStyle = '#1E2229';
    ctx.fillRect(0, 0, w, h);
    const fillTop = Math.floor(h * (hasPaperFeedStack ? 0.34 : 0.68));
    ctx.fillStyle = '#DED9CE';
    ctx.fillRect(0, fillTop, w, h - fillTop);
    for (let i = 0; i < 160; i++) {
      const sx = ((i * 37) % (w - 14)) + 4;
      const sy = fillTop + ((i * 53) % Math.max(12, h - fillTop - 10));
      ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? '#C7C1B5' : '#A9B1BC';
      ctx.fillRect(sx, sy, 8 + (i % 5), 3);
    }
    ctx.strokeStyle = '#FF9E2C';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(8, Math.floor(h * 0.26));
    ctx.lineTo(w - 8, Math.floor(h * 0.26));
    ctx.stroke();
    ctx.fillStyle = '#FF9E2C';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MAX', w * 0.5, Math.floor(h * 0.22), w - 16);
  }, { width: 128, height: 256, roughness: 0.65, metalness: 0.02, transparent: false });

  const matSpecPlate = makeCanvasDecal('mat_shredder_spec_plate', (ctx, w, h) => {
    ctx.fillStyle = '#252A32';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#8C98A8';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#E6EDF3';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('MICRO-CUT PRO P5', 18, 36, w - 36);
    ctx.fillStyle = '#9BA8B8';
    ctx.font = '15px sans-serif';
    ctx.fillText('220-240V ~ 50Hz 480W', 18, 64, w - 36);
    ctx.fillText('DUTY: 30m ON / 45m OFF', 18, 88, w - 36);
    ctx.fillStyle = '#D4A24C';
    ctx.fillText('DIN 66399 · P-5 / T-5', 18, 112, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.graphite_pro;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_shredder_body) matByName.mat_shredder_body.color.set(p.body);
    if (matByName.mat_shredder_head) matByName.mat_shredder_head.color.set(p.head);
    if (matByName.mat_shredder_trim) matByName.mat_shredder_trim.color.set(p.trim);
    if (matByName.mat_shredder_metal) matByName.mat_shredder_metal.color.set(p.metal);
    if (matByName.mat_shredder_steel) matByName.mat_shredder_steel.color.set(p.steel);
    if (matByName.mat_shredder_paper) matByName.mat_shredder_paper.color.set(p.paper);
    if (matByName.mat_shredder_led) {
      matByName.mat_shredder_led.color.set(gHex);
      setDayEmissive(matByName.mat_shredder_led, gHex, 0.24);
      setNightEmissive(matByName.mat_shredder_led, gHex, 1.45);
    }
    if (matByName.mat_shredder_console) {
      setDayEmissive(matByName.mat_shredder_console, '#102430', 0.18);
      setNightEmissive(matByName.mat_shredder_console, gHex, 0.55);
    }
  });

  // 1. Base Plinth & 4 Rolling Swivel Casters
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, L.plinthH, L.bodyD + 0.024 * S, 0.010 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('shredder_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const wheelGeo = new THREE.CylinderGeometry(L.rCaster, L.rCaster, 0.018 * S, 12);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.026 * S, 0.005 * S, 1, 2.5));
  const hubGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.022 * S, 8);
  hubGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.036 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.036 * S);
      const wheel = markNamedPart(makeMesh(`shredder_caster_wheel_${tag}`, wheelGeo, matTrim));
      wheel.position.set(cx, L.rCaster, cz);
      const hub = makeMesh(`shredder_caster_hub_${tag}`, hubGeo, matMetal);
      hub.position.set(cx, L.rCaster, cz);
      const yoke = makeMesh(`shredder_caster_yoke_${tag}`, yokeGeo, matSteel);
      yoke.position.set(cx, L.casterH - 0.004 * S, cz);
      animGroup.add(wheel, hub, yoke);
    }
  }
  wheelGeo.dispose(); yokeGeo.dispose(); hubGeo.dispose();

  // 2. Main Cabinet Shell (True Hollow Front Bay via makeRecessedPanel +z)
  const cabGeo = makeRecessedPanel(L.bodyW, L.binBayH, L.bodyD, L.wallThick, L.bodyD - L.wallThick, 0.012 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('shredder_cabinet_shell', cabGeo, matBody));
  cabMesh.position.set(0, L.plinthTopY + L.binBayH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const sideAccentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.binBayH * 0.78, L.bodyD * 0.62, 0.004 * S, 1, smooth));
  const sideRailGeo = makeRoundedBox(0.008 * S, L.binBayH * 0.72, 0.014 * S, 0.003 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideAccent = makeMesh(`shredder_side_trim_${tag}`, sideAccentGeo, matHead);
    sideAccent.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), L.plinthTopY + L.binBayH * 0.5, -0.01 * S);
    const sideRail = makeMesh(`shredder_side_rail_${tag}`, sideRailGeo, matMetal);
    sideRail.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.plinthTopY + L.binBayH * 0.5, L.bodyD * 0.24);
    animGroup.add(sideAccent, sideRail);
  }
  sideAccentGeo.dispose(); sideRailGeo.dispose();

  // 3. Head Collar Seam & Upper Shredder Motor Housing
  const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.014 * S, L.seamH + 0.008 * S, L.bodyD - 0.014 * S, 0.005 * S, 1, 2.5));
  const seamMesh = makeMesh('shredder_head_seam', seamGeo, matMetal);
  seamMesh.position.set(0, L.seamCenterY, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.008 * S, L.headH, L.bodyD + 0.008 * S, 0.018 * S, 2, smooth, 0.96));
  const headMesh = markNamedPart(makeMesh('shredder_motor_head', headGeo, matHead));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Top Paper Feed Throat & Serrated Micro-Cut Steel Blades
  const throatGeo = makeRecessedPanel(L.throatW, 0.036 * S, L.throatD, 0.012 * S, 0.028 * S, 0.005 * S, { upAxis: '+y' });
  const throatMesh = markNamedPart(makeMesh('shredder_feed_throat', throatGeo, matTrim));
  throatMesh.position.set(-0.024 * S, L.headTopY - 0.012 * S, -0.008 * S);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const rollerGeo = new THREE.CylinderGeometry(L.rRoller, L.rRoller, L.throatW - 0.028 * S, 10);
  rollerGeo.rotateZ(Math.PI * 0.5);
  const cogGeo = makeBeveledExtrude(makeCogPoints(10, L.rRoller * 1.18, L.rRoller * 0.82, 0.45), 0.007 * S, 0.0015 * S, { axis: 'x', bevelSegments: 1 });
  for (const [rIdx, rz] of [[1, -0.019 * S], [2, 0.003 * S]]) {
    const roller = makeMesh(`shredder_cutter_shaft_${rIdx}`, rollerGeo, matSteel);
    roller.position.set(-0.024 * S, L.headTopY - 0.018 * S, rz);
    animGroup.add(roller);
    for (let c = 0; c < 6; c++) {
      const cx = -0.024 * S - (L.throatW * 0.36) + c * (L.throatW * 0.72 / 5);
      const blade = makeMesh(`shredder_blade_${rIdx}_${c}`, cogGeo, matMetal);
      blade.position.set(cx, L.headTopY - 0.018 * S, rz);
      animGroup.add(blade);
    }
  }
  rollerGeo.dispose(); cogGeo.dispose();

  // Secondary Asymmetric CD / Credit Card Slot on Right Side of Head
  const cardSlotGeo = makeRecessedPanel(0.088 * S, 0.024 * S, 0.026 * S, 0.007 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' });
  const cardSlot = markNamedPart(makeMesh('shredder_card_slot', cardSlotGeo, matTrim));
  cardSlot.position.set(L.bodyW * 0.32, L.headTopY - 0.006 * S, -0.008 * S);
  animGroup.add(cardSlot);
  cardSlotGeo.dispose();

  // Angled Front Control Console, 512px OLED/Touch Decal & Status LED Strip
  const consoleW = L.bodyW * 0.78;
  const consoleH = 0.046 * S;
  const consoleD = 0.068 * S;
  const consoleBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(consoleW, consoleH, consoleD, 0.008 * S, 2, smooth));
  const consoleBezel = markNamedPart(makeMesh('shredder_control_console', consoleBezelGeo, matTrim));
  consoleBezel.position.set(0, L.headTopY - 0.010 * S, L.bodyD * 0.31);
  consoleBezel.rotation.x = 0.38;
  animGroup.add(consoleBezel);
  consoleBezelGeo.dispose();

  mountSurfaceDecal('shredder_console_screen', consoleBezel, matConsoleDecal, [consoleW * 0.88, consoleD * 0.74], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: consoleBezel
  });

  const ledBarGeo = makeRoundedBox(consoleW * 0.56, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('shredder_status_led', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.headTopY - 0.032 * S, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const powerKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const powerKnob = makeMesh('shredder_power_switch', powerKnobGeo, matMetal);
  powerKnob.position.set(L.bodyW * 0.34, L.headTopY + 0.002 * S, L.bodyD * 0.30);
  animGroup.add(powerKnob);
  powerKnobGeo.dispose();

  // 4. Hinged Top Safety Feed Lid (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPreviewOpen = hasPaperFeedStack ? Math.max(openAmount, 0.62) : openAmount;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [-0.024 * S, L.headTopY + 0.005 * S, -L.throatD * 0.5 - 0.020 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: lidPreviewOpen
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-lidPreviewOpen * 1.15, 0, 0] });

  const lidW = L.throatW + 0.028 * S;
  const lidD = L.throatD + 0.036 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, 0.014 * S, lidD, 0.005 * S, 2, smooth));
  const lidMesh = markNamedPart(makeMesh('shredder_safety_lid', lidGeo, matHead));
  lidMesh.position.set(0, 0.007 * S, lidD * 0.5);
  const lidLipGeo = makeRoundedBox(lidW * 0.44, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const lidLip = makeMesh('shredder_lid_grip_lip', lidLipGeo, matMetal);
  lidLip.position.set(0, 0.014 * S, lidD - 0.010 * S);
  lidOff.add(lidMesh, lidLip);
  lidGeo.dispose(); lidLipGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.026 * S, 8);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`shredder_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matSteel);
    kn.position.set(-0.024 * S + sx * (lidW * 0.38), L.headTopY + 0.004 * S, -L.throatD * 0.5 - 0.020 * S);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // Optional Structure Knob: Mid-Feed Paper Stack & Rear Paper Guide
  if (hasPaperFeedStack) {
    const sheetW = L.throatW * 0.78;
    const sheetH = 0.165 * S;
    for (let i = 0; i < 3; i++) {
      const sheetGeo = makeSubdividedSheet(sheetW, sheetH, 0.003 * S, {
        segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
        curveZ: -0.022 * S - i * 0.004 * S, slopeZ: -0.032 * S, centered: false
      });
      const sheet = markNamedPart(makeMesh(`shredder_paper_sheet_${i + 1}`, sheetGeo, matPaper));
      sheet.position.set(-0.024 * S + (i - 1) * 0.004 * S, L.headTopY - 0.022 * S, -0.008 * S + (i - 1) * 0.006 * S);
      sheet.rotation.y = (i - 1) * 0.025;
      animGroup.add(sheet);
      sheetGeo.dispose();
    }
    const guideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.throatW * 0.86, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.4));
    const guideBar = makeMesh('shredder_feed_guide_bar', guideBarGeo, matMetal);
    guideBar.position.set(-0.024 * S, L.headTopY + 0.012 * S, -L.throatD * 0.5 - 0.044 * S);
    animGroup.add(guideBar);
    guideBarGeo.dispose();
  }

  // 5. Pull-Out Waste Bin Drawer (prismatic_slide, Zeroed Rest Pose)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bin_pivot', animGroup, [0, L.plinthTopY + L.binBayH * 0.5, L.bodyD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.binStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bin_offset', { pos: [0, 0, openAmount * L.binStroke] });

  const binBoxGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.016 * S, L.binH * 0.86, 0.009 * S, { upAxis: '+y' });
  const binBox = markNamedPart(makeMesh('shredder_waste_bin_tub', binBoxGeo, matTrim));
  binBox.position.set(0, 0, -L.binD * 0.5 - 0.008 * S);
  drawerOff.add(binBox);
  binBoxGeo.dispose();

  // Shredded Confetti Mound Inside Hollow Bin Cavity
  const confettiScaleY = hasPaperFeedStack ? 0.52 : 0.24;
  const confettiGeo = makeSmoothBlob(L.binW * 0.34, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.6, scaleX: 1.18, scaleY: confettiScaleY, scaleZ: 0.82, seed: 19
  });
  const confettiMound = markNamedPart(makeMesh('shredder_confetti_mound', confettiGeo, matPaper));
  confettiMound.position.set(0, -L.binH * 0.28 + (hasPaperFeedStack ? 0.048 * S : 0.014 * S), -L.binD * 0.5 - 0.008 * S);
  drawerOff.add(confettiMound);
  confettiGeo.dispose();

  // Bin Front Fascia, Recessed Viewing Window & Ergonomic Handle
  const fasciaW = L.bodyW - 0.016 * S;
  const fasciaH = L.binBayH - 0.016 * S;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, 0.022 * S, 0.010 * S, 2, smooth));
  const fasciaMesh = markNamedPart(makeMesh('shredder_bin_fascia', fasciaGeo, matBody));
  fasciaMesh.position.set(0, 0, 0.009 * S);
  drawerOff.add(fasciaMesh);
  fasciaGeo.dispose();

  const winW = fasciaW * 0.26;
  const winH = fasciaH * 0.58;
  const winFrameGeo = makeRecessedPanel(winW + 0.022 * S, winH + 0.022 * S, 0.016 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const winFrame = markNamedPart(makeMesh('shredder_window_frame', winFrameGeo, matTrim));
  winFrame.position.set(0, -0.016 * S, 0.021 * S);
  drawerOff.add(winFrame);
  winFrameGeo.dispose();

  mountSurfaceDecal('shredder_window_fill_view', winFrame, matBinWindowBack, [winW * 0.94, winH * 0.94], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.007 * S,
    surfaceOffset: 0.002 * S,
    parent: drawerOff
  });

  const winGlassGeo = makeRoundedBox(winW, winH, 0.004 * S, 0.002 * S, 1, 2.4);
  const winGlass = markNamedPart(makeMesh('shredder_window_glass', winGlassGeo, matGlass, false));
  winGlass.position.set(0, -0.016 * S, 0.027 * S);
  drawerOff.add(winGlass);
  winGlassGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW * 0.52, 0.022 * S, 0.024 * S, 0.007 * S, 2, 2.5));
  const handleBar = markNamedPart(makeMesh('shredder_bin_handle', handleBarGeo, matMetal));
  handleBar.position.set(0, fasciaH * 0.36, 0.028 * S);
  drawerOff.add(handleBar);
  handleBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `shredder_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * (fasciaW * 0.21), fasciaH * 0.36, 0.012 * S],
      [sx * (fasciaW * 0.21), fasciaH * 0.36, 0.028 * S],
      0.007 * S, matSteel, { parent: drawerOff, embed: 0.006 * S }
    );
  }

  // 6. Back-3/4 Industrial Detail: Louvered Exhaust Bay, IEC Power Inlet, Master Switch & Cord Cleats
  const ventW = L.bodyW * 0.68;
  const ventH = L.binBayH * 0.42;
  const rearVentGeo = makeRecessedPanel(ventW, ventH, 0.018 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('shredder_rear_vent_bay', rearVentGeo, matTrim));
  rearVent.position.set(0, L.plinthTopY + L.binBayH * 0.64, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const slatGeo = makeRoundedBox(ventW - 0.032 * S, 0.010 * S, 0.014 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const sy = L.plinthTopY + L.binBayH * 0.64 + (i - 2) * (ventH * 0.16);
    const slat = makeMesh(`shredder_rear_louver_${i + 1}`, slatGeo, matHead);
    slat.position.set(0, sy, -L.bodyD * 0.5 - 0.006 * S);
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const rearServicePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.46, 0.072 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  const rearServicePlate = makeMesh('shredder_rear_power_panel', rearServicePlateGeo, matTrim);
  rearServicePlate.position.set(L.bodyW * 0.16, L.plinthTopY + 0.074 * S, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(rearServicePlate);
  rearServicePlateGeo.dispose();

  const iecSocketGeo = makeRecessedPanel(0.036 * S, 0.026 * S, 0.014 * S, 0.005 * S, 0.010 * S, 0.002 * S, { upAxis: '-z' });
  const iecSocket = makeMesh('shredder_iec_inlet', iecSocketGeo, matSteel);
  iecSocket.position.set(L.bodyW * 0.24, L.plinthTopY + 0.074 * S, -L.bodyD * 0.5 - 0.011 * S);
  const masterSwitchGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const masterSwitch = makeMesh('shredder_rear_master_switch', masterSwitchGeo, matMetal);
  masterSwitch.position.set(L.bodyW * 0.07, L.plinthTopY + 0.074 * S, -L.bodyD * 0.5 - 0.012 * S);
  masterSwitch.rotation.x = 0.22;
  animGroup.add(iecSocket, masterSwitch);
  iecSocketGeo.dispose(); masterSwitchGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  for (const [cIdx, cy] of [[1, L.plinthTopY + 0.135 * S], [2, L.plinthTopY + 0.055 * S]]) {
    const cleat = makeMesh(`shredder_cord_cleat_${cIdx}`, cleatGeo, matSteel);
    cleat.position.set(-L.bodyW * 0.26, cy, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const rearGripGeo = makeRecessedPanel(L.bodyW * 0.44, 0.036 * S, 0.018 * S, 0.008 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearGrip = makeMesh('shredder_rear_carry_grip', rearGripGeo, matTrim);
  rearGrip.position.set(0, L.headCenterY, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearGrip);
  rearGripGeo.dispose();

  mountSurfaceDecal('shredder_rear_spec_decal', cabMesh, matSpecPlate, [0.135 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0, -L.binBayH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOff, [0, -L.binH * 0.10, -L.binD * 0.5 - 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.headTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-0.024 * S, L.headTopY + 0.01 * S, -0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_shredder_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_shredder_bin',
    type: 'box',
    parentNode: drawerOff,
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