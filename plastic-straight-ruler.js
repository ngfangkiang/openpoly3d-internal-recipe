// Asset: plastic_straight_ruler | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Dual-scale translucent drafting straight ruler with ergonomic spine, optional optical magnifier slider, and studio display plinth.

export const meta = {
  id: 'plastic_straight_ruler',
  name: 'Plastic Straight Ruler',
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
  affordances: ['web3d_showcase', 'educational_tool', 'measuring_instrument', 'customizable_colorway'],
  sceneTags: ['ruler', 'stationery', 'plastic', 'school', 'science', 'geometry', 'education', 'measuring'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating label or measurement callout anchor above ruler center',
    grip: 'Center grip anchor for handheld inspection or character equipping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clear_sky',
      options: ['clear_sky', 'school_amber', 'mint_frost']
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
      max: 1.50,
      step: 0.10
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMagnifierLens: {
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
      label: 'Clear Sky Studio Ruler',
      values: { colorway: 'clear_sky', accentColor: '', rulerLength: 1.20, hasDisplayStand: true, hasMagnifierLens: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Ruler',
      values: { colorway: 'mint_frost', accentColor: '', rulerLength: 0.90, hasDisplayStand: false, hasMagnifierLens: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Drafting Ruler',
      values: { colorway: 'school_amber', accentColor: '', rulerLength: 1.50, hasDisplayStand: true, hasMagnifierLens: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Lab Telemetry Ruler',
      values: { colorway: 'clear_sky', accentColor: '#00E5FF', rulerLength: 1.20, hasDisplayStand: true, hasMagnifierLens: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Magnifier Flat Ruler',
      values: { colorway: 'school_amber', accentColor: '#FF9E2C', rulerLength: 1.30, hasDisplayStand: false, hasMagnifierLens: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'plastic_protractor_180',
    'drafting_set_square',
    'mechanical_drafting_compass',
    'wooden_school_pencil'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clear_sky', 'school_amber', 'mint_frost'], 'clear_sky');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rulerLength = clamp(options.rulerLength, 0.90, 1.50, 1.20);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasMagnifierLens = options.hasMagnifierLens !== undefined ? Boolean(options.hasMagnifierLens) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, rulerLength, hasDisplayStand, hasMagnifierLens, nightMode, scale: S
  });

  const PALETTES = {
    clear_sky:    { body: '#8FD3F4', spine: '#DCE6F0', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#2B313B', glass: '#C6EEFF', glow: '#00E5FF', ink: '#142334' },
    school_amber: { body: '#F2C14E', spine: '#FFF3D6', metal: '#A8B4C0', brass: '#D48C2E', rubber: '#322B26', glass: '#FFE9A8', glow: '#FF9E2C', ink: '#2B1B0E' },
    mint_frost:   { body: '#7AD9B8', spine: '#E6F5EF', metal: '#B4C6C2', brass: '#C8A452', rubber: '#263332', glass: '#C8F7E6', glow: '#3FB950', ink: '#122A23' }
  };
  const pal = PALETTES[colorway] || PALETTES.clear_sky;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rulerLen = rulerLength * S;
  const rulerChord = 0.24 * S;
  const bladeThick = 0.032 * S;
  const spineH = 0.030 * S;
  const spineD = 0.056 * S;
  const plinthW = rulerLen * 0.72;
  const plinthH = 0.115 * S;
  const plinthD = 0.34 * S;
  const footH = 0.022 * S;
  const rHole = 0.022 * S;
  const holeX = -rulerLen * 0.5 + 0.062 * S;
  const rulerTiltX = hasDisplayStand ? 0.50 : 0.14;
  const rulerCenterY = hasDisplayStand ? (footH + plinthH + 0.145 * S) : (0.048 * S);

  const L = strictLayout({
    S, rulerLen, rulerChord, bladeThick, spineH, spineD,
    plinthW, plinthH, plinthD, footH, rHole, holeX,
    rulerTiltX, rulerCenterY, hasDisplayStand, hasMagnifierLens
  });

  const matBody = makeMat('mat_ruler_body', 'primary_surface', {
    color: pal.body, roughness: 0.16, metalness: 0.06,
    hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
  });
  const matSpine = makeMat('mat_ruler_spine', 'secondary_trim', {
    color: pal.spine, roughness: 0.44, metalness: 0.05
  });
  const matMetal = makeMat('mat_ruler_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_ruler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_ruler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_ruler_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.10,
    transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_ruler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clear_sky;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ruler_body) matByName.mat_ruler_body.color.set(p.body);
    if (matByName.mat_ruler_spine) matByName.mat_ruler_spine.color.set(p.spine);
    if (matByName.mat_ruler_metal) matByName.mat_ruler_metal.color.set(p.metal);
    if (matByName.mat_ruler_brass) matByName.mat_ruler_brass.color.set(p.brass);
    if (matByName.mat_ruler_rubber) matByName.mat_ruler_rubber.color.set(p.rubber);
    if (matByName.mat_ruler_glass) matByName.mat_ruler_glass.color.set(p.glass);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(g);
      setDayEmissive(matByName.mat_ruler_glow, g, 0.22);
      setNightEmissive(matByName.mat_ruler_glow, g, 1.45);
    }
  });

  const rulerGroup = makeGroup('ruler_assembly');
  rulerGroup.position.set(0, L.rulerCenterY, 0);
  rulerGroup.rotation.set(L.rulerTiltX, 0, 0);
  animGroup.add(rulerGroup);

  const halfL = L.rulerLen * 0.5;
  const halfC = L.rulerChord * 0.5;
  const holePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    holePts.push([L.holeX + Math.cos(a) * L.rHole, Math.sin(a) * L.rHole]);
  }
  const bladeGeo = makeBeveledExtrude(
    [[-halfL, -halfC], [halfL, -halfC], [halfL, halfC], [-halfL, halfC]],
    L.bladeThick, 0.005 * S,
    { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [holePts] }
  );
  const rulerBody = markNamedPart(makeMesh('ruler_body_main', bladeGeo, matBody));
  rulerGroup.add(rulerBody);
  bladeGeo.dispose();

  const bevelStripGeo = makeRoundedBox(L.rulerLen - 0.056 * S, 0.014 * S, 0.026 * S, 0.004 * S, 2, roleProfile.smoothness);
  const frontBevel = markNamedPart(makeMesh('ruler_metric_bevel', bevelStripGeo, matGlass, false));
  frontBevel.position.set(0, -L.bladeThick * 0.14, halfC + 0.006 * S);
  frontBevel.rotation.x = 0.28;
  const rearBevel = markNamedPart(makeMesh('ruler_imperial_bevel', bevelStripGeo, matGlass, false));
  rearBevel.position.set(0, -L.bladeThick * 0.14, -halfC - 0.006 * S);
  rearBevel.rotation.x = -0.28;
  rulerGroup.add(frontBevel, rearBevel);
  bevelStripGeo.dispose();

  const spineLen = L.rulerLen - 0.16 * S;
  const spineGeo = makeRoundedBox(spineLen, L.spineH, L.spineD, 0.010 * S, 2, roleProfile.smoothness);
  const spineMesh = markNamedPart(makeMesh('ruler_center_grip_rail', spineGeo, matSpine));
  spineMesh.position.set(0.03 * S, L.bladeThick * 0.5 + L.spineH * 0.36, 0);
  rulerGroup.add(spineMesh);
  spineGeo.dispose();

  const recessGeo = makeRecessedPanel(spineLen * 0.88, 0.014 * S, L.spineD * 0.62, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const recessMesh = makeMesh('ruler_grip_recess', recessGeo, matRubber);
  recessMesh.position.set(0.03 * S, L.bladeThick * 0.5 + L.spineH * 0.78, 0);
  rulerGroup.add(recessMesh);
  recessGeo.dispose();

  const glowBarGeo = makeRoundedBox(spineLen * 0.82, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const glowBar = markNamedPart(makeMesh('ruler_index_glow_bar', glowBarGeo, matGlow, false));
  glowBar.position.set(0.03 * S, L.bladeThick * 0.5 + L.spineH * 0.86, 0);
  rulerGroup.add(glowBar);
  glowBarGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rHole + 0.004 * S, 0.006 * S, 8, 18);
  const grommetTop = markNamedPart(makeMesh('ruler_hang_grommet', grommetGeo, matMetal));
  grommetTop.rotation.x = Math.PI / 2;
  grommetTop.position.set(L.holeX, L.bladeThick * 0.5 + 0.001 * S, 0);
  rulerGroup.add(grommetTop);
  grommetGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.bladeThick + 0.010 * S, L.rulerChord + 0.010 * S, 0.007 * S, 2, roleProfile.smoothness));
  const endCapL = markNamedPart(makeMesh('ruler_endcap_l', endCapGeo, matMetal));
  endCapL.position.set(-halfL + 0.006 * S, 0, 0);
  const endCapR = markNamedPart(makeMesh('ruler_endcap_r', endCapGeo, matMetal));
  endCapR.position.set(halfL - 0.006 * S, 0, 0);
  rulerGroup.add(endCapL, endCapR);
  endCapGeo.dispose();

  const rRivet = 0.0075 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [sideTag, ex] of [['l', -halfL + 0.008 * S], ['r', halfL - 0.008 * S]]) {
    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const rv = makeMesh(`ruler_endcap_rivet_${sideTag}_${zTag}`, rivetGeo, matBrass);
      rv.position.set(ex, L.bladeThick * 0.5 + 0.004 * S, sz * (halfC * 0.66));
      rulerGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.014 * S], [-0.011 * S, -0.010 * S], [0.011 * S, -0.010 * S]],
    0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const notchPositions = [
    ['zero', -halfL + 0.11 * S],
    ['mid', 0.03 * S],
    ['max', halfL - 0.06 * S]
  ];
  for (const [nTag, nx] of notchPositions) {
    const notch = makeMesh(`ruler_datum_notch_${nTag}`, pointerGeo, matBrass);
    notch.position.set(nx, L.bladeThick * 0.5 + 0.004 * S, L.spineD * 0.5 + 0.008 * S);
    rulerGroup.add(notch);
  }
  pointerGeo.dispose();

  const rearRibGeo = makeRoundedBox(L.rulerLen * 0.24, 0.016 * S, 0.022 * S, 0.005 * S, 2, roleProfile.smoothness);
  for (const [rIdx, rx] of [[1, -L.rulerLen * 0.30], [2, 0.0], [3, L.rulerLen * 0.30]]) {
    const rib = makeMesh(`ruler_rear_rib_${rIdx}`, rearRibGeo, matSpine);
    rib.position.set(rx, -L.bladeThick * 0.5 - 0.006 * S, 0);
    rulerGroup.add(rib);
  }
  rearRibGeo.dispose();

  const padGeo = makeRoundedBox(0.058 * S, 0.012 * S, 0.040 * S, 0.005 * S, 2, 2.4);
  for (const [xTag, sx] of [['l', -1], ['r', 1]]) {
    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const pad = makeMesh(`ruler_rubber_pad_${xTag}_${zTag}`, padGeo, matRubber);
      pad.position.set(sx * (L.rulerLen * 0.36), -L.bladeThick * 0.5 - 0.006 * S, sz * (halfC * 0.58));
      rulerGroup.add(pad);
    }
  }
  padGeo.dispose();

  const matMetricDecal = makeCanvasDecal('mat_ruler_metric_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.ink;
    const marginX = 20;
    const spanW = w - marginX * 2;
    const totalCm = 30;
    for (let mm = 0; mm <= totalCm * 10; mm++) {
      const x = marginX + (mm / (totalCm * 10)) * spanW;
      const isCm = mm % 10 === 0;
      const isHalf = mm % 5 === 0 && !isCm;
      const tickH = isCm ? h * 0.50 : (isHalf ? h * 0.34 : h * 0.20);
      ctx2d.fillRect(x - (isCm ? 1.5 : 0.8), h - tickH, isCm ? 3 : 1.6, tickH);
      if (isCm && (mm / 10) % 2 === 0) {
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(String(mm / 10), x, h - tickH - 8, 28);
      }
    }
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CM / MM', marginX, 20, 110);
  }, { width: 512, height: 96, roughness: 0.28, metalness: 0.05 });

  mountSurfaceDecal('ruler_metric_scale', rulerBody, matMetricDecal, [L.rulerLen * 0.84, L.rulerChord * 0.30], {
    face: '+y',
    offsetUV: [0.03 * S, -L.rulerChord * 0.32],
    surfaceOffset: 0.0045 * S,
    parent: rulerGroup
  });

  const matImperialDecal = makeCanvasDecal('mat_ruler_imperial_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.ink;
    const marginX = 20;
    const spanW = w - marginX * 2;
    const totalIn = 12;
    for (let step = 0; step <= totalIn * 8; step++) {
      const x = marginX + (step / (totalIn * 8)) * spanW;
      const isIn = step % 8 === 0;
      const isHalf = step % 4 === 0 && !isIn;
      const tickH = isIn ? h * 0.50 : (isHalf ? h * 0.34 : h * 0.20);
      ctx2d.fillRect(x - (isIn ? 1.6 : 0.9), 0, isIn ? 3.2 : 1.8, tickH);
      if (isIn) {
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(String(step / 8), x, tickH + 22, 26);
      }
    }
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('INCHES', w - marginX, h - 8, 100);
  }, { width: 512, height: 96, roughness: 0.28, metalness: 0.05 });

  mountSurfaceDecal('ruler_imperial_scale', rulerBody, matImperialDecal, [L.rulerLen * 0.84, L.rulerChord * 0.30], {
    face: '+y',
    offsetUV: [0.03 * S, L.rulerChord * 0.32],
    surfaceOffset: 0.0045 * S,
    parent: rulerGroup
  });

  if (hasMagnifierLens) {
    const magPivot = markNamedPart(mountPivotAtLocal('magnifier_pivot', rulerGroup, [0.14 * S, 0, 0], {
      role: 'vernier_slider',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['x'],
      limitsMeters: { x: [-L.rulerLen * 0.30, L.rulerLen * 0.30] },
      defaultOpenRatio: 0.5
    }));

    const carriageW = 0.14 * S;
    const railH = L.bladeThick + 0.026 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(carriageW, railH, 0.024 * S, 0.006 * S, 2, roleProfile.smoothness));
    const railFront = makeMesh('mag_clamp_front', railGeo, matMetal);
    railFront.position.set(0, 0.006 * S, halfC + 0.012 * S);
    const railRear = makeMesh('mag_clamp_rear', railGeo, matMetal);
    railRear.position.set(0, 0.006 * S, -halfC - 0.012 * S);
    magPivot.add(railFront, railRear);
    railGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, L.rulerChord + 0.036 * S, 0.005 * S, 2, roleProfile.smoothness));
    const bridgeL = makeMesh('mag_bridge_l', bridgeGeo, matMetal);
    bridgeL.position.set(-carriageW * 0.42, L.bladeThick * 0.5 + L.spineH * 0.72, 0);
    const bridgeR = makeMesh('mag_bridge_r', bridgeGeo, matMetal);
    bridgeR.position.set(carriageW * 0.42, L.bladeThick * 0.5 + L.spineH * 0.72, 0);
    magPivot.add(bridgeL, bridgeR);
    bridgeGeo.dispose();

    const lensGeo = makeRoundedBox(carriageW * 0.76, 0.016 * S, L.rulerChord * 0.88, 0.007 * S, 2, 2.8);
    const lensMesh = markNamedPart(makeMesh('mag_optical_lens', lensGeo, matGlass, false));
    lensMesh.position.set(0, L.bladeThick * 0.5 + L.spineH * 0.74, 0);
    magPivot.add(lensMesh);
    lensGeo.dispose();

    const hairlineGeo = makeRoundedBox(0.004 * S, 0.005 * S, L.rulerChord * 0.90, 0.001 * S, 1, 2.2);
    const hairline = makeMesh('mag_crosshair_line', hairlineGeo, matGlow, false);
    hairline.position.set(0, L.bladeThick * 0.5 + L.spineH * 0.88, 0);
    magPivot.add(hairline);
    hairlineGeo.dispose();

    const screwGeo = makeLatheProfile([
      [0, 0], [0.007 * S, 0], [0.007 * S, 0.016 * S],
      [0.018 * S, 0.016 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
    ], 14);
    const thumbscrew = markNamedPart(makeMesh('mag_lock_thumbscrew', screwGeo, matBrass));
    thumbscrew.position.set(0, L.bladeThick * 0.5 + 0.012 * S, -halfC - 0.012 * S);
    magPivot.add(thumbscrew);
    screwGeo.dispose();
  }

  if (hasDisplayStand) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness);
    const plinth = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matRubber));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.09 * S, L.footH, 0.09 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.08 * S, 0], [0.08 * S, 0], [0.07 * S, 0.085 * S], [0.02 * S, 0.062 * S], [-0.06 * S, 0.115 * S], [-0.08 * S, 0.115 * S]],
      0.046 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
    ));
    for (const [cTag, cx] of [['l', -L.plinthW * 0.32], ['r', L.plinthW * 0.32]]) {
      const cradle = markNamedPart(makeMesh(`showcase_cradle_${cTag}`, cradleGeo, matMetal));
      cradle.position.set(cx, L.footH + L.plinthH - 0.012 * S, 0);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
      'showcase_plaque_bezel',
      makeRoundedBox(0.38 * S, 0.076 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness),
      matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_ruler_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121822';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('30 CM · 12 IN', w * 0.5, h * 0.48, w - 44);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('PRECISION DRAFTING SCALE', w * 0.5, h * 0.78, w - 44);
    }, {
      width: 512, height: 128,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
      nightUseAccent: true
    });

    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.056 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('label_anchor', animGroup, [0, L.rulerCenterY + L.rulerChord * 0.65 + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('grip', rulerGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'tool'
  });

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