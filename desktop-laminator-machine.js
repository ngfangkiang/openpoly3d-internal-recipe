// Asset: desktop_laminator_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Desktop thermal laminator with hinged roller-inspection cover, dual silicone rollers, OLED console, and optional laminating pouch.

export const meta = {
  id: 'desktop_laminator_machine',
  name: 'Desktop Thermal Laminator Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_service_cover', 'thermal_appliance', 'customizable_colorway'],
  sceneTags: ['laminator', 'office', 'appliance', 'retro_tech', 'desk_prop', 'stationery', 'thermal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Internal thermal roller bay accessible when the top service cover is opened',
    top_stack: 'Top deck of the laminator cover for resting paper stacks or small desk accessories',
    slot_1: 'Front paper feed tray center for aligning incoming documents and laminating pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_ivory',
      options: ['studio_ivory', 'graphite_pro', 'mint_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    feedWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.40,
      max: 0.68,
      step: 0.04
    },
    hasLaminateSheet: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Ivory A4 Laminator',
      values: { colorway: 'studio_ivory', accentColor: '', feedWidth: 0.52, hasLaminateSheet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Desktop Unit',
      values: { colorway: 'mint_retro', accentColor: '', feedWidth: 0.40, hasLaminateSheet: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide A3 Pro Open Bay',
      values: { colorway: 'graphite_pro', accentColor: '', feedWidth: 0.68, hasLaminateSheet: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Thermal Night Mode',
      values: { colorway: 'graphite_pro', accentColor: '#00E5FF', feedWidth: 0.56, hasLaminateSheet: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Retro Empty Standby',
      values: { colorway: 'mint_retro', accentColor: '#FF9E2C', feedWidth: 0.60, hasLaminateSheet: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'paper_guillotine_trimmer',
    'desktop_office_shredder',
    'retro_label_maker',
    'thermal_receipt_printer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_ivory', 'graphite_pro', 'mint_retro'], 'studio_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const feedWidth = clamp(options.feedWidth, 0.40, 0.68, 0.52);
  const hasLaminateSheet = options.hasLaminateSheet !== undefined ? Boolean(options.hasLaminateSheet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, feedWidth, hasLaminateSheet, openAmount, nightMode, scale: scaleVal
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
    studio_ivory: { body: '#EAE4D7', trim: '#2E343D', metal: '#BCC7D4', roller: '#C95B3C', accent: '#2F6FD6', led: '#00E5FF', heater: '#FF7A29' },
    graphite_pro: { body: '#3F4652', trim: '#1F232A', metal: '#B8C4D0', roller: '#D4623F', accent: '#E0523C', led: '#3FB950', heater: '#FF8C32' },
    mint_retro:   { body: '#82B5A6', trim: '#2C3836', metal: '#D4C9B4', roller: '#C85A3A', accent: '#E68A3E', led: '#FF9E2C', heater: '#FF6E24' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_ivory;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = feedWidth * S;
  const bodyH = 0.132 * S;
  const bodyD = 0.235 * S;
  const footH = 0.016 * S;
  const baseH = 0.040 * S;
  const upperH = bodyH - baseH;
  const cheekW = 0.028 * S;
  const ctrlW = Math.max(0.105 * S, bodyW * 0.21);
  const bayW = bodyW - ctrlW - cheekW * 1.4;
  const bayX = (bodyW * 0.5 - cheekW * 0.7) - bayW * 0.5;
  const ctrlX = -bodyW * 0.5 + cheekW * 0.7 + ctrlW * 0.5;
  const slotW = bayW * 0.88;
  const slotH = 0.018 * S;
  const coverH = 0.024 * S;
  const coverD = bodyD * 0.56;
  const lidHingeY = footH + bodyH - 0.004 * S;
  const lidHingeZ = -bodyD * 0.28;
  const trayD = 0.115 * S;
  const rearRampD = 0.095 * S;
  const rRoller = 0.016 * S;
  const rFoot = 0.019 * S;
  const rDial = 0.018 * S;
  const rLed = 0.0055 * S;
  const rHinge = 0.009 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, baseH, upperH, cheekW, ctrlW, bayW, bayX, ctrlX,
    slotW, slotH, coverH, coverD, lidHingeY, lidHingeZ, trayD, rearRampD,
    rRoller, rFoot, rDial, rLed, rHinge, smooth
  });

  const matBody = makeMat('mat_lam_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lam_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.03, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_lam_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRoller = makeMat('mat_lam_roller', 'secondary_trim', {
    color: pal.roller, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_lam_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.46, metalness: 0.06
  });
  const matPaper = makeMat('mat_lam_paper', 'primary_surface', {
    color: '#FAF6EC', roughness: 0.88, metalness: 0.0
  });
  const matGlass = makeMat('mat_lam_film', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_lam_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHeater = makeMat('mat_lam_heater', 'emissive_core', {
    color: pal.heater, roughness: 0.18, metalness: 0.10,
    emissive: pal.heater, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: pal.heater, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.heater, nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_ivory;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_lam_body) matByName.mat_lam_body.color.set(p.body);
    if (matByName.mat_lam_trim) matByName.mat_lam_trim.color.set(p.trim);
    if (matByName.mat_lam_metal) matByName.mat_lam_metal.color.set(p.metal);
    if (matByName.mat_lam_roller) matByName.mat_lam_roller.color.set(p.roller);
    if (matByName.mat_lam_accent) matByName.mat_lam_accent.color.set(aHex);
    if (matByName.mat_lam_led) {
      matByName.mat_lam_led.color.set(lHex);
      setDayEmissive(matByName.mat_lam_led, lHex, 0.32);
      setNightEmissive(matByName.mat_lam_led, lHex, 1.45);
    }
    if (matByName.mat_lam_heater) {
      matByName.mat_lam_heater.color.set(p.heater);
      setDayEmissive(matByName.mat_lam_heater, p.heater, 0.14);
      setNightEmissive(matByName.mat_lam_heater, p.heater, 1.25);
    }
  });

  // 1. Anti-slip rubber feet & lower plinth chassis
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.86, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lam_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.bodyW - 0.012 * S, L.baseH, L.bodyD - 0.010 * S, 0.012 * S, 2, L.smooth, 1.03);
  const plinthMesh = markNamedPart(makeMesh('lam_chassis_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main upper body: hollow recessed thermal roller bay (+X/center) + solid control console (-X)
  const bayShellGeo = makeRecessedPanel(
    L.bayW, L.upperH, L.bodyD,
    0.022 * S, L.upperH * 0.68, 0.012 * S,
    { upAxis: '+y' }
  );
  const bayShell = markNamedPart(makeMesh('lam_roller_bay_shell', bayShellGeo, matBody));
  bayShell.position.set(L.bayX, L.footH + L.baseH + L.upperH * 0.5 - 0.006 * S, 0);
  animGroup.add(bayShell);
  bayShellGeo.dispose();

  const ctrlBodyGeo = makeRoundedBox(L.ctrlW + 0.016 * S, L.upperH + 0.006 * S, L.bodyD - 0.004 * S, 0.014 * S, 2, L.smooth);
  const ctrlBody = markNamedPart(makeMesh('lam_control_housing', ctrlBodyGeo, matBody));
  ctrlBody.position.set(L.ctrlX, L.footH + L.baseH + L.upperH * 0.5 - 0.003 * S, 0);
  animGroup.add(ctrlBody);
  ctrlBodyGeo.dispose();

  // Streamlined side end-cap cheeks (Beveled Extrude along X for organic appliance profile)
  const cheekPts = [
    [-L.bodyD * 0.50, -L.bodyH * 0.44],
    [ L.bodyD * 0.50, -L.bodyH * 0.44],
    [ L.bodyD * 0.47,  L.bodyH * 0.16],
    [ L.bodyD * 0.24,  L.bodyH * 0.48],
    [-L.bodyD * 0.34,  L.bodyH * 0.48],
    [-L.bodyD * 0.49,  L.bodyH * 0.22]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  for (const sgn of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`lam_side_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBody));
    cheek.position.set(sgn * (L.bodyW * 0.5 - L.cheekW * 0.35), L.footH + L.bodyH * 0.5, 0);
    animGroup.add(cheek);

    const sideGrip = makeMesh(
      `lam_side_grip_${sgn > 0 ? 'l' : 'r'}`,
      makeRoundedBox(0.010 * S, 0.022 * S, L.bodyD * 0.44, 0.004 * S, 1, 2.5),
      matTrim
    );
    sideGrip.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.bodyH * 0.38, 0);
    animGroup.add(sideGrip);
  }
  cheekGeo.dispose();

  // Accent collar stripe separating control console & roller bay
  const accentStrip = makeMesh(
    'lam_accent_stripe',
    bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.upperH + 0.010 * S, L.bodyD + 0.006 * S, 0.004 * S, 1, 2.6)),
    matAccent
  );
  accentStrip.position.set(L.ctrlX + L.ctrlW * 0.5 + 0.004 * S, L.footH + L.baseH + L.upperH * 0.5 - 0.002 * S, 0);
  animGroup.add(accentStrip);

  // 3. Front feed throat, brushed steel entry lip, ruler decal & folding feed tray (+Z)
  const frontBezel = markNamedPart(makeMesh(
    'lam_front_slot_bezel',
    makeRecessedPanel(L.slotW + 0.036 * S, L.slotH + 0.026 * S, 0.026 * S, 0.012 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' }),
    matTrim
  ));
  frontBezel.position.set(L.bayX, L.footH + L.baseH + 0.024 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(frontBezel);

  const entryLip = makeMesh(
    'lam_entry_steel_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.slotW + 0.024 * S, 0.009 * S, 0.024 * S, 0.003 * S, 1, 2.6)),
    matMetal
  );
  entryLip.position.set(L.bayX, L.footH + L.baseH + 0.010 * S, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(entryLip);

  const feedTray = markNamedPart(makeMesh(
    'lam_front_feed_tray',
    makeRoundedBox(L.slotW + 0.030 * S, 0.012 * S, L.trayD, 0.005 * S, 2, 2.5),
    matBody
  ));
  feedTray.position.set(L.bayX, L.footH + L.baseH - 0.004 * S, L.bodyD * 0.5 + L.trayD * 0.5 - 0.012 * S);
  feedTray.rotation.x = 0.09;
  animGroup.add(feedTray);

  // Sliding paper width guides on feed tray
  const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, L.trayD * 0.72, 0.003 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const guide = makeMesh(`lam_paper_guide_${sgn > 0 ? 'l' : 'r'}`, guideGeo, matTrim);
    guide.position.set(L.bayX + sgn * (L.slotW * 0.42), L.footH + L.baseH + 0.006 * S, L.bodyD * 0.5 + L.trayD * 0.48 - 0.010 * S);
    guide.rotation.x = 0.09;
    animGroup.add(guide);
  }
  guideGeo.dispose();

  // Millimeter ruler decal mounted cleanly on top of feed tray
  const matRulerDecal = makeCanvasDecal('mat_lam_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(14, h * 0.25);
    ctx2d.lineTo(w - 14, h * 0.25);
    ctx2d.stroke();
    for (let i = 0; i <= 20; i++) {
      const tx = 18 + (i / 20) * (w - 36);
      const tickH = i % 5 === 0 ? h * 0.42 : h * 0.22;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h * 0.25);
      ctx2d.lineTo(tx, h * 0.25 + tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('A4  |  B5  |  LETTER  |  MAX 125 MIC', w * 0.5, h * 0.86, w - 28);
  }, { width: 512, height: 64, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('lam_ruler_strip', feedTray, matRulerDecal, [L.slotW * 0.84, 0.024 * S], {
    face: '+y',
    offsetUV: [0, -L.trayD * 0.24],
    surfaceOffset: 0.0035 * S,
    parent: feedTray
  });

  // 4. Asymmetric Control Console (-X side): Recessed OLED display, tactile buttons, rotary dial, LEDs & ABS lever
  const consoleTopY = L.footH + L.bodyH;
  const oledFrame = markNamedPart(makeMesh(
    'lam_oled_bezel',
    makeRecessedPanel(L.ctrlW * 0.80, 0.016 * S, 0.056 * S, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' }),
    matTrim
  ));
  oledFrame.position.set(L.ctrlX, consoleTopY + 0.002 * S, -0.044 * S);
  animGroup.add(oledFrame);

  const matOledDecal = makeCanvasDecal('mat_lam_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1117';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('135°C', 22, 82, w - 44);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('READY · 5 MIL', 22, 132, w - 44);
    ctx2d.fillStyle = '#8FA3B8';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('HOT ROLLER OK', 22, 174, w - 44);
  }, {
    width: 256, height: 192, roughness: 0.14, metalness: 0.08, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('lam_oled_screen', oledFrame, matOledDecal, [L.ctrlW * 0.68, 0.042 * S], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    insideRecess: true,
    recessDepth: 0.005 * S,
    parent: animGroup
  });

  // Rotary temperature dial
  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial * 0.96, 0.015 * S],
    [L.rDial * 0.80, 0.020 * S],
    [0, 0.020 * S]
  ], 16);
  const dialMesh = markNamedPart(makeMesh('lam_temp_dial', dialGeo, matMetal));
  dialMesh.position.set(L.ctrlX, consoleTopY - 0.002 * S, 0.018 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const dialPointer = makeMesh('lam_dial_pointer', makeRoundedBox(0.004 * S, 0.004 * S, L.rDial * 0.72, 0.0015 * S, 1, 2.4), matAccent);
  dialPointer.position.set(L.ctrlX, consoleTopY + 0.019 * S, 0.023 * S);
  animGroup.add(dialPointer);

  // Tactile mode buttons & dual status LEDs
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5));
  for (const [bIdx, bx] of [[1, -0.022 * S], [2, 0.0], [3, 0.022 * S]]) {
    const btn = makeMesh(`lam_mode_btn_${bIdx}`, btnGeo, bIdx === 2 ? matAccent : matTrim);
    btn.position.set(L.ctrlX + bx, consoleTopY + 0.003 * S, 0.062 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
  for (const [lIdx, lx, isHeater] of [[1, -0.016 * S, false], [2, 0.016 * S, true]]) {
    const led = makeMesh(`lam_status_led_${lIdx}`, ledGeo, isHeater ? matHeater : matLed, false);
    led.position.set(L.ctrlX + lx, consoleTopY + 0.003 * S, 0.088 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // Articulated ABS Jam-Release Lever on -X side flank
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.ctrlX - L.ctrlW * 0.46, L.footH + L.baseH + L.upperH * 0.56, -0.035 * S], {
    role: 'jam_release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 20] },
    defaultOpenRatio: 0
  }));
  const leverArm = makeMesh('lam_release_lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.5)), matMetal);
  leverArm.position.set(-0.008 * S, 0, 0.018 * S);
  const leverKnob = makeMesh('lam_release_lever_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4)), matAccent);
  leverKnob.position.set(-0.012 * S, 0, 0.042 * S);
  leverPivot.add(leverArm, leverKnob);

  // 5. Internal Dual Thermal Silicone Rollers + Quartz Heater Tube (inside hollow bay)
  const rollerLen = L.bayW - 0.056 * S;
  const rollerGeo = makeLatheProfile([
    [0, -rollerLen * 0.5],
    [L.rRoller * 0.55, -rollerLen * 0.5],
    [L.rRoller * 0.55, -rollerLen * 0.46],
    [L.rRoller, -rollerLen * 0.45],
    [L.rRoller,  rollerLen * 0.45],
    [L.rRoller * 0.55,  rollerLen * 0.46],
    [L.rRoller * 0.55,  rollerLen * 0.5],
    [0,  rollerLen * 0.5]
  ], 14);

  const rollerFrontPivot = markNamedPart(mountPivotAtLocal('roller_front_pivot', animGroup, [L.bayX, L.footH + L.baseH + L.upperH * 0.54, 0.022 * S], {
    role: 'thermal_roller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const rollerFront = makeMesh('lam_roller_front', rollerGeo, matRoller);
  rollerFront.rotation.z = -Math.PI * 0.5;
  rollerFrontPivot.add(rollerFront);

  const rollerRearPivot = markNamedPart(mountPivotAtLocal('roller_rear_pivot', animGroup, [L.bayX, L.footH + L.baseH + L.upperH * 0.54, -0.028 * S], {
    role: 'thermal_roller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const rollerRear = makeMesh('lam_roller_rear', rollerGeo, matRoller);
  rollerRear.rotation.z = -Math.PI * 0.5;
  rollerRearPivot.add(rollerRear);
  rollerGeo.dispose();

  const heaterTubeGeo = makeLatheProfile([
    [0, -rollerLen * 0.44],
    [0.007 * S, -rollerLen * 0.44],
    [0.007 * S,  rollerLen * 0.44],
    [0,  rollerLen * 0.44]
  ], 10);
  const heaterTube = makeMesh('lam_quartz_heater_bar', heaterTubeGeo, matHeater, false);
  heaterTube.rotation.z = -Math.PI * 0.5;
  heaterTube.position.set(L.bayX, L.footH + L.baseH + L.upperH * 0.36, -0.003 * S);
  animGroup.add(heaterTube);
  heaterTubeGeo.dispose();

  // 6. Hinged Top Roller-Inspection Cover (lid_pivot at upper-rear rim, zeroed rest pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bayX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const coverGeo = makeRoundedBox(L.bayW - 0.012 * S, L.coverH, L.coverD, 0.009 * S, 2, L.smooth);
  const coverMesh = markNamedPart(makeMesh('lam_top_cover', coverGeo, matBody));
  coverMesh.position.set(0, L.coverH * 0.32, L.coverD * 0.5);
  lidOffset.add(coverMesh);
  coverGeo.dispose();

  const coverGrip = makeMesh(
    'lam_cover_lift_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.38, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
    matMetal
  );
  coverGrip.position.set(0, L.coverH * 0.52, L.coverD + 0.004 * S);
  lidOffset.add(coverGrip);

  // Twin rear knuckle hinges bridging cover to chassis
  const hingeGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rHinge, -0.014 * S],
    [L.rHinge,  0.014 * S],
    [0,  0.014 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`lam_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    knuckle.rotation.z = -Math.PI * 0.5;
    knuckle.position.set(sgn * (L.bayW * 0.32), 0.002 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // Top brand & thermal caution badge decal on hinged cover
  const matTopBadge = makeCanvasDecal('mat_lam_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E68A3E';
    ctx2d.fillRect(0, 0, 18, h);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('THERMO-PRO L400', 34, 48, w - 50);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('DUAL HEATED ROLLER · CAUTION HOT', 34, 80, w - 50);
  }, { width: 512, height: 104, roughness: 0.34, metalness: 0.16 });
  mountSurfaceDecal('lam_top_brand_badge', coverMesh, matTopBadge, [L.bayW * 0.62, 0.044 * S], {
    face: '+y',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  // 7. Rear Exit Chute, Cooling Louvers, IEC Power Inlet & Nameplate (-Z back_34 polish)
  const rearBezel = markNamedPart(makeMesh(
    'lam_rear_exit_bezel',
    makeRecessedPanel(L.slotW + 0.032 * S, L.slotH + 0.022 * S, 0.024 * S, 0.010 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
    matTrim
  ));
  rearBezel.position.set(L.bayX, L.footH + L.baseH + 0.026 * S, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearBezel);

  const rearRamp = makeMesh(
    'lam_rear_exit_ramp',
    makeRoundedBox(L.slotW + 0.024 * S, 0.010 * S, L.rearRampD, 0.004 * S, 2, 2.5),
    matMetal
  );
  rearRamp.position.set(L.bayX, L.footH + L.baseH + 0.006 * S, -L.bodyD * 0.5 - L.rearRampD * 0.5 + 0.012 * S);
  rearRamp.rotation.x = -0.10;
  animGroup.add(rearRamp);

  // Rear cooling vent louvers (5 horizontal slats on -Z)
  const louverGeo = makeRoundedBox(L.bayW * 0.68, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const louver = makeMesh(`lam_rear_vent_${i + 1}`, louverGeo, matTrim);
    louver.position.set(L.bayX, L.footH + L.baseH + 0.056 * S + i * 0.009 * S, -L.bodyD * 0.5 - 0.003 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Rear IEC power socket & rocker switch behind control housing (-X, -Z)
  const powerSocket = makeMesh(
    'lam_rear_power_inlet',
    makeRecessedPanel(0.038 * S, 0.026 * S, 0.016 * S, 0.005 * S, 0.010 * S, 0.002 * S, { upAxis: '-z' }),
    matTrim
  );
  powerSocket.position.set(L.ctrlX - 0.012 * S, L.footH + L.baseH + 0.028 * S, -L.bodyD * 0.5 - 0.003 * S);
  animGroup.add(powerSocket);

  const powerSwitch = makeMesh('lam_rear_power_switch', makeRoundedBox(0.018 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.5), matAccent);
  powerSwitch.position.set(L.ctrlX + 0.024 * S, L.footH + L.baseH + 0.028 * S, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(powerSwitch);

  const matRearPlate = makeCanvasDecal('mat_lam_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D6DCE3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#333B46';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1C222A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL: L400-PRO · 230V 50Hz 450W', 16, 36, w - 32);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('CE  UKCA  THERMAL CLASS II', 16, 66, w - 32);
  }, { width: 320, height: 88, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('lam_rear_spec_plate', ctrlBody, matRearPlate, [L.ctrlW * 0.78, 0.026 * S], {
    face: '-z',
    offsetUV: [0, 0.024 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 8. Conditional Structure Knob: Laminating Pouch + Printed Certificate Card feeding through
  if (hasLaminateSheet) {
    const pouchW = L.slotW * 0.74;
    const frontSheetD = L.trayD * 0.92;
    const rearSheetD = L.rearRampD * 1.05;

    const frontPouch = markNamedPart(makeMesh(
      'lam_pouch_front',
      makeRoundedBox(pouchW, 0.0035 * S, frontSheetD, 0.0015 * S, 1, 2.4),
      matGlass, false
    ));
    frontPouch.position.set(L.bayX, L.footH + L.baseH + 0.012 * S, L.bodyD * 0.5 + frontSheetD * 0.5 - 0.010 * S);
    frontPouch.rotation.x = 0.09;
    animGroup.add(frontPouch);

    const frontCard = makeMesh(
      'lam_document_front',
      makeRoundedBox(pouchW - 0.020 * S, 0.002 * S, frontSheetD - 0.016 * S, 0.001 * S, 1, 2.4),
      matPaper
    );
    frontCard.position.set(L.bayX, L.footH + L.baseH + 0.012 * S, L.bodyD * 0.5 + frontSheetD * 0.5 - 0.008 * S);
    frontCard.rotation.x = 0.09;
    animGroup.add(frontCard);

    const rearPouch = markNamedPart(makeMesh(
      'lam_pouch_rear',
      makeRoundedBox(pouchW, 0.0035 * S, rearSheetD, 0.0015 * S, 1, 2.4),
      matGlass, false
    ));
    rearPouch.position.set(L.bayX, L.footH + L.baseH + 0.018 * S, -L.bodyD * 0.5 - rearSheetD * 0.5 + 0.008 * S);
    rearPouch.rotation.x = -0.10;
    animGroup.add(rearPouch);

    const rearCard = makeMesh(
      'lam_document_rear',
      makeRoundedBox(pouchW - 0.020 * S, 0.002 * S, rearSheetD - 0.016 * S, 0.001 * S, 1, 2.4),
      matPaper
    );
    rearCard.position.set(L.bayX, L.footH + L.baseH + 0.018 * S, -L.bodyD * 0.5 - rearSheetD * 0.5 + 0.006 * S);
    rearCard.rotation.x = -0.10;
    animGroup.add(rearCard);

    const matDocDecal = makeCanvasDecal('mat_lam_doc_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFDF7';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2F6FD6';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#222831';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('OFFICIAL PASS · ARCHIVE', w * 0.5, 58, w - 48);
      ctx2d.fillStyle = '#6B7785';
      ctx2d.fillRect(38, 80, w - 76, 10);
      ctx2d.fillRect(38, 102, w - 120, 10);
    }, { width: 256, height: 144, roughness: 0.72, metalness: 0.0 });
    mountSurfaceDecal('lam_document_print', frontCard, matDocDecal, [pouchW * 0.82, frontSheetD * 0.72], {
      face: '+y',
      surfaceOffset: 0.0025 * S,
      parent: frontCard
    });
  }

  // 9. Strongly-bound sockets & analytical colliders
  addSocket('interior_socket', animGroup, [L.bayX, L.footH + L.baseH + L.upperH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.coverH * 0.85, L.coverD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bayX, L.footH + L.baseH + 0.015 * S, L.bodyD * 0.5 + L.trayD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, bayShell, ctrlBody], {
    name: 'col_laminator_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(feedTray, {
    name: 'col_laminator_feed_tray',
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