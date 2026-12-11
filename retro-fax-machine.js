// Asset: retro_fax_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Tabletop retro office fax machine with hinged thermal paper bay, backlit LCD console, and optional coiled handset.

export const meta = {
  id: 'retro_fax_machine',
  name: 'Retro Office Fax Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_surface', 'openable_lid', 'interactive_prop', 'retro_hardware', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'fax', 'office', 'hardware', 'desk_prop', 'telephony'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside thermal paper bay under the hinged lid for replacement rolls or hidden items',
    top_stack: 'Top surface of the hinged scanner lid for stacking documents or small desk props',
    slot_1: 'Front output tray slot for printed fax sheets or desk accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_beige',
      options: ['classic_beige', 'executive_graphite', 'teal_cyber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.40,
      max: 0.60,
      step: 0.02
    },
    hasHandset: {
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
      label: 'Classic Beige Fax',
      values: { colorway: 'classic_beige', accentColor: '', bodyWidth: 0.48, hasHandset: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standalone Fax',
      values: { colorway: 'classic_beige', accentColor: '', bodyWidth: 0.40, hasHandset: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Executive Wide Fax (Open)',
      values: { colorway: 'executive_graphite', accentColor: '', bodyWidth: 0.60, hasHandset: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Transmission',
      values: { colorway: 'teal_cyber', accentColor: '#00E5FF', bodyWidth: 0.50, hasHandset: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Commercial Auto-Fax',
      values: { colorway: 'executive_graphite', accentColor: '#FF9E2C', bodyWidth: 0.56, hasHandset: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_rotary_desk_phone',
    'crt_office_monitor',
    'desktop_dot_matrix_printer',
    'vintage_answering_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_beige', 'executive_graphite', 'teal_cyber'], 'classic_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.40, 0.60, 0.48);
  const hasHandset = options.hasHandset !== undefined ? Boolean(options.hasHandset) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasHandset, openAmount, nightMode, scale: scaleVal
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
    classic_beige: {
      body: '#E4DCCB',
      bodyAlt: '#CFC6B3',
      trim: '#4D5560',
      rubber: '#2B3038',
      metal: '#BCC6D0',
      paper: '#FFF8EB',
      accent: '#2F6FD6',
      lcdBg: '#1F3A2B',
      lcdGlow: '#52E897',
      keyCap: '#F2ECE0'
    },
    executive_graphite: {
      body: '#444B56',
      bodyAlt: '#363C46',
      trim: '#262B33',
      rubber: '#1B1F25',
      metal: '#C5CED8',
      paper: '#F6F3EC',
      accent: '#FF9E2C',
      lcdBg: '#2E2414',
      lcdGlow: '#FFB347',
      keyCap: '#626B78'
    },
    teal_cyber: {
      body: '#3C7A82',
      bodyAlt: '#2E6168',
      trim: '#24343D',
      rubber: '#1C242A',
      metal: '#D4A24C',
      paper: '#F7FAFC',
      accent: '#00E5FF',
      lcdBg: '#122E38',
      lcdGlow: '#00E5FF',
      keyCap: '#DCE8EC'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_beige;
  const accentHex = resolveHex(accentColor, pal.accent);
  const lcdGlowHex = resolveHex(accentColor, pal.lcdGlow);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.36 * S;
  const footH = 0.016 * S;
  const lowerH = 0.056 * S;
  const bayH = 0.066 * S;
  const bayD = 0.205 * S;
  const lidH = 0.032 * S;
  const handsetBayW = hasHandset ? 0.108 * S : 0;
  const sideMargin = 0.014 * S;
  const handsetX = hasHandset ? (bodyW * 0.5 - handsetBayW * 0.5 - sideMargin) : 0;
  const mainLeftX = hasHandset ? (handsetX - handsetBayW * 0.5 - 0.014 * S) : (bodyW * 0.5 - sideMargin);
  const mainRightX = -bodyW * 0.5 + sideMargin;
  const mainBayW = mainLeftX - mainRightX;
  const mainCenterX = (mainLeftX + mainRightX) * 0.5;
  const bayCenterZ = -bodyD * 0.5 + bayD * 0.5 + 0.018 * S;
  const bayFrontZ = bayCenterZ + bayD * 0.5;
  const lidHingeY = footH + lowerH + bayH - 0.008 * S;
  const lidHingeZ = bayCenterZ - bayD * 0.5 + 0.010 * S;
  const consoleD = bodyD * 0.5 - bayFrontZ + 0.012 * S;
  const consoleRearY = lidHingeY + 0.012 * S;
  const consoleFrontY = footH + lowerH + 0.010 * S;
  const consoleSlopeRad = Math.atan2(consoleRearY - consoleFrontY, consoleD);
  const rRoll = 0.022 * S;
  const rRoller = 0.0085 * S;
  const rLed = 0.0045 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, lowerH, bayH, bayD, lidH,
    handsetBayW, sideMargin, handsetX, mainLeftX, mainRightX, mainBayW, mainCenterX,
    bayCenterZ, bayFrontZ, lidHingeY, lidHingeZ,
    consoleD, consoleRearY, consoleFrontY, consoleSlopeRad,
    rRoll, rRoller, rLed
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

  const matBody = makeMat('mat_fax_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.14
  });
  const matBodyAlt = makeMat('mat_fax_body_alt', 'secondary_trim', {
    color: pal.bodyAlt, roughness: 0.48, metalness: 0.05
  });
  const matTrim = makeMat('mat_fax_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.08
  });
  const matRubber = makeMat('mat_fax_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.25
  });
  const matMetal = makeMat('mat_fax_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matPaper = makeMat('mat_fax_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matKeyCap = makeMat('mat_fax_keycap', 'primary_surface', {
    color: pal.keyCap, roughness: 0.42, metalness: 0.04
  });
  const matStartBtn = makeMat('mat_fax_start_btn', 'cloth_accent', {
    color: '#3B8C5A', roughness: 0.36, metalness: 0.05
  });
  const matStopBtn = makeMat('mat_fax_stop_btn', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.36, metalness: 0.05
  });
  const matAccent = makeMat('mat_fax_accent', 'emissive_core', {
    color: accentHex, roughness: 0.22, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedReady = makeMat('mat_fax_led_ready', 'emissive_core', {
    color: '#4AE884', roughness: 0.14, metalness: 0.1,
    emissive: '#4AE884', emissiveIntensity: nightMode ? 1.6 : 0.35,
    dayEmissive: '#4AE884', dayEmissiveIntensity: 0.35,
    nightEmissive: '#4AE884', nightEmissiveIntensity: 1.6
  });
  const matGlass = makeMat('mat_fax_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });

  const matLcdDecal = makeCanvasDecal('mat_fax_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.lcdBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = lcdGlowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('READY  09:42  FINE', 22, 64, w - 44);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('TX/RX: +60-3-8890-1042', 22, 114, w - 44);
    ctx2d.fillStyle = 'rgba(255,255,255,0.28)';
    for (let i = 0; i < 12; i++) {
      ctx2d.fillRect(22 + i * 28, 138, 20, 14);
    }
    ctx2d.fillStyle = lcdGlowHex;
    for (let i = 0; i < 8; i++) {
      ctx2d.fillRect(22 + i * 28, 138, 20, 14);
    }
  }, {
    width: 512, height: 192,
    roughness: 0.24, metalness: 0.05,
    transparent: false,
    dayEmissive: lcdGlowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: lcdGlowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_fax_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(0, h - 14, w, 14);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('POLYFAX 9000', 18, 52, w - 36);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('HIGH-SPEED G3 TELECOPIER', 18, 84, w - 36);
  }, { width: 320, height: 112, roughness: 0.34, metalness: 0.14 });

  const matFaxPageDecal = makeCanvasDecal('mat_fax_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('FAX TRANSMISSION  P.01', 18, 34, w - 36);
    ctx2d.fillRect(18, 46, w - 36, 4);
    ctx2d.fillStyle = '#6A7380';
    const lineWidths = [0.78, 0.84, 0.62, 0.80, 0.72, 0.48, 0.76, 0.58];
    for (let i = 0; i < lineWidths.length; i++) {
      ctx2d.fillRect(18, 66 + i * 20, (w - 36) * lineWidths[i], 8);
    }
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_beige;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.lcdGlow);
    if (matByName.mat_fax_body) matByName.mat_fax_body.color.set(p.body);
    if (matByName.mat_fax_body_alt) matByName.mat_fax_body_alt.color.set(p.bodyAlt);
    if (matByName.mat_fax_trim) matByName.mat_fax_trim.color.set(p.trim);
    if (matByName.mat_fax_rubber) matByName.mat_fax_rubber.color.set(p.rubber);
    if (matByName.mat_fax_metal) matByName.mat_fax_metal.color.set(p.metal);
    if (matByName.mat_fax_paper) matByName.mat_fax_paper.color.set(p.paper);
    if (matByName.mat_fax_keycap) matByName.mat_fax_keycap.color.set(p.keyCap);
    if (matByName.mat_fax_accent) {
      matByName.mat_fax_accent.color.set(aHex);
      setDayEmissive(matByName.mat_fax_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_fax_accent, aHex, 1.45);
    }
    if (matByName.mat_fax_led_ready) {
      setDayEmissive(matByName.mat_fax_led_ready, '#4AE884', 0.35);
      setNightEmissive(matByName.mat_fax_led_ready, '#4AE884', 1.6);
    }
    if (matByName.mat_fax_lcd_decal) {
      setDayEmissive(matByName.mat_fax_lcd_decal, lHex, 0.24);
      setNightEmissive(matByName.mat_fax_lcd_decal, lHex, 1.15);
    }
  });

  // 1. Primary Base Chassis & Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.005 * S], [0.020 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`fax_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), 0, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const lowerChassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lowerH, L.bodyD, 0.014 * S, 2, smooth, 1.02));
  const lowerChassis = markNamedPart(makeMesh('fax_lower_chassis', lowerChassisGeo, matBodyAlt));
  lowerChassis.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerChassis);
  lowerChassisGeo.dispose();

  // 2. Hollow Paper Bay Cavity (true upward-opening recessed panel)
  const bayGeo = makeRecessedPanel(L.mainBayW, L.bayH, L.bayD, 0.022 * S, L.bayH * 0.72, 0.009 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('fax_paper_bay', bayGeo, matBody));
  bayMesh.position.set(L.mainCenterX, L.footH + L.lowerH + L.bayH * 0.5 - 0.008 * S, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Interior thermal paper roll, spindle brackets, feed roller, and printhead bar
  const rollLen = L.mainBayW - 0.068 * S;
  const rollGeo = makeLatheProfile([
    [0, -rollLen * 0.5], [L.rRoll, -rollLen * 0.5], [L.rRoll, rollLen * 0.5], [0, rollLen * 0.5]
  ], 16);
  const paperRoll = markNamedPart(makeMesh('fax_thermal_roll', rollGeo, matPaper));
  paperRoll.rotation.z = Math.PI * 0.5;
  paperRoll.position.set(L.mainCenterX, L.lidHingeY - L.bayH * 0.44, L.bayCenterZ - 0.018 * S);
  animGroup.add(paperRoll);
  rollGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, -(rollLen + 0.018 * S) * 0.5], [0.006 * S, -(rollLen + 0.018 * S) * 0.5],
    [0.006 * S, (rollLen + 0.018 * S) * 0.5], [0, (rollLen + 0.018 * S) * 0.5]
  ], 10);
  const rollSpindle = makeMesh('fax_roll_spindle', coreGeo, matMetal);
  rollSpindle.rotation.z = Math.PI * 0.5;
  rollSpindle.position.copy(paperRoll.position);
  animGroup.add(rollSpindle);
  coreGeo.dispose();

  const rollerLen = L.mainBayW - 0.056 * S;
  const rollerGeo = makeLatheProfile([
    [0, -rollerLen * 0.5], [L.rRoller, -rollerLen * 0.5], [L.rRoller, rollerLen * 0.5], [0, rollerLen * 0.5]
  ], 12);
  const platenRoller = markNamedPart(makeMesh('fax_platen_roller', rollerGeo, matRubber));
  platenRoller.rotation.z = Math.PI * 0.5;
  platenRoller.position.set(L.mainCenterX, L.lidHingeY - L.bayH * 0.24, L.bayCenterZ + L.bayD * 0.26);
  animGroup.add(platenRoller);
  rollerGeo.dispose();

  const printHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(rollerLen, 0.014 * S, 0.020 * S, 0.003 * S, 1, 2.8));
  const printHead = makeMesh('fax_thermal_printhead', printHeadGeo, matMetal);
  printHead.position.set(L.mainCenterX, L.lidHingeY - L.bayH * 0.16, L.bayCenterZ + L.bayD * 0.14);
  animGroup.add(printHead);
  printHeadGeo.dispose();

  // 3. Hinged Scanner / Paper Bay Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.mainCenterX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainBayW, L.lidH, L.bayD, 0.011 * S, 2, smooth, 0.96));
  const lidMesh = markNamedPart(makeMesh('fax_scanner_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.bayD * 0.5 - 0.010 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Recessed ADF document feed slot & twin sliding paper guides on top of lid
  const adfSlotW = L.mainBayW * 0.78;
  const adfSlotGeo = makeRecessedPanel(adfSlotW, 0.014 * S, 0.044 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '+y' });
  const adfSlot = makeMesh('fax_adf_slot', adfSlotGeo, matTrim);
  adfSlot.position.set(0, L.lidH + 0.002 * S, L.bayD * 0.28);
  lidOffset.add(adfSlot);
  adfSlotGeo.dispose();

  const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.034 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const guide = makeMesh(`fax_paper_guide_${sx > 0 ? 'l' : 'r'}`, guideGeo, matMetal);
    guide.position.set(sx * (adfSlotW * 0.36), L.lidH + 0.006 * S, L.bayD * 0.28);
    lidOffset.add(guide);
  }
  guideGeo.dispose();

  // Lid release latch button on front-right edge of lid
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const lidLatch = markNamedPart(makeMesh('fax_lid_latch', latchGeo, matTrim));
  lidLatch.position.set(-L.mainBayW * 0.34, L.lidH * 0.52, L.bayD - 0.006 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // Brand nameplate decal on top front of lid
  mountSurfaceDecal('fax_brand_badge', lidMesh, matBrandDecal, [Math.min(0.15 * S, L.mainBayW * 0.46), 0.048 * S], {
    face: '+y',
    offsetUV: [0, -L.bayD * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Rear hinge knuckles bridging chassis and lid
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`fax_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(L.mainCenterX + sx * (L.mainBayW * 0.34), L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 4. Front Sloped Control Console (+Z)
  const wedgePts = [
    [-L.consoleD * 0.5, 0],
    [L.consoleD * 0.5, 0],
    [L.consoleD * 0.5, L.consoleFrontY - (L.footH + L.lowerH) + 0.014 * S],
    [-L.consoleD * 0.5, L.consoleRearY - (L.footH + L.lowerH) + 0.014 * S]
  ];
  const consoleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.mainBayW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const consoleMesh = markNamedPart(makeMesh('fax_control_console', consoleGeo, matBody));
  consoleMesh.position.set(L.mainCenterX, L.footH + L.lowerH - 0.014 * S, L.bayFrontZ + L.consoleD * 0.5 - 0.010 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  // Tilted console surface group for crisp zero-clipping LCD, keypad, Start/Stop buttons, and LEDs
  const consoleMidY = (L.consoleRearY + L.consoleFrontY) * 0.5 + 0.002 * S;
  const consoleMidZ = L.bayFrontZ + L.consoleD * 0.5 - 0.010 * S;
  const consoleDeck = makeGroup('fax_console_deck');
  consoleDeck.position.set(L.mainCenterX, consoleMidY, consoleMidZ);
  consoleDeck.rotation.x = L.consoleSlopeRad;
  animGroup.add(consoleDeck);

  // Backlit LCD bezel + screen decal + glossy protective glass
  const lcdW = Math.min(0.145 * S, L.mainBayW * 0.44);
  const lcdD = 0.052 * S;
  const lcdX = L.mainBayW * 0.21;
  const lcdZ = -0.022 * S;
  const lcdBezelGeo = makeRecessedPanel(lcdW, 0.014 * S, lcdD, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' });
  const lcdBezel = markNamedPart(makeMesh('fax_lcd_bezel', lcdBezelGeo, matTrim));
  lcdBezel.position.set(lcdX, 0.004 * S, lcdZ);
  consoleDeck.add(lcdBezel);
  lcdBezelGeo.dispose();

  mountSurfaceDecal('fax_lcd_screen', lcdBezel, matLcdDecal, [lcdW - 0.018 * S, lcdD - 0.018 * S], {
    face: '+y',
    surfaceOffset: 0.002 * S,
    insideRecess: true,
    recessDepth: 0.005 * S,
    parent: consoleDeck
  });

  const lcdGlassGeo = makeRoundedBox(lcdW - 0.016 * S, 0.003 * S, lcdD - 0.016 * S, 0.001 * S, 1, 2.4);
  const lcdGlass = makeMesh('fax_lcd_glass', lcdGlassGeo, matGlass, false);
  lcdGlass.position.set(lcdX, 0.009 * S, lcdZ);
  consoleDeck.add(lcdGlass);
  lcdGlassGeo.dispose();

  // Status LEDs (POWER, TX/RX, READY) under LCD
  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
  const ledSpecs = [
    ['power', lcdX - lcdW * 0.34, matLedReady],
    ['txrx', lcdX - lcdW * 0.14, matAccent],
    ['line', lcdX + lcdW * 0.06, matAccent]
  ];
  for (const [tag, lx, lMat] of ledSpecs) {
    const led = makeMesh(`fax_led_${tag}`, ledGeo, lMat, false);
    led.position.set(lx, 0.006 * S, lcdZ + lcdD * 0.5 + 0.018 * S);
    consoleDeck.add(led);
  }
  ledGeo.dispose();

  // Chunky 3x4 Numeric Keypad (right/center of console)
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const keypadOriginX = -L.mainBayW * 0.07;
  const keypadOriginZ = -0.032 * S;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const key = makeMesh(`fax_key_${row * 3 + col + 1}`, keyGeo, matKeyCap);
      key.position.set(
        keypadOriginX - col * 0.024 * S,
        0.006 * S,
        keypadOriginZ + row * 0.020 * S
      );
      consoleDeck.add(key);
    }
  }
  keyGeo.dispose();

  // Hero START (green) & STOP (red) tactile action buttons on far right (-X)
  const actionBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.013 * S, 0.024 * S, 0.004 * S, 1, 2.5));
  const startBtn = markNamedPart(makeMesh('fax_btn_start', actionBtnGeo, matStartBtn));
  startBtn.position.set(-L.mainBayW * 0.34, 0.007 * S, 0.020 * S);
  consoleDeck.add(startBtn);

  const stopBtn = markNamedPart(makeMesh('fax_btn_stop', actionBtnGeo, matStopBtn));
  stopBtn.position.set(-L.mainBayW * 0.34, 0.007 * S, -0.016 * S);
  consoleDeck.add(stopBtn);
  actionBtnGeo.dispose();

  // Front output slot lip & emerging printed fax sheet
  const outTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mainBayW * 0.84, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.6));
  const outTray = markNamedPart(makeMesh('fax_output_tray', outTrayGeo, matTrim));
  outTray.position.set(L.mainCenterX, L.footH + 0.016 * S, L.bodyD * 0.5 + 0.022 * S);
  outTray.rotation.x = 0.06;
  animGroup.add(outTray);
  outTrayGeo.dispose();

  const outSheetW = Math.min(0.21 * S, L.mainBayW * 0.66);
  const outSheetL = 0.115 * S;
  const outSheetGeo = makeSubdividedSheet(outSheetW, outSheetL, 0.002 * S, {
    segX: 4, segY: 8, curveZ: 0.010 * S, centered: true
  });
  const outSheet = markNamedPart(makeMesh('fax_output_sheet', outSheetGeo, matPaper));
  outSheet.rotation.x = -Math.PI * 0.47;
  outSheet.position.set(L.mainCenterX, L.footH + 0.026 * S, L.bodyD * 0.5 + 0.036 * S);
  animGroup.add(outSheet);
  outSheetGeo.dispose();

  mountSurfaceDecal('fax_output_print', outSheet, matFaxPageDecal, [outSheetW * 0.86, outSheetL * 0.82], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    conformToSurface: 'auto',
    parent: outSheet
  });

  // 5. Rear Angled Input Paper Feeder & Back-3/4 Hardware Detail (-Z)
  const rearTrayW = L.mainBayW * 0.80;
  const rearTrayH = 0.145 * S;
  const rearTrayZ = L.lidHingeZ - 0.028 * S;
  const rearTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearTrayW, rearTrayH, 0.012 * S, 0.004 * S, 1, 2.6));
  const rearTray = markNamedPart(makeMesh('fax_input_tray', rearTrayGeo, matTrim));
  rearTray.position.set(L.mainCenterX, L.lidHingeY + rearTrayH * 0.36, rearTrayZ - 0.020 * S);
  rearTray.rotation.x = -0.34;
  animGroup.add(rearTray);
  rearTrayGeo.dispose();

  const inSheetW = rearTrayW * 0.82;
  const inSheetH = 0.138 * S;
  const inSheetGeo = makeSubdividedSheet(inSheetW, inSheetH, 0.005 * S, {
    segX: 4, segY: 6, curveZ: -0.008 * S, centered: true
  });
  const inSheet = makeMesh('fax_input_paper_stack', inSheetGeo, matPaper);
  inSheet.position.set(L.mainCenterX, L.lidHingeY + inSheetH * 0.38, rearTrayZ - 0.008 * S);
  inSheet.rotation.x = -0.34;
  animGroup.add(inSheet);
  inSheetGeo.dispose();

  // Back-3/4 cooling vent louvers, RJ-11 line jacks, and power cord grommet
  const rearVentGeo = makeRecessedPanel(L.mainBayW * 0.56, 0.042 * S, 0.014 * S, 0.007 * S, 0.007 * S, 0.003 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('fax_rear_vent', rearVentGeo, matTrim));
  rearVent.position.set(L.mainCenterX + L.mainBayW * 0.10, L.footH + L.lowerH * 0.62, -L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const jackBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.016 * S, 0.003 * S, 1, 2.6));
  const jackBlock = makeMesh('fax_rj11_port_block', jackBlockGeo, matRubber);
  jackBlock.position.set(L.mainCenterX - L.mainBayW * 0.32, L.footH + L.lowerH * 0.58, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(jackBlock);
  jackBlockGeo.dispose();

  const powerGrommetGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.009 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const powerGrommet = makeMesh('fax_power_grommet', powerGrommetGeo, matRubber);
  powerGrommet.rotation.x = -Math.PI * 0.5;
  powerGrommet.position.set(L.mainCenterX - L.mainBayW * 0.16, L.footH + L.lowerH * 0.48, -L.bodyD * 0.5);
  animGroup.add(powerGrommet);
  powerGrommetGeo.dispose();

  // 6. Optional Sculpted Telephone Handset & Coiled Cord (+X side)
  if (hasHandset) {
    const cradleH = L.bayH + 0.006 * S;
    const cradleD = L.bodyD - 0.022 * S;
    const cradleGeo = makeRecessedPanel(L.handsetBayW, cradleH, cradleD, 0.014 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' });
    const cradleMesh = markNamedPart(makeMesh('fax_handset_cradle', cradleGeo, matBody));
    cradleMesh.position.set(L.handsetX, L.footH + L.lowerH + cradleH * 0.5 - 0.008 * S, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.4));
    for (const sz of [-1, 1]) {
      const hook = makeMesh(`fax_hookswitch_${sz > 0 ? 'f' : 'b'}`, hookGeo, matTrim);
      hook.position.set(L.handsetX, L.lidHingeY - 0.006 * S, sz * 0.026 * S);
      animGroup.add(hook);
    }
    hookGeo.dispose();

    // Classic chunky retro handset resting in cradle
    const handsetY = L.lidHingeY + 0.022 * S;
    const handsetBridgePts = [
      [L.handsetX, handsetY - 0.008 * S, -0.108 * S],
      [L.handsetX, handsetY + 0.016 * S, -0.055 * S],
      [L.handsetX, handsetY + 0.022 * S, 0],
      [L.handsetX, handsetY + 0.016 * S, 0.055 * S],
      [L.handsetX, handsetY - 0.008 * S, 0.108 * S]
    ];
    const handsetHandleGeo = makeTaperedTube(handsetBridgePts, [0.022 * S, 0.019 * S, 0.018 * S, 0.019 * S, 0.022 * S], 16, 10, {
      profile: 'rect', aspect: 0.72, squareness: 0.45, normalHint: [0, 1, 0]
    });
    const handsetHandle = markNamedPart(makeMesh('fax_handset_handle', handsetHandleGeo, matBody));
    animGroup.add(handsetHandle);
    handsetHandleGeo.dispose();

    const rCup = 0.032 * S;
    const cupGeo = makeLatheProfile([
      [0, 0], [rCup * 0.88, 0], [rCup, 0.012 * S], [rCup * 0.92, 0.034 * S], [0, 0.036 * S]
    ], 14);
    for (const [cTag, cz] of [['ear', -0.112 * S], ['mouth', 0.112 * S]]) {
      const cup = makeMesh(`fax_handset_${cTag}_cup`, cupGeo, matBodyAlt);
      cup.position.set(L.handsetX, handsetY - 0.028 * S, cz);
      animGroup.add(cup);
    }
    cupGeo.dispose();

    // Helical coiled handset cord connecting handset rear to left-side chassis jack
    const cordPts = [];
    const cordTurns = 5;
    const cordSegs = 40;
    const cordStartX = L.handsetX + 0.020 * S;
    const cordEndX = L.bodyW * 0.5 - 0.004 * S;
    const cordStartY = handsetY - 0.008 * S;
    const cordEndY = L.footH + L.lowerH * 0.55;
    const cordStartZ = -0.118 * S;
    const cordEndZ = -0.055 * S;
    const rCoil = 0.010 * S;
    for (let i = 0; i <= cordSegs; i++) {
      const t = i / cordSegs;
      const env = Math.sin(t * Math.PI);
      const ang = t * cordTurns * Math.PI * 2;
      const cx = cordStartX + (cordEndX - cordStartX) * t + 0.018 * S * env + Math.cos(ang) * rCoil * env;
      const cy = cordStartY + (cordEndY - cordStartY) * t - 0.012 * S * env + Math.sin(ang) * rCoil * env;
      const cz = cordStartZ + (cordEndZ - cordStartZ) * t;
      cordPts.push([cx, cy, cz]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, 40, 6);
    const coiledCord = markNamedPart(makeMesh('fax_coiled_cord', cordGeo, matRubber));
    animGroup.add(coiledCord);
    cordGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.mainCenterX, L.lidHingeY - L.bayH * 0.35, L.bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.002 * S, L.bayD * 0.5 - 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.mainCenterX, L.footH + 0.028 * S, L.bodyD * 0.5 + 0.030 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_fax_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_fax_lid',
    type: 'box',
    parentNode: lidOffset,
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