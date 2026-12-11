// Asset: stylized_drafting_ruler | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'stylized_drafting_ruler',
  name: 'Stylized Drafting Ruler',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'measuring_instrument', 'educational_prop', 'customizable_colorway'],
  sceneTags: ['ruler', 'drafting', 'geometry', 'science', 'education', 'stationery', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top center anchor above the ruler spine for floating UI labels or measurement callouts',
    top_stack: 'Top of the sliding vernier cursor for attaching marker pins or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_maple',
      options: ['artisan_maple', 'blueprint_cobalt', 'architect_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rulerLength: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSlidingCursor: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Artisan Maple Drafting Ruler',
      values: { colorway: 'artisan_maple', accentColor: '', rulerLength: 1.20, hasPedestal: true, hasSlidingCursor: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket School Ruler',
      values: { colorway: 'artisan_maple', accentColor: '', rulerLength: 0.90, hasPedestal: false, hasSlidingCursor: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Architect Scale',
      values: { colorway: 'architect_brass', accentColor: '', rulerLength: 1.45, hasPedestal: true, hasSlidingCursor: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Luminous Blueprint Scale',
      values: { colorway: 'blueprint_cobalt', accentColor: '#00E5FF', rulerLength: 1.25, hasPedestal: true, hasSlidingCursor: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Vernier Ruler',
      values: { colorway: 'blueprint_cobalt', accentColor: '#FF9E2C', rulerLength: 1.10, hasPedestal: false, hasSlidingCursor: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stylized_protractor',
    'drafting_compass_set',
    'acrylic_set_square',
    'brass_magnifying_glass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_maple', 'blueprint_cobalt', 'architect_brass'], 'artisan_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rulerLength = clamp(options.rulerLength, 0.90, 1.45, 1.20);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const hasSlidingCursor = options.hasSlidingCursor !== undefined ? Boolean(options.hasSlidingCursor) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, rulerLength, hasPedestal, hasSlidingCursor, nightMode, scale: S
  });

  const PALETTES = {
    artisan_maple:    { body: '#D8A86C', metal: '#D4A24C', plinth: '#2A303B', grip: '#6E4726', glow: '#FF9E2C', ink: '#2B1E12', bg: '#F3DFC1' },
    blueprint_cobalt: { body: '#2F6FD6', metal: '#B8C4D0', plinth: '#222834', grip: '#3A414A', glow: '#00E5FF', ink: '#EEF6FF', bg: '#1B4996' },
    architect_brass:  { body: '#6E4726', metal: '#E2B454', plinth: '#262320', grip: '#3F2A1A', glow: '#FF9E2C', ink: '#FFF4DC', bg: '#4E311A' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_maple;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const len = rulerLength * S;
  const bodyH = 0.30 * S;
  const bodyD = 0.076 * S;
  const halfLen = len * 0.5;
  const halfH = bodyH * 0.5;
  const halfD = bodyD * 0.5;
  const plinthW = Math.min(len * 0.84, 1.10 * S);
  const plinthH = 0.12 * S;
  const plinthD = 0.34 * S;
  const footH = 0.024 * S;
  const cradleH = 0.11 * S;
  const rulerBotY = hasPedestal ? (footH + plinthH + cradleH - 0.018 * S) : 0.0;
  const rulerCenterY = rulerBotY + halfH;
  const rulerTopY = rulerBotY + bodyH;

  const L = strictLayout({
    S, len, bodyH, bodyD, halfLen, halfH, halfD,
    plinthW, plinthH, plinthD, footH, cradleH,
    rulerBotY, rulerCenterY, rulerTopY
  });

  const matBody = makeMat('mat_ruler_body', 'wood_natural', {
    color: pal.body, roughness: 0.68, metalness: 0.04
  });
  const matMetal = makeMat('mat_ruler_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_ruler_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_ruler_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_ruler_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, renderOrder: 2
  });
  const matGlow = makeMat('mat_ruler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_maple;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ruler_body) matByName.mat_ruler_body.color.set(p.body);
    if (matByName.mat_ruler_metal) matByName.mat_ruler_metal.color.set(p.metal);
    if (matByName.mat_ruler_plinth) matByName.mat_ruler_plinth.color.set(p.plinth);
    if (matByName.mat_ruler_grip) matByName.mat_ruler_grip.color.set(p.grip);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ruler_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_ruler_glow, gHex, 1.45);
    }
  });

  // 1. Primary Sculpted Ruler Body (Beveled Drafting Profile)
  const profile2D = [
    [-L.halfD, -L.halfH],
    [L.halfD + 0.010 * S, -L.halfH],
    [L.halfD, -L.halfH + 0.036 * S],
    [L.halfD, L.halfH],
    [-L.halfD, L.halfH]
  ];
  const bodyGeo = makeBeveledExtrude(profile2D, L.len, 0.012 * S, {
    axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
  });
  const rulerBody = markNamedPart(makeMesh('ruler_main_body', bodyGeo, matBody));
  rulerBody.position.set(0, L.rulerCenterY, 0);
  animGroup.add(rulerBody);
  bodyGeo.dispose();

  // 2. Brass Inlaid Ruling Edges (Bottom Straightedge + Top Spine Rail)
  const botEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.len + 0.008 * S, 0.028 * S, 0.024 * S, 0.006 * S, 2, roleProfile.smoothness));
  const botEdge = markNamedPart(makeMesh('ruler_brass_edge_bot', botEdgeGeo, matMetal));
  botEdge.position.set(0, L.rulerBotY + 0.016 * S, L.halfD + 0.008 * S);
  animGroup.add(botEdge);
  botEdgeGeo.dispose();

  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.len - 0.04 * S, 0.024 * S, L.bodyD + 0.010 * S, 0.007 * S, 2, roleProfile.smoothness));
  const topRail = markNamedPart(makeMesh('ruler_brass_edge_top', topRailGeo, matMetal));
  topRail.position.set(0, L.rulerTopY + 0.004 * S, 0);
  animGroup.add(topRail);
  topRailGeo.dispose();

  // 3. Front Recessed Finger-Grip Channel & Knurled Grip Bar
  const frontRecessGeo = makeRecessedPanel(L.len * 0.66, 0.072 * S, 0.028 * S, 0.014 * S, 0.016 * S, 0.006 * S);
  const frontRecess = markNamedPart(makeMesh('ruler_front_recess', frontRecessGeo, matPlinth));
  frontRecess.position.set(0, L.rulerCenterY + 0.076 * S, L.halfD - 0.002 * S);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  const gripBarGeo = makeRoundedBox(L.len * 0.58, 0.036 * S, 0.020 * S, 0.008 * S, 2, 2.5);
  const gripBar = markNamedPart(makeMesh('ruler_front_grip_bar', gripBarGeo, matGrip));
  gripBar.position.set(0, L.rulerCenterY + 0.076 * S, L.halfD + 0.004 * S);
  animGroup.add(gripBar);
  gripBarGeo.dispose();

  // 4. Rear Architectural Recess & Structural Brass Ribs (Back 3/4 Polish)
  const rearRecessGeo = makeRecessedPanel(L.len * 0.78, L.bodyH * 0.64, 0.032 * S, 0.022 * S, 0.018 * S, 0.007 * S);
  const rearRecess = markNamedPart(makeMesh('ruler_rear_recess', rearRecessGeo, matPlinth));
  rearRecess.rotation.y = Math.PI;
  rearRecess.position.set(0, L.rulerCenterY, -L.halfD + 0.002 * S);
  animGroup.add(rearRecess);
  rearRecessGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.bodyH * 0.56, 0.018 * S, 0.005 * S, 2, 2.6));
  for (const [rIdx, rxFrac] of [[1, -0.26], [2, 0.0], [3, 0.26]]) {
    const rib = makeMesh(`ruler_rear_rib_${rIdx}`, ribGeo, matMetal);
    rib.position.set(L.len * rxFrac, L.rulerCenterY, -L.halfD - 0.004 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 5. Chunky Brass End-Cap Bumpers & 1.5x Domed Rivets
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH + 0.016 * S, L.bodyD + 0.018 * S, 0.012 * S, 2, roleProfile.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`ruler_endcap_${sideTag}`, capGeo, matMetal));
    cap.position.set(sx * (L.halfLen - 0.012 * S), L.rulerCenterY, 0);
    animGroup.add(cap);

    for (const sy of [-1, 1]) {
      const tagY = sy > 0 ? 't' : 'b';
      const rf = makeMesh(`ruler_rivet_${sideTag}_f_${tagY}`, rivetGeo, matMetal);
      rf.position.set(sx * (L.halfLen - 0.012 * S), L.rulerCenterY + sy * (L.halfH * 0.58), L.halfD + 0.011 * S);
      animGroup.add(rf);

      const rb = makeMesh(`ruler_rivet_${sideTag}_b_${tagY}`, rivetGeo, matMetal);
      rb.position.set(sx * (L.halfLen - 0.012 * S), L.rulerCenterY + sy * (L.halfH * 0.58), -L.halfD - 0.011 * S);
      animGroup.add(rb);
    }
  }
  capGeo.dispose();
  rivetGeo.dispose();

  // 6. Brass Hanging Eyelet Grommet & Ring (+X End)
  const eyeletBossGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, L.bodyD + 0.024 * S, 14);
  eyeletBossGeo.rotateX(Math.PI * 0.5);
  const eyeletBoss = markNamedPart(makeMesh('ruler_eyelet_boss', eyeletBossGeo, matMetal));
  eyeletBoss.position.set(L.halfLen - 0.095 * S, L.rulerCenterY + 0.074 * S, 0);
  animGroup.add(eyeletBoss);
  eyeletBossGeo.dispose();

  const eyeletRingGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 18);
  const eyeletRing = markNamedPart(makeMesh('ruler_eyelet_ring', eyeletRingGeo, matMetal));
  eyeletRing.position.set(L.halfLen + 0.042 * S, L.rulerCenterY, 0);
  animGroup.add(eyeletRing);
  eyeletRingGeo.dispose();

  // 7. Calibration Core Medallion (core_pivot Standard Energy Core)
  const calBezelGeo = new THREE.CylinderGeometry(0.034 * S, 0.038 * S, 0.022 * S, 16);
  const calBezel = markNamedPart(makeMesh('ruler_cal_bezel', calBezelGeo, matMetal));
  calBezel.position.set(0, L.rulerTopY + 0.018 * S, 0);
  animGroup.add(calBezel);
  calBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.rulerTopY + 0.052 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.75 }
  }));
  const calGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const calGem = makeMesh('ruler_cal_gem', calGemGeo, matGlow, false);
  corePivot.add(calGem);
  calGemGeo.dispose();

  // 8. High-Res 512px Front Metric Graduation Scale Decal & Rear Conversion Chart Decal
  const matScaleDecal = makeCanvasDecal('mat_ruler_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    const padX = 28;
    const spanW = w - padX * 2;
    const majorCount = 12;
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i <= majorCount * 5; i++) {
      const x = padX + (i / (majorCount * 5)) * spanW;
      const isMajor = i % 5 === 0;
      const tickH = isMajor ? h * 0.44 : (i % 5 === 2 || i % 5 === 3 ? h * 0.28 : h * 0.20);
      ctx2d.fillStyle = (i === 0) ? glowHex : pal.ink;
      ctx2d.fillRect(x - (isMajor ? 2.5 : 1.2), h - tickH - 6, isMajor ? 5 : 2.4, tickH);
      if (isMajor) {
        const cmVal = String((i / 5) * 2.5).replace('.0', '');
        ctx2d.fillStyle = pal.ink;
        ctx2d.fillText(cmVal, x, h * 0.38, 36);
      }
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CM · PRECISION SCALE', padX, 24, w * 0.55);
  }, {
    width: 512, height: 144, roughness: 0.48, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  mountSurfaceDecal('ruler_scale_decal_front', rulerBody, matScaleDecal, [L.len * 0.84, 0.115 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matChartDecal = makeCanvasDecal('mat_ruler_chart_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.metal;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRIC · IMPERIAL REFERENCE', w * 0.5, 42, w - 48);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('1 IN = 2.54 CM  |  1 FT = 30.48 CM', w * 0.5, 86, w - 48);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillText('CLASS A · TOLERANCE +/- 0.05 MM', w * 0.5, 122, w - 48);
  }, {
    width: 512, height: 144, roughness: 0.36, metalness: 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  mountSurfaceDecal('ruler_chart_decal_rear', rearRecess, matChartDecal, [L.len * 0.44, 0.11 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Optional Sliding Vernier Magnifier Cursor (Prismatic Slide Joint)
  let cursorOffset = null;
  if (hasSlidingCursor) {
    const slideLim = L.halfLen * 0.62;
    const cursorPivot = markNamedPart(mountPivotAtLocal('cursor_pivot', animGroup, [0, L.rulerCenterY, 0], {
      role: 'vernier_cursor',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [-slideLim, slideLim] },
      defaultOpenRatio: 0.5
    }));
    cursorOffset = makeOffsetGroup(cursorPivot, 'cursor_slide_offset', { pos: [L.len * 0.14, 0, 0] });

    const curW = 0.16 * S;
    const curH = L.bodyH + 0.052 * S;
    const curD = L.bodyD + 0.048 * S;
    const curSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, curH, curD, 0.006 * S, 2, 2.6));
    for (const sx of [-1, 1]) {
      const cSide = makeMesh(`cursor_frame_${sx > 0 ? 'l' : 'r'}`, curSideGeo, matMetal);
      cSide.position.set(sx * (curW * 0.5 - 0.012 * S), 0, 0);
      cursorOffset.add(cSide);
    }
    curSideGeo.dispose();

    const curCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(curW, 0.026 * S, curD, 0.006 * S, 2, 2.6));
    const curTop = markNamedPart(makeMesh('cursor_frame_top', curCapGeo, matMetal));
    curTop.position.set(0, curH * 0.5 - 0.013 * S, 0);
    const curBot = makeMesh('cursor_frame_bot', curCapGeo, matMetal);
    curBot.position.set(0, -curH * 0.5 + 0.013 * S, 0);
    cursorOffset.add(curTop, curBot);
    curCapGeo.dispose();

    const lensGeo = makeRoundedBox(curW - 0.044 * S, L.bodyH * 0.86, 0.012 * S, 0.004 * S, 2, 2.5);
    const lensMesh = markNamedPart(makeMesh('cursor_lens', lensGeo, matGlass, false));
    lensMesh.position.set(0, 0, curD * 0.5 - 0.008 * S);
    cursorOffset.add(lensMesh);
    lensGeo.dispose();

    const hairlineGeo = makeRoundedBox(0.007 * S, L.bodyH * 0.84, 0.009 * S, 0.002 * S, 1, 2.4);
    const hairline = markNamedPart(makeMesh('cursor_hairline', hairlineGeo, matGlow, false));
    hairline.position.set(0, 0, curD * 0.5 - 0.004 * S);
    cursorOffset.add(hairline);
    hairlineGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.018 * S, 0.024 * S],
      [0.032 * S, 0.028 * S],
      [0.034 * S, 0.056 * S],
      [0.026 * S, 0.064 * S],
      [0, 0.064 * S]
    ], 16);
    const thumbKnob = markNamedPart(makeMesh('cursor_thumb_knob', knobGeo, matMetal));
    thumbKnob.position.set(0, curH * 0.5 - 0.004 * S, 0);
    cursorOffset.add(thumbKnob);
    knobGeo.dispose();
  }

  // 10. Optional Display Pedestal vs Standalone Rear Drafting Kickstands
  if (hasPedestal) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6);
    const plinth = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.cradleH + 0.022 * S, L.bodyD + 0.042 * S, 0.012 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const cradle = markNamedPart(makeMesh(`showcase_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matMetal));
      cradle.position.set(sx * (L.plinthW * 0.32), L.footH + L.plinthH + L.cradleH * 0.5 - 0.008 * S, 0);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.36 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_ruler_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#11161F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('DRAFTING RULER', w * 0.5, h * 0.48, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 22px monospace';
      ctx2d.fillText('30 CM · CALIBRATED', w * 0.5, h * 0.78, w - 56);
    }, {
      width: 512, height: 144, roughness: 0.28, metalness: 0.14,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.066 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.18 * S, 0.036 * S, 0.008 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const kLeg = markNamedPart(makeMesh(`ruler_kickstand_${sx > 0 ? 'l' : 'r'}`, legGeo, matMetal));
      kLeg.position.set(sx * (L.len * 0.28), 0.088 * S, -L.halfD - 0.068 * S);
      kLeg.rotation.x = 0.52;
      animGroup.add(kLeg);
    }
    legGeo.dispose();

    const kBar = makeStrutBetween(
      'ruler_kickstand_bar',
      [-L.len * 0.28, 0.055 * S, -L.halfD - 0.095 * S],
      [L.len * 0.28, 0.055 * S, -L.halfD - 0.095 * S],
      0.013 * S,
      matMetal,
      { embed: 0.015 * S, parent: animGroup }
    );
    markNamedPart(kBar);
  }

  // 11. Sockets & Analytical Physics Collider
  addSocket('label_anchor', animGroup, [0, L.rulerTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  if (hasSlidingCursor && cursorOffset) {
    addSocket('top_stack', cursorOffset, [0, L.halfH + 0.095 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }
  addAutoCollider(animGroup, {
    name: 'col_ruler_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}