// Asset: comb_binding_machine | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Mechanical desktop comb binding machine with articulated punch lever, recessed chip tray, comb opener teeth, and optional bound document.

export const meta = {
  id: 'comb_binding_machine',
  name: 'Comb Binding Machine',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['office_equipment', 'articulated_lever', 'sliding_waste_tray', 'customizable_colorway'],
  sceneTags: ['office', 'binding', 'stationery', 'desktop', 'print_shop', 'machine'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front paper-alignment deck surface for document stacks or cover sheets',
    interior_socket: 'Inside slide-out waste chip tray cavity',
    top_stack: 'Flat top surface of punch head housing for small stationery props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_slate',
      options: ['studio_slate', 'office_ivory', 'cobalt_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bindingWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.02
    },
    hasBoundDocument: {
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
      label: 'Studio Slate Pro Binder',
      values: { colorway: 'studio_slate', accentColor: '', bindingWidth: 0.42, hasBoundDocument: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Binder',
      values: { colorway: 'office_ivory', accentColor: '', bindingWidth: 0.34, hasBoundDocument: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Cobalt Production Binder',
      values: { colorway: 'cobalt_pro', accentColor: '', bindingWidth: 0.52, hasBoundDocument: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Print Shop',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', bindingWidth: 0.44, hasBoundDocument: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Empty Prep Station',
      values: { colorway: 'office_ivory', accentColor: '#FF9E2C', bindingWidth: 0.48, hasBoundDocument: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'heavy_duty_paper_guillotine',
    'desktop_laminator_machine',
    'spiral_notebook_stack',
    'office_supply_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_slate', 'office_ivory', 'cobalt_pro'], 'studio_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bindingWidth = clamp(options.bindingWidth, 0.34, 0.52, 0.42);
  const hasBoundDocument = options.hasBoundDocument !== undefined ? Boolean(options.hasBoundDocument) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bindingWidth, hasBoundDocument, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_slate: { body: '#4A5260', trim: '#2E343E', steel: '#BCC7D4', dark: '#272C35', rubber: '#22262D', comb: '#2F6FD6', led: '#00E5FF', paper: '#F6F3EC' },
    office_ivory: { body: '#DDD8CE', trim: '#525964', steel: '#C2CDD8', dark: '#363C46', rubber: '#2C313A', comb: '#C93B4B', led: '#FF9E2C', paper: '#FFFDF8' },
    cobalt_pro:   { body: '#2D4F7C', trim: '#1E2A3B', steel: '#C5D0DC', dark: '#1B222C', rubber: '#20252C', comb: '#3B8C5A', led: '#00E5FF', paper: '#F8F6F0' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_slate;
  const accentHex = resolveHex(accentColor, pal.comb);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = bindingWidth * S;
  const baseD = 0.275 * S;
  const footH = 0.014 * S;
  const baseH = 0.056 * S;
  const deckTopY = footH + baseH;
  const headW = baseW * 0.94;
  const headH = 0.092 * S;
  const headD = 0.118 * S;
  const headZ = -baseD * 0.5 + headD * 0.5 + 0.012 * S;
  const headTopY = deckTopY + headH;
  const trayW = baseW * 0.62;
  const trayH = 0.032 * S;
  const trayD = 0.115 * S;
  const trayStroke = 0.088 * S;
  const teethCount = Math.max(9, Math.min(17, Math.round(bindingWidth * 31)));
  const teethSpan = headW * 0.78;
  const leverAxisX = -headW * 0.5 - 0.014 * S;
  const leverAxisY = deckTopY + headH * 0.54;
  const leverAxisZ = headZ + 0.006 * S;
  const leverLen = 0.245 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, deckTopY,
    headW, headH, headD, headZ, headTopY,
    trayW, trayH, trayD, trayStroke,
    teethCount, teethSpan,
    leverAxisX, leverAxisY, leverAxisZ, leverLen,
    hasBoundDocument
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matBody = makeMat('mat_binder_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_binder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.14
  });
  const matSteel = makeMat('mat_binder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_binder_dark_metal', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_binder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matComb = makeMat('mat_binder_comb', 'cloth_accent', {
    color: accentHex, roughness: 0.22, metalness: 0.04
  });
  const matPaper = makeMat('mat_binder_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matCoverGlass = makeMat('mat_binder_cover_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.14, metalness: 0.06,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_binder_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_slate;
    const cHex = rHex(applied.accentColor, p.comb);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_binder_body) matByName.mat_binder_body.color.set(p.body);
    if (matByName.mat_binder_trim) matByName.mat_binder_trim.color.set(p.trim);
    if (matByName.mat_binder_steel) matByName.mat_binder_steel.color.set(p.steel);
    if (matByName.mat_binder_dark_metal) matByName.mat_binder_dark_metal.color.set(p.dark);
    if (matByName.mat_binder_rubber) matByName.mat_binder_rubber.color.set(p.rubber);
    if (matByName.mat_binder_comb) matByName.mat_binder_comb.color.set(cHex);
    if (matByName.mat_binder_paper) matByName.mat_binder_paper.color.set(p.paper);
    if (matByName.mat_binder_led) {
      matByName.mat_binder_led.color.set(lHex);
      setDayEmissive(matByName.mat_binder_led, lHex, 0.22);
      setNightEmissive(matByName.mat_binder_led, lHex, 1.45);
    }
  });

  // 1. Non-slip rubber feet (4x)
  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, L.footH * 0.45], [0.019 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`binder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.038 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Heavy desktop base chassis + front recessed waste-tray bay
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, 2, smooth);
  const baseMesh = markNamedPart(makeMesh('binder_base_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const deckPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.024 * S, 0.010 * S, L.baseD * 0.56, 0.004 * S, 1, 2.6));
  const deckPlate = markNamedPart(makeMesh('binder_front_deck', deckPlateGeo, matSteel));
  deckPlate.position.set(0, L.deckTopY + 0.003 * S, L.baseD * 0.20);
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  const trayPocketGeo = makeRecessedPanel(L.trayW + 0.016 * S, L.trayH + 0.012 * S, 0.048 * S, 0.008 * S, 0.036 * S, 0.004 * S, { upAxis: '+z' });
  const trayPocket = makeMesh('binder_tray_bay', trayPocketGeo, matDarkMetal);
  trayPocket.position.set(0, L.footH + L.trayH * 0.5 + 0.006 * S, L.baseD * 0.5 - 0.020 * S);
  animGroup.add(trayPocket);
  trayPocketGeo.dispose();

  // 3. Sliding waste chip drawer (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.footH + L.trayH * 0.5 + 0.006 * S, L.baseD * 0.5 + 0.002 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount * 0.75
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * 0.75 * L.trayStroke] });

  const trayBoxGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.009 * S, L.trayH * 0.74, 0.004 * S, { upAxis: '+y' });
  const trayBox = markNamedPart(makeMesh('binder_waste_tray', trayBoxGeo, matTrim));
  trayBox.position.set(0, 0, -L.trayD * 0.5 + 0.002 * S);
  drawerOffset.add(trayBox);
  trayBoxGeo.dispose();

  const trayFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.012 * S, L.trayH + 0.006 * S, 0.012 * S, 0.005 * S, 2, 2.5));
  const trayFace = makeMesh('binder_waste_tray_front', trayFaceGeo, matTrim);
  trayFace.position.set(0, 0, 0.004 * S);
  drawerOffset.add(trayFace);
  trayFaceGeo.dispose();

  const trayPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const trayPull = makeMesh('binder_waste_tray_pull', trayPullGeo, matSteel);
  trayPull.position.set(0, 0, 0.012 * S);
  drawerOffset.add(trayPull);
  trayPullGeo.dispose();

  const chipGeo = makeRoundedBox(0.012 * S, 0.003 * S, 0.007 * S, 0.001 * S, 1, 2.4);
  for (const [ci, cx, cz, rotY] of [[1, -0.055, -0.045, 0.4], [2, -0.012, -0.032, 1.1], [3, 0.038, -0.052, -0.6], [4, 0.064, -0.028, 0.9]]) {
    const chip = makeMesh(`binder_paper_chip_${ci}`, chipGeo, matPaper, false);
    chip.position.set(cx * S, -L.trayH * 0.24, cz * S);
    chip.rotation.y = rotY;
    drawerOffset.add(chip);
  }
  chipGeo.dispose();

  // 4. Front ruler decal + sliding paper edge guide
  const matRulerDecal = makeCanvasDecal('mat_binder_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D3DCE6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E293B';
    for (let i = 0; i <= 24; i++) {
      const x = 24 + (i / 24) * (w - 48);
      const tickH = i % 4 === 0 ? 32 : 18;
      ctx2d.fillRect(x - 1.5, 10, 3, tickH);
    }
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('A4', w * 0.18, h - 22, 80);
    ctx2d.fillText('LETTER', w * 0.50, h - 22, 130);
    ctx2d.fillText('A5', w * 0.82, h - 22, 80);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.15 });

  mountSurfaceDecal('binder_ruler_scale', deckPlate, matRulerDecal, [L.baseW * 0.78, 0.042 * S], {
    face: '+y',
    offsetUV: [0, -0.042 * S],
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const guideRailGeo = makeRoundedBox(L.baseW * 0.36, 0.005 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  const guideRail = makeMesh('binder_guide_track', guideRailGeo, matDarkMetal);
  guideRail.position.set(L.baseW * 0.25, L.deckTopY + 0.008 * S, L.baseD * 0.12);
  animGroup.add(guideRail);
  guideRailGeo.dispose();

  const edgeGuideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, 0], [0.012 * S, 0], [0.012 * S, 0.022 * S], [-0.004 * S, 0.028 * S], [-0.012 * S, 0.020 * S]],
    0.056 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const edgeGuide = markNamedPart(makeMesh('binder_edge_guide', edgeGuideGeo, matTrim));
  edgeGuide.position.set(L.baseW * 0.34, L.deckTopY + 0.008 * S, L.baseD * 0.12);
  animGroup.add(edgeGuide);
  edgeGuideGeo.dispose();

  const rGuideKnob = 0.009 * S;
  const guideKnobGeo = makeLatheProfile([[0, 0], [rGuideKnob * 0.6, 0], [rGuideKnob * 0.6, 0.008 * S], [rGuideKnob, 0.010 * S], [rGuideKnob, 0.018 * S], [0, 0.018 * S]], 10);
  const guideKnob = makeMesh('binder_guide_knob', guideKnobGeo, matSteel);
  guideKnob.position.set(L.baseW * 0.34, L.deckTopY + 0.032 * S, L.baseD * 0.12);
  animGroup.add(guideKnob);
  guideKnobGeo.dispose();

  // 5. Rear punch head tower + end-caps + top vertical paper punch throat
  const headGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.016 * S, 2, smooth);
  const headMesh = markNamedPart(makeMesh('binder_punch_head', headGeo, matBody));
  headMesh.position.set(0, L.deckTopY + L.headH * 0.5 - 0.008 * S, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.headH * 0.92, L.headD * 0.94, 0.008 * S, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const cap = markNamedPart(makeMesh(`binder_endcap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matTrim));
    cap.position.set(sgn * (L.headW * 0.5 + 0.002 * S), L.deckTopY + L.headH * 0.48, L.headZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // Margin depth selector dial on left end-cap (+X)
  const rDial = 0.022 * S;
  const dialGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.014 * S], [rDial * 0.72, 0.018 * S], [0, 0.018 * S]], 14);
  const marginDial = markNamedPart(makeMesh('binder_margin_dial', dialGeo, matSteel));
  marginDial.rotation.z = -Math.PI * 0.5;
  marginDial.position.set(L.headW * 0.5 + 0.010 * S, L.deckTopY + L.headH * 0.52, L.headZ + 0.012 * S);
  animGroup.add(marginDial);
  dialGeo.dispose();

  // Recessed vertical paper-punch throat on top of punch head
  const throatGeo = makeRecessedPanel(L.teethSpan + 0.028 * S, 0.024 * S, 0.022 * S, 0.005 * S, 0.018 * S, 0.003 * S, { upAxis: '+y' });
  const throat = markNamedPart(makeMesh('binder_punch_throat', throatGeo, matDarkMetal));
  throat.position.set(0, L.headTopY - 0.012 * S, L.headZ + 0.012 * S);
  animGroup.add(throat);
  throatGeo.dispose();

  // Disengageable punch-pin pull tabs along upper rear top
  const pinTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  for (let i = 0; i < 5; i++) {
    const px = -L.teethSpan * 0.36 + (i / 4) * L.teethSpan * 0.72;
    const pinTab = makeMesh(`binder_punch_pin_${i + 1}`, pinTabGeo, i === 2 ? matComb : matSteel);
    pinTab.position.set(px, L.headTopY - 0.004 * S, L.headZ - 0.024 * S);
    animGroup.add(pinTab);
  }
  pinTabGeo.dispose();

  // Status LED bezel + glowing ready strip (localized <= 10% emissive accent)
  const ledBezelGeo = makeRoundedBox(0.044 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5);
  const ledBezel = makeMesh('binder_status_bezel', ledBezelGeo, matDarkMetal);
  ledBezel.position.set(L.headW * 0.36, L.headTopY - 0.007 * S, L.headZ + 0.036 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.030 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('binder_status_led', ledBarGeo, matLed, false));
  ledBar.position.set(L.headW * 0.36, L.headTopY - 0.003 * S, L.headZ + 0.036 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // Rear (-Z) service panel, ventilation louvers & rating plate decal for back-3/4 detail
  const rearPanelGeo = makeRecessedPanel(L.headW * 0.64, L.headH * 0.56, 0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const rearPanel = makeMesh('binder_rear_service_bay', rearPanelGeo, matTrim);
  rearPanel.position.set(0, L.deckTopY + L.headH * 0.44, L.headZ - L.headD * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.headW * 0.14, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (let li = 0; li < 3; li++) {
      const louver = makeMesh(`binder_rear_vent_${sx > 0 ? 'l' : 'r'}_${li + 1}`, louverGeo, matDarkMetal);
      louver.position.set(sx * L.headW * 0.38, L.deckTopY + L.headH * (0.30 + li * 0.16), L.headZ - L.headD * 0.5 - 0.002 * S);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_binder_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CB-210 PRO BINDER', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('MAX 20 SHEETS · 21-RING', w * 0.5, 86, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.25 });

  mountSurfaceDecal('binder_rear_spec_plate', headMesh, matSpecDecal, [L.headW * 0.42, L.headH * 0.36], {
    face: '-z',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Iconic curved steel comb-opener rack & teeth
  const combBarZ = L.headZ + L.headD * 0.5 + 0.008 * S;
  const combBarY = L.deckTopY + 0.032 * S;
  const combRackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.teethSpan + 0.022 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const combRack = markNamedPart(makeMesh('binder_comb_rack', combRackGeo, matSteel));
  combRack.position.set(0, combBarY, combBarZ);
  animGroup.add(combRack);
  combRackGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.005 * S], [0.024 * S, -0.004 * S], [0.030 * S, 0.012 * S], [0.018 * S, 0.028 * S], [0.008 * S, 0.024 * S], [0.016 * S, 0.010 * S], [0, 0.006 * S]],
    0.005 * S, 0.0012 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  for (let ti = 0; ti < L.teethCount; ti++) {
    const frac = L.teethCount > 1 ? ti / (L.teethCount - 1) : 0.5;
    const tx = -L.teethSpan * 0.5 + frac * L.teethSpan;
    const tooth = makeMesh(`binder_comb_tooth_${ti + 1}`, toothGeo, matSteel);
    tooth.position.set(tx, combBarY + 0.004 * S, combBarZ + 0.004 * S);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // 7. Articulated manual punch & bind lever (hinge_mechanism on right side -X)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverAxisX, L.leverAxisY, L.leverAxisZ], {
    role: 'punch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 108] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 1.48, 0, 0] });

  const rHub = 0.024 * S;
  const hubGeo = makeLatheProfile([
    [0, -0.024 * S], [rHub * 0.85, -0.024 * S], [rHub, -0.010 * S], [rHub, 0.016 * S], [rHub * 0.65, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const leverHub = markNamedPart(makeMesh('binder_lever_hub', hubGeo, matDarkMetal));
  leverHub.rotation.z = Math.PI * 0.5;
  leverHub.position.set(0.004 * S, 0, 0);
  leverOffset.add(leverHub);
  hubGeo.dispose();

  const leverArmPts = [
    [-0.008 * S, 0, 0],
    [-0.022 * S, L.leverLen * 0.35, -0.008 * S],
    [-0.028 * S, L.leverLen * 0.78, -0.004 * S],
    [-0.026 * S, L.leverLen, 0.006 * S]
  ];
  const leverArmGeo = makeTaperedTube(leverArmPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S], 14, 10);
  const leverArm = markNamedPart(makeMesh('binder_lever_arm', leverArmGeo, matSteel));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const rGrip = 0.017 * S;
  const gripGeo = makeLatheProfile([
    [0, -0.044 * S], [rGrip * 0.78, -0.042 * S], [rGrip, -0.024 * S],
    [rGrip * 1.06, 0], [rGrip, 0.024 * S], [rGrip * 0.78, 0.042 * S], [0, 0.044 * S]
  ], 14);
  const leverGrip = markNamedPart(makeMesh('binder_lever_grip', gripGeo, matRubber));
  leverGrip.rotation.z = Math.PI * 0.5;
  leverGrip.position.set(-0.026 * S, L.leverLen, 0.006 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const gripCapGeo = new THREE.SphereGeometry(rGrip * 0.68, 10, 8);
  const gripCap = makeMesh('binder_lever_grip_accent', gripCapGeo, matComb);
  gripCap.position.set(-0.068 * S, L.leverLen, 0.006 * S);
  leverOffset.add(gripCap);
  gripCapGeo.dispose();

  // 8. Optional bound document + plastic binding comb spine (structure knob)
  if (L.hasBoundDocument) {
    const docW = L.teethSpan * 0.96;
    const docD = 0.132 * S;
    const docThick = 0.014 * S;
    const spineZ = combBarZ + 0.018 * S;
    const spineY = combBarY + 0.016 * S;

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(docW, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5));
    const combSpine = markNamedPart(makeMesh('binder_plastic_comb_spine', spineGeo, matComb));
    combSpine.position.set(0, spineY - 0.006 * S, spineZ - 0.004 * S);
    animGroup.add(combSpine);
    spineGeo.dispose();

    const rRing = 0.013 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.0028 * S, 6, 14, Math.PI * 1.55);
    const ringCount = Math.min(L.teethCount, 13);
    for (let ri = 0; ri < ringCount; ri++) {
      const frac = ringCount > 1 ? ri / (ringCount - 1) : 0.5;
      const rx = -docW * 0.46 + frac * docW * 0.92;
      const ring = makeMesh(`binder_comb_ring_${ri + 1}`, ringGeo, matComb);
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.x = -0.35;
      ring.position.set(rx, spineY + 0.002 * S, spineZ + 0.006 * S);
      animGroup.add(ring);
    }
    ringGeo.dispose();

    const pagesGeo = makeRoundedBox(docW, docThick, docD, 0.002 * S, 1, 2.6);
    const docPages = markNamedPart(makeMesh('binder_doc_pages', pagesGeo, matPaper));
    docPages.position.set(0, L.deckTopY + 0.014 * S, spineZ + docD * 0.5 + 0.004 * S);
    animGroup.add(docPages);
    pagesGeo.dispose();

    const coverGeo = makeRoundedBox(docW + 0.004 * S, 0.003 * S, docD + 0.004 * S, 0.001 * S, 1, 2.6);
    const docCover = markNamedPart(makeMesh('binder_doc_cover', coverGeo, matCoverGlass, false));
    docCover.position.set(0, L.deckTopY + 0.024 * S, spineZ + docD * 0.5 + 0.004 * S);
    animGroup.add(docCover);
    coverGeo.dispose();

    const matCoverDecal = makeCanvasDecal('mat_binder_doc_title', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.fillRect(18, 22, w - 36, 32);
      ctx2d.fillStyle = '#1E293B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('ANNUAL REPORT', 24, 96, w - 48);
      ctx2d.fillStyle = '#94A3B8';
      ctx2d.fillRect(24, 118, w * 0.65, 8);
      ctx2d.fillRect(24, 138, w * 0.48, 8);
      ctx2d.fillRect(24, 158, w * 0.56, 8);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.0 });

    mountSurfaceDecal('binder_doc_title_page', docPages, matCoverDecal, [docW * 0.78, docD * 0.74], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    makeStrutBetween('binder_comb_lock_bar', [-docW * 0.48, combBarY, combBarZ + 0.002 * S], [docW * 0.48, combBarY, combBarZ + 0.002 * S], 0.0035 * S, matDarkMetal, { parent: animGroup, embed: 0.004 * S });
  }

  // 9. Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.deckTopY + 0.010 * S, L.baseD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.trayH * 0.12, -L.trayD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.headTopY, L.headZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_binder_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_binder_lever',
    type: 'capsule',
    axis: 'y',
    parentNode: leverOffset,
    layer: 'mechanism'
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