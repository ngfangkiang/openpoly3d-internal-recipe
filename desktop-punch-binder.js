// Asset: desktop_punch_binder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Desktop Comb Punch Binder with articulated U-bar punch lever, sliding waste confetti drawer,
// hinged paper-support cover, 21-style comb opener teeth, and optional bound A4 document stack.

export const meta = {
  id: 'desktop_punch_binder',
  name: 'Desktop Comb Punch Binder',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'articulated_lever', 'sliding_drawer', 'customizable_colorway'],
  sceneTags: ['office', 'stationery', 'punch_binder', 'comb_binding', 'desk_equipment', 'office_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front paper loading deck center for sheets, covers, or small desk props',
    interior_socket: 'Inside sliding confetti waste drawer for punched paper scraps or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_graphite',
      options: ['studio_graphite', 'nordic_ivory', 'industrial_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binderWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.54,
      step: 0.02
    },
    hasDocumentStack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Studio Graphite Binder',
      values: { colorway: 'studio_graphite', accentColor: '', binderWidth: 0.46, hasDocumentStack: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Empty',
      values: { colorway: 'nordic_ivory', accentColor: '', binderWidth: 0.38, hasDocumentStack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Teal Punching',
      values: { colorway: 'industrial_teal', accentColor: '', binderWidth: 0.54, hasDocumentStack: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Shift Studio Mode',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', binderWidth: 0.48, hasDocumentStack: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Coral Open Service',
      values: { colorway: 'nordic_ivory', accentColor: '#FF6B4A', binderWidth: 0.50, hasDocumentStack: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_paper_shredder',
    'desktop_laminator_machine',
    'heavy_duty_stapler',
    'acrylic_document_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_graphite', 'nordic_ivory', 'industrial_teal'], 'studio_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binderWidth = clamp(options.binderWidth, 0.38, 0.54, 0.46);
  const hasDocumentStack = options.hasDocumentStack !== undefined ? Boolean(options.hasDocumentStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binderWidth, hasDocumentStack, openAmount, nightMode, scale: scaleVal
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
    studio_graphite: { body: '#474E5A', deck: '#D8DEE6', trim: '#2B3038', steel: '#BCC6D2', accent: '#2F6FD6', cover: '#3A6EA5', led: '#00E5FF' },
    nordic_ivory:    { body: '#E9E4DA', deck: '#F6F3EC', trim: '#4A4E57', steel: '#C2CBD4', accent: '#E06449', cover: '#4F7CAC', led: '#38D9A9' },
    industrial_teal: { body: '#2E666B', deck: '#D5E0E0', trim: '#232B30', steel: '#B4C0CC', accent: '#F2A541', cover: '#C94B4B', led: '#FFB703' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_graphite;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = binderWidth * S;
  const bodyD = 0.30 * S;
  const footH = 0.018 * S;
  const baseH = 0.086 * S;
  const deckThick = 0.018 * S;
  const baseCenterY = footH + baseH * 0.5 - 0.002 * S;
  const deckTopY = footH + baseH + deckThick - 0.004 * S;
  const headW = bodyW - 0.026 * S;
  const headH = 0.076 * S;
  const headD = 0.132 * S;
  const headZ = -bodyD * 0.5 + headD * 0.5 + 0.012 * S;
  const headTopY = deckTopY + headH - 0.004 * S;
  const headFrontZ = headZ + headD * 0.5;
  const headRearZ = headZ - headD * 0.5;
  const leverHingeY = deckTopY + headH * 0.56;
  const leverHingeZ = headZ - 0.010 * S;
  const leverArmX = headW * 0.5 + 0.020 * S;
  const leverArmH = 0.225 * S;
  const drawerW = bodyW * 0.62;
  const drawerH = 0.042 * S;
  const drawerD = 0.120 * S;
  const drawerSlideMax = 0.115 * S;
  const teethCount = Math.max(9, Math.min(17, Math.round(binderWidth / 0.035)));
  const L = strictLayout({
    S, bodyW, bodyD, footH, baseH, deckThick, baseCenterY, deckTopY,
    headW, headH, headD, headZ, headTopY, headFrontZ, headRearZ,
    leverHingeY, leverHingeZ, leverArmX, leverArmH,
    drawerW, drawerH, drawerD, drawerSlideMax, teethCount,
    smoothness: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45)
  });

  const matBody = makeMat('mat_binder_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, microTexture: true, microKind: 'panel_lines'
  });
  const matDeck = makeMat('mat_binder_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.36, metalness: 0.12
  });
  const matTrim = makeMat('mat_binder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.06
  });
  const matRubber = makeMat('mat_binder_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_binder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_binder_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.30, metalness: 0.22
  });
  const matPaper = makeMat('mat_binder_paper', 'cloth_accent', {
    color: '#F7F5EE', roughness: 0.88, metalness: 0.0
  });
  const matCover = makeMat('mat_binder_cover', 'cloth_accent', {
    color: pal.cover, roughness: 0.42, metalness: 0.04
  });
  const matLed = makeMat('mat_binder_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_binder_body) matByName.mat_binder_body.color.set(p.body);
    if (matByName.mat_binder_deck) matByName.mat_binder_deck.color.set(p.deck);
    if (matByName.mat_binder_trim) matByName.mat_binder_trim.color.set(p.trim);
    if (matByName.mat_binder_steel) matByName.mat_binder_steel.color.set(p.steel);
    if (matByName.mat_binder_accent) matByName.mat_binder_accent.color.set(aHex);
    if (matByName.mat_binder_cover) matByName.mat_binder_cover.color.set(p.cover);
    if (matByName.mat_binder_led) {
      matByName.mat_binder_led.color.set(lHex);
      setDayEmissive(matByName.mat_binder_led, lHex, 0.22);
      setNightEmissive(matByName.mat_binder_led, lHex, 1.45);
    }
  });

  // 1. Lower Chassis with True Recessed Front Waste-Drawer Bay
  const baseGeo = makeRecessedPanel(L.bodyW, L.baseH, L.bodyD, 0.016 * S, 0.135 * S, 0.010 * S, { upAxis: '+z' });
  const baseMesh = markNamedPart(makeMesh('binder_chassis_base', baseGeo, matBody));
  baseMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Four Anti-Slip Rubber Feet (Lathed)
  const rFootTop = 0.022 * S;
  const rFootBot = 0.026 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootBot, L.footH * 0.45],
    [rFootTop, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`binder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.044 * S), 0, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Stepped Top Loading Deck + Printed A4/Letter Alignment Guide Decal
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.014 * S, L.deckThick, L.bodyD - 0.012 * S, 0.007 * S, 2, L.smoothness));
  const deckMesh = markNamedPart(makeMesh('binder_loading_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckTopY - L.deckThick * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_binder_ruler_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(35, 42, 52, 0.08)';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#3A4352';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.beginPath();
    ctx2d.moveTo(24, 52);
    ctx2d.lineTo(w - 24, 52);
    ctx2d.stroke();
    for (let i = 0; i <= 20; i++) {
      const tx = 28 + (i / 20) * (w - 56);
      const tickH = i % 5 === 0 ? 24 : 12;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 52);
      ctx2d.lineTo(tx, 52 + tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B323D';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('A4 / LTR GUIDE', 28, h - 28, w * 0.48);
    ctx2d.textAlign = 'right';
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillText('COMB 6-51mm', w - 28, h - 28, w * 0.42);
  }, { width: 512, height: 160, roughness: 0.42, metalness: 0.04 });
  mountSurfaceDecal('binder_deck_ruler_decal', deckMesh, matRulerDecal, [L.bodyW * 0.80, L.bodyD * 0.34], {
    face: '+y',
    offsetUV: [0, -0.078 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Left-Side Adjustable Paper Edge Margin Guide (+X asymmetric functional detail)
  const guideRailGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.118 * S, 0.003 * S, 1, 2.4);
  const guideRail = makeMesh('binder_edge_guide_rail', guideRailGeo, matTrim);
  guideRail.position.set(L.bodyW * 0.38, L.deckTopY + 0.003 * S, L.bodyD * 0.25);
  animGroup.add(guideRail);
  guideRailGeo.dispose();

  const guideStopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0], [0.036 * S, 0], [0.036 * S, 0.014 * S], [-0.018 * S, 0.024 * S], [-0.036 * S, 0.024 * S]],
    0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const guideStop = markNamedPart(makeMesh('binder_edge_guide_stop', guideStopGeo, matAccent));
  guideStop.position.set(L.bodyW * 0.38, L.deckTopY + 0.004 * S, L.bodyD * 0.24);
  animGroup.add(guideStop);
  guideStopGeo.dispose();

  // 3. Rear Punch-Die Head Housing + Punch Throat + Steel Comb Opener Teeth
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.014 * S, 2, L.smoothness, 0.96));
  const headMesh = markNamedPart(makeMesh('binder_punch_head', headGeo, matBody));
  headMesh.position.set(0, L.deckTopY + L.headH * 0.5 - 0.004 * S, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Dark Paper-Entry Punch Throat Slot Strip
  const throatGeo = makeRoundedBox(L.headW * 0.86, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.6);
  const throatMesh = markNamedPart(makeMesh('binder_punch_throat', throatGeo, matTrim));
  throatMesh.position.set(0, L.deckTopY + 0.010 * S, L.headFrontZ + 0.002 * S);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  // Brushed Steel Comb-Opener Rail & Curved Steel Teeth
  const combRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.88, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const combRail = markNamedPart(makeMesh('binder_comb_rail', combRailGeo, matSteel));
  combRail.position.set(0, L.deckTopY + L.headH * 0.56, L.headFrontZ + 0.005 * S);
  animGroup.add(combRail);
  combRailGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.006 * S, -0.006 * S],
    [0.016 * S, -0.006 * S],
    [0.028 * S, 0.006 * S],
    [0.026 * S, 0.022 * S],
    [0.018 * S, 0.024 * S],
    [0.014 * S, 0.010 * S],
    [-0.006 * S, 0.006 * S]
  ], 0.006 * S, 0.0018 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }));
  const toothSpan = L.headW * 0.80;
  for (let i = 0; i < L.teethCount; i++) {
    const u = L.teethCount > 1 ? (i / (L.teethCount - 1)) - 0.5 : 0;
    const tooth = makeMesh(`binder_comb_tooth_${i + 1}`, toothGeo, matSteel);
    tooth.position.set(u * toothSpan, L.deckTopY + L.headH * 0.58, L.headFrontZ + 0.012 * S);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // Left-Side Comb Opener Knob (+X) & Right-Side Margin Depth Selector Dial (-X)
  const combKnobArm = makeStrutBetween(
    'binder_comb_lever_arm',
    [L.headW * 0.48, L.deckTopY + L.headH * 0.56, L.headFrontZ - 0.006 * S],
    [L.headW * 0.5 + 0.032 * S, L.deckTopY + L.headH * 0.60, L.headFrontZ + 0.026 * S],
    0.007 * S, matSteel, { embed: 0.010 * S, parent: animGroup }
  );
  markNamedPart(combKnobArm);
  const rCombKnob = 0.014 * S;
  const combKnobGeo = makeLatheProfile([
    [0, -0.012 * S], [rCombKnob * 0.82, -0.012 * S], [rCombKnob, 0],
    [rCombKnob * 0.88, 0.014 * S], [0, 0.016 * S]
  ], lodSeg(14, 10));
  const combKnob = markNamedPart(makeMesh('binder_comb_opener_knob', combKnobGeo, matAccent));
  combKnob.position.set(L.headW * 0.5 + 0.034 * S, L.deckTopY + L.headH * 0.60, L.headFrontZ + 0.030 * S);
  combKnob.rotation.z = -Math.PI * 0.5;
  animGroup.add(combKnob);
  combKnobGeo.dispose();

  const rDial = 0.022 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, 0.014 * S], [rDial * 0.86, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(18, 12));
  const depthDial = markNamedPart(makeMesh('binder_depth_selector_dial', dialGeo, matTrim));
  depthDial.position.set(-L.headW * 0.36, L.headTopY - 0.004 * S, L.headFrontZ - 0.028 * S);
  animGroup.add(depthDial);
  dialGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_binder_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#BCC6D2';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2A541';
    ctx2d.fillRect(w * 0.46, h * 0.14, w * 0.08, h * 0.30);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('3-7mm', w * 0.5, h * 0.78, w * 0.68);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.18 });
  mountSurfaceDecal('binder_dial_face_decal', depthDial, matDialDecal, [rDial * 1.62, rDial * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Status Power/Ready LED Indicator Strip (Localized Emissive Accent)
  const ledBezelGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  const ledBezel = makeMesh('binder_led_bezel', ledBezelGeo, matTrim);
  ledBezel.position.set(L.headW * 0.34, L.headTopY - 0.001 * S, L.headFrontZ - 0.022 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.040 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const ledLens = markNamedPart(makeMesh('binder_status_led', ledLensGeo, matLed, false));
  ledLens.position.set(L.headW * 0.34, L.headTopY + 0.003 * S, L.headFrontZ - 0.022 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Rear Service Panel, Louver Vents & Spec Plate Decal (Back 3/4 Polish)
  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.72, L.baseH * 0.66, 0.016 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('binder_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.baseCenterY, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const ventGeo = makeRoundedBox(0.095 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let v = 0; v < 4; v++) {
    const vent = makeMesh(`binder_rear_vent_${v + 1}`, ventGeo, matSteel);
    vent.position.set(-L.bodyW * 0.20, L.baseCenterY - 0.015 * S + v * 0.010 * S, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_binder_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PB-2100 PRO', 20, 44, w - 40);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('MAX 20 SHEETS · 21-RING', 20, 76, w - 40);
    ctx2d.fillText('S/N 2026-OP3D-010', 20, 102, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('binder_rear_spec_decal', rearPanel, matRearPlateDecal, [L.bodyW * 0.26, L.baseH * 0.44], {
    face: '-z',
    offsetUV: [L.bodyW * 0.16, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Sliding Confetti Waste Drawer (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.footH + L.drawerH * 0.5 + 0.016 * S, L.bodyD * 0.5 - L.drawerD * 0.5 - 0.006 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount * 0.65
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', [0, 0, 0], [0, 0, openAmount * 0.65 * L.drawerSlideMax]);

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.008 * S, L.drawerH * 0.78, 0.003 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('binder_waste_drawer', drawerBoxGeo, matTrim));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.010 * S, L.drawerH + 0.006 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const drawerFront = makeMesh('binder_drawer_face', drawerFrontGeo, matBody);
  drawerFront.position.set(0, 0, L.drawerD * 0.5 + 0.003 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const drawerPull = markNamedPart(makeMesh('binder_drawer_pull', pullGeo, matAccent));
  drawerPull.position.set(0, 0, L.drawerD * 0.5 + 0.014 * S);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  // 5. Hinged Rear Paper-Support Dust Cover (lid_pivot, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.headTopY - 0.002 * S, L.headRearZ + 0.014 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const coverW = L.headW * 0.72;
  const coverD = L.headD * 0.78;
  const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverW, 0.012 * S, coverD, 0.004 * S, 2, L.smoothness));
  const coverMesh = markNamedPart(makeMesh('binder_support_cover', coverGeo, matDeck));
  coverMesh.position.set(0, 0.006 * S, coverD * 0.5);
  lidOffset.add(coverMesh);
  coverGeo.dispose();

  const coverLipGeo = makeRoundedBox(coverW * 0.42, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const coverLip = makeMesh('binder_cover_tab', coverLipGeo, matAccent);
  coverLip.position.set(0, 0.008 * S, coverD - 0.004 * S);
  lidOffset.add(coverLip);
  coverLipGeo.dispose();

  // 6. Articulated Full-Width U-Bar Punch Lever Handle (lever_pivot, Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverHingeY, L.leverHingeZ], {
    role: 'punch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 78] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_stroke_offset', { rot: [openAmount * 1.18, 0, 0] });

  const rHub = 0.022 * S;
  const hubGeo = makeLatheProfile([
    [0, -0.024 * S], [rHub, -0.024 * S], [rHub, 0.016 * S],
    [rHub * 0.72, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(16, 10));

  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016 * S, -0.016 * S],
    [0.016 * S, -0.016 * S],
    [0.014 * S, L.leverArmH * 0.45],
    [-0.028 * S, L.leverArmH],
    [-0.056 * S, L.leverArmH],
    [-0.018 * S, L.leverArmH * 0.42]
  ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const hub = makeMesh(`binder_lever_hub_${sideTag}`, hubGeo, matTrim);
    hub.position.set(sx * (L.headW * 0.5 + 0.006 * S), 0, 0);
    hub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    leverOffset.add(hub);

    const arm = markNamedPart(makeMesh(`binder_lever_arm_${sideTag}`, armGeo, matSteel));
    arm.position.set(sx * L.leverArmX, 0, 0);
    leverOffset.add(arm);
  }
  hubGeo.dispose();
  armGeo.dispose();

  // Horizontal Steel Crossbar + Contoured Soft-Touch Rubber Grip
  const gripZ = -0.042 * S;
  const gripY = L.leverArmH - 0.008 * S;
  const rCrossbar = 0.011 * S;
  const crossbarGeo = makeTaperedTube(
    [[-L.leverArmX, gripY, gripZ], [L.leverArmX, gripY, gripZ]],
    rCrossbar, 4, lodSeg(14, 10), { capEnds: true }
  );
  const crossbar = markNamedPart(makeMesh('binder_lever_crossbar', crossbarGeo, matSteel));
  leverOffset.add(crossbar);
  crossbarGeo.dispose();

  const gripLen = L.bodyW * 0.58;
  const rGripMid = 0.021 * S;
  const rGripEnd = 0.017 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5], [rGripEnd, -gripLen * 0.5],
    [rGripMid, -gripLen * 0.25], [rGripMid * 1.04, 0],
    [rGripMid, gripLen * 0.25], [rGripEnd, gripLen * 0.5], [0, gripLen * 0.5]
  ], lodSeg(18, 12));
  const gripMesh = markNamedPart(makeMesh('binder_lever_grip', gripGeo, matRubber));
  gripMesh.position.set(0, gripY, gripZ);
  gripMesh.rotation.z = Math.PI * 0.5;
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.010 * S], [rGripEnd * 1.06, -0.010 * S],
    [rGripEnd * 1.06, 0.010 * S], [0, 0.010 * S]
  ], lodSeg(16, 10));
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`binder_grip_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matAccent);
    collar.position.set(sx * (gripLen * 0.5 + 0.006 * S), gripY, gripZ);
    collar.rotation.z = Math.PI * 0.5;
    leverOffset.add(collar);
  }
  collarGeo.dispose();

  // 7. Optional Bound A4 Document Stack, Plastic Comb Spine & Drawer Confetti (structure knob)
  if (hasDocumentStack) {
    const docW = L.bodyW * 0.66;
    const docD = 0.125 * S;
    const docH = 0.016 * S;
    const docZ = L.headFrontZ + docD * 0.5 + 0.014 * S;

    const stackGeo = makeRoundedBox(docW, docH, docD, 0.002 * S, 1, 2.2);
    const stackMesh = markNamedPart(makeMesh('binder_doc_pages', stackGeo, matPaper));
    stackMesh.position.set(-0.014 * S, L.deckTopY + docH * 0.5, docZ);
    stackMesh.rotation.y = (rand() - 0.5) * 0.03;
    animGroup.add(stackMesh);
    stackGeo.dispose();

    const docCoverGeo = makeRoundedBox(docW + 0.004 * S, 0.004 * S, docD + 0.004 * S, 0.0015 * S, 1, 2.2);
    const docCover = markNamedPart(makeMesh('binder_doc_cover', docCoverGeo, matCover));
    docCover.position.set(-0.014 * S, L.deckTopY + docH + 0.002 * S, docZ);
    docCover.rotation.y = stackMesh.rotation.y;
    animGroup.add(docCover);
    docCoverGeo.dispose();

    const matCoverDecal = makeCanvasDecal('mat_binder_cover_title', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx2d.fillRect(28, 22, w - 56, h - 44);
      ctx2d.fillStyle = '#2B323D';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('Q4 DESIGN REPORT', 44, 62, w - 88);
      ctx2d.fillStyle = '#6B778C';
      ctx2d.font = '20px sans-serif';
      ctx2d.fillText('OPENPOLY3D STUDIO · REV 1.0', 44, 96, w - 88);
    }, { width: 384, height: 128, roughness: 0.48, metalness: 0.02 });
    mountSurfaceDecal('binder_doc_cover_label', docCover, matCoverDecal, [docW * 0.72, docD * 0.56], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Plastic Comb Spine Seated on Steel Comb Teeth
    const spineGeo = makeRoundedBox(docW * 0.96, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const spineMesh = markNamedPart(makeMesh('binder_plastic_comb_spine', spineGeo, matTrim));
    spineMesh.position.set(-0.014 * S, L.deckTopY + L.headH * 0.62, L.headFrontZ + 0.026 * S);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const rCombRing = 0.011 * S;
    const ringGeo = new THREE.TorusGeometry(rCombRing, 0.0028 * S, 6, 12, Math.PI * 1.55);
    const ringCount = Math.min(9, L.teethCount - 2);
    for (let r = 0; r < ringCount; r++) {
      const u = ringCount > 1 ? (r / (ringCount - 1)) - 0.5 : 0;
      const ring = makeMesh(`binder_comb_ring_${r + 1}`, ringGeo, matTrim);
      ring.position.set(-0.014 * S + u * docW * 0.86, L.deckTopY + L.headH * 0.64, L.headFrontZ + 0.028 * S);
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.z = -0.35;
      animGroup.add(ring);
    }
    ringGeo.dispose();

    // Punched Paper Confetti Inside Sliding Waste Drawer
    const chipGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.0025 * S, 6);
    for (let c = 0; c < 12; c++) {
      const chip = makeMesh(`binder_confetti_${c + 1}`, chipGeo, c % 3 === 0 ? matCover : matPaper, false);
      chip.position.set(
        (rand() - 0.5) * (L.drawerW * 0.72),
        -L.drawerH * 0.24 + (c % 3) * 0.003 * S,
        (rand() - 0.5) * (L.drawerD * 0.62)
      );
      chip.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
      drawerOffset.add(chip);
    }
    chipGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.deckTopY + (hasDocumentStack ? 0.022 * S : 0.002 * S), L.headFrontZ + 0.072 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([baseMesh, deckMesh, headMesh], {
    name: 'col_binder_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_binder_lever',
    type: 'box',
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