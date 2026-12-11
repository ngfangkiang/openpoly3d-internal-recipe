// Asset: oversized_protractor | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Oversized drafting protractor with beveled hollow D-arch, 3D degree ticks, articulated vernier swing arm, and optional drafting stand.
export const meta = {
  id: 'oversized_protractor',
  name: 'Oversized Protractor',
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
  affordances: ['web3d_showcase', 'educational_instrument', 'articulated_pointer', 'customizable_colorway'],
  sceneTags: ['geometry', 'math', 'protractor', 'drafting', 'education', 'science', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top 90-degree crown for floating angle callouts or UI labels',
    tip_fx: 'At the vernier swing-arm pointer tip for angle-highlight VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classroom_amber',
      options: ['classroom_amber', 'blueprint_cobalt', 'studio_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    extrudeDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.10,
      max: 0.20,
      step: 0.02
    },
    hasDraftingStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pointerAngle: {
      type: 'number',
      group: 'state',
      default: 45,
      min: 15,
      max: 165,
      step: 15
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
      label: 'Classroom Amber Protractor',
      values: { colorway: 'classroom_amber', accentColor: '', extrudeDepth: 0.14, hasDraftingStand: true, pointerAngle: 45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Freestanding Blueprint',
      values: { colorway: 'blueprint_cobalt', accentColor: '', extrudeDepth: 0.10, hasDraftingStand: false, pointerAngle: 90, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Studio Brass Instrument',
      values: { colorway: 'studio_brass', accentColor: '', extrudeDepth: 0.20, hasDraftingStand: true, pointerAngle: 135, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Telemetry Protractor',
      values: { colorway: 'blueprint_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.16, hasDraftingStand: true, pointerAngle: 60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Brass Arch',
      values: { colorway: 'studio_brass', accentColor: '#FF9E2C', extrudeDepth: 0.18, hasDraftingStand: false, pointerAngle: 120, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'oversized_drafting_compass',
    'giant_wooden_ruler',
    'geometry_set_square',
    'classroom_chalkboard_easel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classroom_amber', 'blueprint_cobalt', 'studio_brass'], 'classroom_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const extrudeDepth = clamp(options.extrudeDepth, 0.10, 0.20, 0.14);
  const hasDraftingStand = options.hasDraftingStand !== undefined ? Boolean(options.hasDraftingStand) : true;
  const pointerAngle = clamp(options.pointerAngle, 15, 165, 45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, extrudeDepth, hasDraftingStand, pointerAngle, nightMode, scale: scaleVal
  });

  const PALETTES = {
    classroom_amber: {
      body: '#F2C14E',
      bar: '#FFF6E5',
      metal: '#3A414A',
      brass: '#D4A24C',
      plinth: '#2E333B',
      glass: '#8FD3F4',
      glow: '#FF9E2C'
    },
    blueprint_cobalt: {
      body: '#2F6FD6',
      bar: '#DCE8F8',
      metal: '#B8C4D0',
      brass: '#6E88B8',
      plinth: '#1E2530',
      glass: '#8FD3F4',
      glow: '#00E5FF'
    },
    studio_brass: {
      body: '#D4A24C',
      bar: '#9C6B3F',
      metal: '#3A414A',
      brass: '#E8C068',
      plinth: '#3B2A1E',
      glass: '#C9E8F7',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classroom_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const rOuter = 0.56 * S;
  const holeBaseY = 0.048 * S;
  const rHole = 0.31 * S;
  const barH = 0.145 * S;
  const bodyD = extrudeDepth * S;
  const barD = bodyD + 0.018 * S;
  const footH = 0.032 * S;
  const plinthH = hasDraftingStand ? 0.145 * S : 0;
  const plinthW = 1.26 * S;
  const plinthD = 0.44 * S;
  const barBotY = hasDraftingStand ? (footH + plinthH - 0.014 * S) : (footH - 0.008 * S);
  const originY = barBotY + barH;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;

  const L = strictLayout({
    S, rOuter, holeBaseY, rHole, barH, bodyD, barD,
    footH, plinthH, plinthW, plinthD, barBotY, originY, frontZ, backZ
  });

  const matBody = makeMat('mat_protractor_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matBar = makeMat('mat_protractor_bar', 'secondary_trim', {
    color: pal.bar, roughness: 0.58, metalness: 0.03, microKind: colorway === 'studio_brass' ? 'wood' : 'panel_lines'
  });
  const matMetal = makeMat('mat_protractor_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_protractor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_protractor_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_protractor_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_protractor_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classroom_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_protractor_body) matByName.mat_protractor_body.color.set(p.body);
    if (matByName.mat_protractor_bar) matByName.mat_protractor_bar.color.set(p.bar);
    if (matByName.mat_protractor_metal) matByName.mat_protractor_metal.color.set(p.metal);
    if (matByName.mat_protractor_brass) matByName.mat_protractor_brass.color.set(p.brass);
    if (matByName.mat_protractor_plinth) matByName.mat_protractor_plinth.color.set(p.plinth);
    if (matByName.mat_protractor_glass) matByName.mat_protractor_glass.color.set(p.glass);
    if (matByName.mat_protractor_glow) {
      matByName.mat_protractor_glow.color.set(gHex);
      setDayEmissive(matByName.mat_protractor_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_protractor_glow, gHex, 1.45);
    }
    if (matByName.mat_protractor_plaque_decal) {
      setDayEmissive(matByName.mat_protractor_plaque_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_protractor_plaque_decal, gHex, 1.25);
    }
  });

  // 1. Primary Semicircular Protractor Arch with Hollow D-Window
  const archOuterPts = [];
  const archSegs = 28;
  for (let i = 0; i <= archSegs; i++) {
    const a = (i / archSegs) * Math.PI;
    archOuterPts.push([Math.cos(a) * L.rOuter, Math.sin(a) * L.rOuter]);
  }
  archOuterPts.push([-L.rOuter, -0.022 * S], [L.rOuter, -0.022 * S]);

  const archHolePts = [];
  const holeSegs = 20;
  for (let i = 0; i <= holeSegs; i++) {
    const a = Math.PI * (1 - i / holeSegs);
    archHolePts.push([Math.cos(a) * L.rHole, L.holeBaseY + Math.sin(a) * L.rHole]);
  }

  const archGeo = makeBeveledExtrude(archOuterPts, L.bodyD, 0.014 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 2,
    holes: [archHolePts]
  });
  const archMesh = markNamedPart(makeMesh('protractor_arch', archGeo, matBody));
  archMesh.position.set(0, L.originY, 0);
  animGroup.add(archMesh);
  archGeo.dispose();

  // Translucent Frosted Acrylic Inner Rim Inlay
  const rGlassOuter = L.rHole + 0.012 * S;
  const rGlassInner = L.rHole - 0.052 * S;
  const glassOuterPts = [];
  for (let i = 0; i <= 20; i++) {
    const a = (i / 20) * Math.PI;
    glassOuterPts.push([Math.cos(a) * rGlassOuter, Math.sin(a) * rGlassOuter]);
  }
  const glassHolePts = [];
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI * (1 - i / 16);
    glassHolePts.push([Math.cos(a) * rGlassInner, 0.024 * S + Math.sin(a) * (rGlassInner - 0.024 * S)]);
  }
  const glassInlayGeo = makeBeveledExtrude(glassOuterPts, L.bodyD * 0.32, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 1,
    holes: [glassHolePts]
  });
  const glassInlay = markNamedPart(makeMesh('protractor_glass_inlay', glassInlayGeo, matGlass, false));
  glassInlay.position.set(0, L.originY + L.holeBaseY, 0);
  animGroup.add(glassInlay);
  glassInlayGeo.dispose();

  // 2. Solid Lower Straightedge Ruler Bar & Front Scale Decal
  const rulerBarGeo = makeRoundedBox(L.rOuter * 2.04, L.barH, L.barD, 0.018 * S, 3, roleProfile.smoothness);
  const rulerBar = markNamedPart(makeMesh('protractor_ruler_bar', rulerBarGeo, matBar));
  rulerBar.position.set(0, L.barBotY + L.barH * 0.5, 0);
  animGroup.add(rulerBar);
  rulerBarGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_protractor_ruler_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(10, 8, w - 20, 6);
    const totalCm = 16;
    const padX = 28;
    const spanX = w - padX * 2;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'top';
    for (let i = 0; i <= totalCm * 2; i++) {
      const x = padX + (i / (totalCm * 2)) * spanX;
      const isMajor = i % 2 === 0;
      const tickH = isMajor ? 38 : 20;
      ctx2d.fillStyle = isMajor ? '#1E242E' : '#4A5568';
      ctx2d.fillRect(x - (isMajor ? 2.5 : 1.5), 14, isMajor ? 5 : 3, tickH);
      if (isMajor && (i / 2) % 2 === 0) {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillText(String(i / 2), x, 58, 36);
      }
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#525964';
    ctx2d.fillText('METRIC CM · 180° DRAFTING', w * 0.5, 96, w - 64);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('protractor_ruler_scale', rulerBar, matRulerDecal, [L.rOuter * 1.84, L.barH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Sculpted 3D Degree Tick Marks (0° to 180°) & 90° Crown Index Gem
  const majorTickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.072 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const minorTickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.044 * S, 0.014 * S, 0.003 * S, 1, 2.8));
  const rMajorTick = L.rOuter - 0.056 * S;
  const rMinorTick = L.rOuter - 0.044 * S;

  for (let deg = 0; deg <= 180; deg += 15) {
    const rad = (deg * Math.PI) / 180;
    const isMajor = deg % 30 === 0;
    const rPos = isMajor ? rMajorTick : rMinorTick;
    const tick = makeMesh(`protractor_tick_${deg}`, isMajor ? majorTickGeo : minorTickGeo, isMajor ? matBrass : matMetal);
    tick.position.set(Math.cos(rad) * rPos, L.originY + Math.sin(rad) * rPos, L.frontZ + 0.006 * S);
    tick.rotation.z = rad - Math.PI * 0.5;
    animGroup.add(tick);
  }
  majorTickGeo.dispose();
  minorTickGeo.dispose();

  const crownBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.056 * S, L.bodyD + 0.022 * S, 0.012 * S, 2, 2.8));
  const crownBezel = markNamedPart(makeMesh('protractor_crown_bezel', crownBezelGeo, matMetal));
  crownBezel.position.set(0, L.originY + L.rOuter + 0.012 * S, 0);
  animGroup.add(crownBezel);
  crownBezelGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const crownGem = markNamedPart(makeMesh('protractor_crown_gem', crownGemGeo, matGlow, false));
  crownGem.position.set(0, L.originY + L.rOuter + 0.012 * S, L.frontZ + 0.022 * S);
  animGroup.add(crownGem);
  crownGemGeo.dispose();

  // 4. Center Pivot Boss, Glowing Crosshair Core & Articulated Vernier Swing Arm
  const bossGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.014 * S], [0.058 * S, 0.028 * S],
    [0.044 * S, 0.032 * S], [0.036 * S, 0.042 * S], [0, 0.042 * S]
  ], 18);
  const centerBoss = markNamedPart(makeMesh('protractor_center_boss', bossGeo, matBrass));
  centerBoss.rotation.x = Math.PI * 0.5;
  centerBoss.position.set(0, L.originY, L.frontZ - 0.006 * S);
  animGroup.add(centerBoss);

  const rearNut = makeMesh('protractor_rear_nut', bossGeo, matBrass);
  rearNut.rotation.x = -Math.PI * 0.5;
  rearNut.position.set(0, L.originY, L.backZ + 0.006 * S);
  animGroup.add(rearNut);
  bossGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.originY, L.frontZ + 0.040 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const crossBarGeo = makeRoundedBox(0.058 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const crossH = makeMesh('core_crosshair_h', crossBarGeo, matGlow, false);
  const crossV = makeMesh('core_crosshair_v', crossBarGeo, matGlow, false);
  crossV.rotation.z = Math.PI * 0.5;
  const coreGem = makeMesh('core_center_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0))), matGlow, false);
  coreGem.position.set(0, 0, 0.006 * S);
  corePivot.add(crossH, crossV, coreGem);
  crossBarGeo.dispose();

  const armPivot = markNamedPart(mountPivotAtLocal('arm_pivot', animGroup, [0, L.originY, L.frontZ + 0.022 * S], {
    role: 'angle_arm',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-75, 75] }
  }));
  const armRotZ = ((pointerAngle - 90) * Math.PI) / 180;
  const armOffset = makeOffsetGroup(armPivot, 'arm_angle_offset', { rot: [0, 0, armRotZ] });

  const armLen = L.rOuter + 0.048 * S;
  const armPts = [
    [-0.036 * S, -0.045 * S],
    [0.036 * S, -0.045 * S],
    [0.028 * S, armLen - 0.055 * S],
    [0, armLen],
    [-0.028 * S, armLen - 0.055 * S]
  ];
  const armSlotHole = [
    [-0.011 * S, 0.36 * S],
    [0.011 * S, 0.36 * S],
    [0.011 * S, 0.11 * S],
    [-0.011 * S, 0.11 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.020 * S, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 1,
    holes: [armSlotHole]
  }));
  const armBlade = markNamedPart(makeMesh('vernier_arm_blade', armGeo, matMetal));
  armOffset.add(armBlade);
  armGeo.dispose();

  const rLens = 0.052 * S;
  const lensY = L.rOuter - 0.055 * S;
  const lensRing = makeMesh('vernier_lens_ring', new THREE.TorusGeometry(rLens, 0.011 * S, 8, 20), matBrass);
  lensRing.position.set(0, lensY, 0.012 * S);
  const lensGlassGeo = new THREE.CylinderGeometry(rLens - 0.008 * S, rLens - 0.008 * S, 0.008 * S, 18);
  const lensGlass = makeMesh('vernier_lens_glass', lensGlassGeo, matGlass, false);
  lensGlass.rotation.x = Math.PI * 0.5;
  lensGlass.position.set(0, lensY, 0.012 * S);
  const armTipGem = makeMesh('vernier_arm_tip_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGlow, false);
  armTipGem.position.set(0, armLen + 0.004 * S, 0.010 * S);
  const thumbKnobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const thumbKnob = makeMesh('vernier_thumb_knob', thumbKnobGeo, matBrass);
  thumbKnob.rotation.x = Math.PI * 0.5;
  thumbKnob.position.set(0, L.rOuter + 0.010 * S, 0.008 * S);
  armOffset.add(lensRing, lensGlass, armTipGem, thumbKnob);
  lensGlassGeo.dispose();
  thumbKnobGeo.dispose();

  // 5. Rear Structural Detail (Back-3/4 Polish & Anti-Pancake Depth)
  const rearPanelGeo = makeRecessedPanel(L.rOuter * 1.10, L.barH * 0.66, 0.028 * S, 0.018 * S, 0.016 * S, 0.005 * S);
  const rearPanel = markNamedPart(makeMesh('protractor_rear_panel', rearPanelGeo, matMetal));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.barBotY + L.barH * 0.5, -L.barD * 0.5 + 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rearPadGeo = makeRoundedBox(0.088 * S, 0.036 * S, 0.088 * S, 0.010 * S, 2, roleProfile.smoothness);
  const kickBackZ = hasDraftingStand ? -(L.plinthD * 0.36) : -(L.barD * 0.5 + 0.17 * S);
  const kickFootY = hasDraftingStand ? (L.footH + L.plinthH) : 0.018 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBase = sx * (L.rOuter * 0.62);
    const xUpper = sx * (L.rOuter * 0.52);
    makeStrutBetween(
      `protractor_rear_strut_${tag}`,
      [xUpper, L.originY + L.rOuter * 0.44, L.backZ + 0.012 * S],
      [xBase, kickFootY, kickBackZ],
      [0.020 * S, 0.024 * S],
      matMetal,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
    const pad = makeMesh(`protractor_rear_pad_${tag}`, rearPadGeo, matPlinth);
    pad.position.set(xBase, kickFootY, kickBackZ);
    animGroup.add(pad);
  }
  rearPadGeo.dispose();

  // 6. Optional Stepped Drafting Stand Plinth + Front Telemetry Plaque OR Freestanding Feet
  if (hasDraftingStand) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
    const plinth = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.13 * S, L.footH, 0.13 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, L.barD + 0.044 * S, 0.012 * S, 2, 2.8));
    for (const sx of [-1, 1]) {
      const clampMesh = markNamedPart(makeMesh(`stand_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matBrass));
      clampMesh.position.set(sx * (L.rOuter * 0.86), L.barBotY + 0.026 * S, 0);
      animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const plaqueBezelGeo = makeRoundedBox(0.42 * S, 0.105 * S, 0.044 * S, 0.012 * S, 2, 2.6);
    const plaqueBezel = markNamedPart(makeMesh('showcase_plaque_bezel', plaqueBezelGeo, matMetal));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_protractor_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#11161F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 44px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`ANGLE  ${Math.round(pointerAngle)}°`, 36, h * 0.44, w - 72);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('OPENPOLY3D · GEOMETRY LAB', 36, h * 0.78, w - 72);
    }, {
      width: 512, height: 160, transparent: false,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.36 * S, 0.076 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    const baseFootGeo = makeRoundedBox(0.14 * S, L.footH, L.barD + 0.048 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const [idx, fx] of [[-1, -L.rOuter * 0.78], [0, 0], [1, L.rOuter * 0.78]]) {
      const f = makeMesh(`protractor_base_foot_${idx + 1}`, baseFootGeo, matPlinth);
      f.position.set(fx, L.footH * 0.5, 0);
      animGroup.add(f);
    }
    baseFootGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.originY + L.rOuter + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('tip_fx', armOffset, [0, armLen + 0.015 * S, 0.010 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_protractor_main',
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