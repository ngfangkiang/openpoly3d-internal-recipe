// Asset: acrylic_parallel_ruler | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Blueprint: Dual beveled optical acrylic blades + 4-bar brass parallelogram linkage + knurled knobs + optional drafting stand
// Rig: handheld_showcase (zeroed link_l_pivot, link_r_pivot, front_blade_pivot) | Auto-bottom showcase scale

export const meta = {
  id: 'acrylic_parallel_ruler',
  name: 'Acrylic Parallel Ruler',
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
  affordances: ['web3d_showcase', 'interactive_linkage', 'educational_instrument', 'customizable_colorway'],
  sceneTags: ['drafting', 'navigation', 'ruler', 'acrylic', 'geometry', 'science_edu', 'precision', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above ruler center for floating measurement readout or educational callout'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nautical_brass',
      options: ['nautical_brass', 'studio_cobalt', 'architect_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rulerLength: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.36,
      step: 0.08
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    spreadAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nautical Brass Navigator',
      values: { colorway: 'nautical_brass', accentColor: '', rulerLength: 1.12, hasDisplayStand: true, spreadAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Flat',
      values: { colorway: 'studio_cobalt', accentColor: '', rulerLength: 0.88, hasDisplayStand: false, spreadAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Architect Chart Rule',
      values: { colorway: 'architect_amber', accentColor: '', rulerLength: 1.36, hasDisplayStand: true, spreadAmount: 0.75, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Illuminated Plotter',
      values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', rulerLength: 1.12, hasDisplayStand: true, spreadAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Full-Span Open Desk Rule',
      values: { colorway: 'architect_amber', accentColor: '#FF9E2C', rulerLength: 1.24, hasDisplayStand: false, spreadAmount: 0.90, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_navigation_dividers',
    'acrylic_drafting_set_square',
    'nautical_compass_rose_dial',
    'architect_scale_ruler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nautical_brass', 'studio_cobalt', 'architect_amber'], 'nautical_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rulerLength = clamp(options.rulerLength, 0.88, 1.36, 1.12);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const spreadAmount = clamp(options.spreadAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, rulerLength, hasDisplayStand, spreadAmount, nightMode, scale: S
  });

  const PALETTES = {
    nautical_brass:  { acrylic: '#A8E6FA', metal: '#D4A24C', hardware: '#47505C', plinth: '#263140', rubber: '#22262E', glow: '#00E5FF', ink: '#122030' },
    studio_cobalt:   { acrylic: '#9AD9F7', metal: '#B8C4D0', hardware: '#2F6FD6', plinth: '#2A2F38', rubber: '#1F232A', glow: '#38BDF8', ink: '#0F1B2B' },
    architect_amber: { acrylic: '#F3D49E', metal: '#525A66', hardware: '#C8923E', plinth: '#6E4726', rubber: '#282420', glow: '#FF9E2C', ink: '#2B1B0E' }
  };
  const pal = PALETTES[colorway] || PALETTES.nautical_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const bladeW = rulerLength * S;
  const bladeD = 0.136 * S;
  const bladeH = 0.032 * S;
  const bevelW = 0.028 * S;
  const seamGap = 0.016 * S;
  const angClosed = 0.42;
  const angOpen = 1.34;
  const linkAng = angClosed + spreadAmount * (angOpen - angClosed);
  const dzClosed = bladeD + seamGap;
  const linkLen = dzClosed / Math.sin(angClosed);
  const dxClosed = Math.cos(angClosed) * linkLen;
  const dxNow = Math.cos(linkAng) * linkLen;
  const dzNow = Math.sin(linkAng) * linkLen;
  const shiftX = dxNow - dxClosed;
  const shiftZ = dzNow - dzClosed;

  const pinSpan = bladeW * 0.50;
  const xRearL = -pinSpan * 0.5 - dxClosed * 0.5;
  const xRearR = pinSpan * 0.5 - dxClosed * 0.5;
  const zRear = -dzClosed * 0.5;
  const zFrontClosed = dzClosed * 0.5;

  const plinthH = 0.092 * S;
  const plinthW = bladeW * 0.88;
  const plinthD = 0.46 * S;
  const footH = 0.022 * S;
  const riserH = 0.030 * S;
  const rulerBaseY = hasDisplayStand ? (footH - 0.006 * S + plinthH + riserH - 0.006 * S) : (0.014 * S);
  const bladeCenterY = rulerBaseY + bladeH * 0.5;
  const bladeTopY = rulerBaseY + bladeH;
  const yLink = bladeTopY + 0.017 * S;

  const L = strictLayout({
    S, bladeW, bladeD, bladeH, bevelW, seamGap,
    angClosed, angOpen, linkAng, dzClosed, linkLen, dxClosed, dxNow, dzNow, shiftX, shiftZ,
    pinSpan, xRearL, xRearR, zRear, zFrontClosed,
    plinthH, plinthW, plinthD, footH, riserH, rulerBaseY, bladeCenterY, bladeTopY, yLink
  });

  const matAcrylic = makeMat('mat_ruler_acrylic', 'glass_clear', {
    color: pal.acrylic,
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.72,
    side: THREE.FrontSide,
    depthWrite: false,
    hdrClearcoat: 0.90,
    hdrClearcoatRoughness: 0.08
  });
  const matMetal = makeMat('mat_ruler_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_ruler_hardware', 'secondary_trim', {
    color: pal.hardware,
    roughness: 0.30,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_ruler_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.03,
    microKind: 'rubber'
  });
  const matPlinth = makeMat('mat_ruler_plinth', colorway === 'architect_amber' ? 'wood_natural' : 'primary_surface', {
    color: pal.plinth,
    roughness: colorway === 'architect_amber' ? 0.74 : 0.80,
    metalness: 0.04,
    microKind: colorway === 'architect_amber' ? 'wood' : 'rubber'
  });
  const matGlow = makeMat('mat_ruler_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFrontScale = makeCanvasDecal('mat_ruler_front_scale', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.fillStyle = pal.ink;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(16, h - 14);
    ctx2d.lineTo(w - 16, h - 14);
    ctx2d.stroke();

    const totalTicks = 40;
    const span = w - 48;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i <= totalTicks; i++) {
      const tx = 24 + (i / totalTicks) * span;
      const isMajor = i % 5 === 0;
      const tickH = isMajor ? 34 : (i % 2 === 0 ? 22 : 14);
      ctx2d.lineWidth = isMajor ? 3 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h - 14);
      ctx2d.lineTo(tx, h - 14 - tickH);
      ctx2d.stroke();
      if (isMajor) {
        ctx2d.fillText(`${i}`, tx, h - 56, 36);
      }
    }
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('METRIC CM · 450MM', 26, 28, w * 0.45);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('PARALLEL RULE', w - 26, 28, w * 0.40);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.08 });

  const matRearScale = makeCanvasDecal('mat_ruler_rear_scale', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.fillStyle = pal.ink;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(16, 14);
    ctx2d.lineTo(w - 16, 14);
    ctx2d.stroke();

    const totalTicks = 36;
    const span = w - 48;
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i <= totalTicks; i++) {
      const tx = 24 + (i / totalTicks) * span;
      const isMajor = i % 6 === 0;
      const tickH = isMajor ? 34 : (i % 2 === 0 ? 20 : 12);
      ctx2d.lineWidth = isMajor ? 3 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 14);
      ctx2d.lineTo(tx, 14 + tickH);
      ctx2d.stroke();
      if (isMajor) {
        ctx2d.fillText(`${i * 5}°`, tx, 70, 44);
      }
    }
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BEARING PROTRACTOR SCALE · 0°–180°', w * 0.5, h - 18, w - 60);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.08 });

  const matVernierDecal = makeCanvasDecal('mat_ruler_vernier_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182230';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.42;
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E8F4FA';
    ctx2d.lineWidth = 3;
    for (let deg = 0; deg < 360; deg += 15) {
      const a = (deg * Math.PI) / 180;
      const rIn = deg % 45 === 0 ? rad * 0.68 : rad * 0.80;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * (rad - 6), cy + Math.sin(a) * (rad - 6));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nautical_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ruler_acrylic) matByName.mat_ruler_acrylic.color.set(p.acrylic);
    if (matByName.mat_ruler_metal) matByName.mat_ruler_metal.color.set(p.metal);
    if (matByName.mat_ruler_hardware) matByName.mat_ruler_hardware.color.set(p.hardware);
    if (matByName.mat_ruler_plinth) matByName.mat_ruler_plinth.color.set(p.plinth);
    if (matByName.mat_ruler_rubber) matByName.mat_ruler_rubber.color.set(p.rubber);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(g);
      setDayEmissive(matByName.mat_ruler_glow, g, 0.24);
      setNightEmissive(matByName.mat_ruler_glow, g, 1.45);
    }
  });

  if (hasDisplayStand) {
    const plinthMesh = markNamedPart(makeMesh(
      'stand_plinth_base',
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
      matPlinth
    ));
    plinthMesh.position.set(0, L.footH - 0.006 * S + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const standFootGeo = makeRoundedBox(0.11 * S, L.footH, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, standFootGeo, matRubber);
        foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.37));
        animGroup.add(foot);
      }
    }
    standFootGeo.dispose();

    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.riserH, L.plinthD * 0.78, 0.010 * S, 2, roleProfile.smoothness));
    for (const sx of [-1, 1]) {
      const riser = makeMesh(`stand_cradle_riser_${sx > 0 ? 'l' : 'r'}`, riserGeo, matMetal);
      riser.position.set(sx * (L.plinthW * 0.30), L.footH - 0.006 * S + L.plinthH + L.riserH * 0.5 - 0.006 * S, 0);
      animGroup.add(riser);
    }
    riserGeo.dispose();

    const rearRecess = makeMesh(
      'stand_rear_recess',
      makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.52, 0.032 * S, 0.018 * S, 0.018 * S, 0.005 * S),
      matHardware
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.footH - 0.006 * S + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearRecess);

    const plaqueHousing = markNamedPart(makeMesh(
      'stand_spec_plaque',
      bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.068 * S, 0.032 * S, 0.009 * S, 2, roleProfile.smoothness)),
      matMetal
    ));
    mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121822';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F4F8FC';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PARALLEL RULER · NAV-450', w * 0.5, h * 0.62, w - 48);
    }, {
      width: 512,
      height: 112,
      roughness: 0.28,
      metalness: 0.15,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('stand_plaque_face', plaqueHousing, matPlaqueDecal, [0.31 * S, 0.048 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const halfD = L.bladeD * 0.5;
  const halfH = L.bladeH * 0.5;
  const edgeLip = 0.006 * S;

  const rearBladePts = [
    [-halfD, -halfH],
    [halfD, -halfH],
    [halfD, halfH],
    [-halfD + L.bevelW, halfH],
    [-halfD, -halfH + edgeLip]
  ];
  const frontBladePts = [
    [-halfD, -halfH],
    [halfD, -halfH],
    [halfD, -halfH + edgeLip],
    [halfD - L.bevelW, halfH],
    [-halfD, halfH]
  ];

  const rearBladeGeo = makeBeveledExtrude(rearBladePts, L.bladeW, 0.003 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
  });
  const rearBlade = markNamedPart(makeMesh('rear_acrylic_blade', rearBladeGeo, matAcrylic));
  rearBlade.position.set(0, L.bladeCenterY, L.zRear);
  animGroup.add(rearBlade);
  rearBladeGeo.dispose();

  mountSurfaceDecal('rear_blade_scale', rearBlade, matRearScale, [L.bladeW * 0.88, L.bladeD * 0.56], {
    face: '+y',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.bladeH + 0.006 * S, L.bladeD + 0.006 * S, 0.006 * S, 2, roleProfile.smoothness));
  const gripPadGeo = makeRoundedBox(0.16 * S, 0.018 * S, L.bladeD * 0.54, 0.005 * S, 2, roleProfile.smoothness);
  const ledStripGeo = makeRoundedBox(L.bladeW * 0.86, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);

  const rearLedStrip = makeMesh('rear_edge_led', ledStripGeo, matGlow, false);
  rearLedStrip.position.set(0, L.bladeCenterY, L.zRear + halfD - 0.006 * S);
  animGroup.add(rearLedStrip);

  for (const sx of [-1, 1]) {
    const cap = makeMesh(`rear_end_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matHardware);
    cap.position.set(sx * (L.bladeW * 0.5 - 0.010 * S), L.bladeCenterY, L.zRear);
    animGroup.add(cap);

    const pad = makeMesh(`rear_grip_pad_${sx > 0 ? 'l' : 'r'}`, gripPadGeo, matRubber);
    pad.position.set(sx * (L.bladeW * 0.32), L.rulerBaseY - 0.005 * S, L.zRear + 0.008 * S);
    animGroup.add(pad);
  }

  const rVernier = 0.036 * S;
  const vernierBezelGeo = makeLatheProfile([
    [0, 0], [rVernier, 0], [rVernier, 0.012 * S], [rVernier * 0.88, 0.016 * S], [0, 0.016 * S]
  ], 18);
  const vernierBezel = markNamedPart(makeMesh('compass_vernier_bezel', vernierBezelGeo, matMetal));
  vernierBezel.position.set(L.xRearR + 0.14 * S, L.bladeTopY - 0.003 * S, L.zRear + 0.012 * S);
  animGroup.add(vernierBezel);
  vernierBezelGeo.dispose();

  mountSurfaceDecal('compass_vernier_dial', vernierBezel, matVernierDecal, [rVernier * 1.62, rVernier * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.010 * S],
    [0.022 * S, 0.018 * S],
    [0.019 * S, 0.036 * S],
    [0.032 * S, 0.048 * S],
    [0.032 * S, 0.062 * S],
    [0.024 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 16);
  const knobCapGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.006 * S], [0.014 * S, 0.008 * S], [0, 0.008 * S]
  ], 12);

  const rearKnob = markNamedPart(makeMesh('rear_finger_knob', knobGeo, matMetal));
  rearKnob.position.set(-0.10 * S, L.bladeTopY - 0.004 * S, L.zRear + 0.014 * S);
  animGroup.add(rearKnob);
  const rearKnobCap = makeMesh('rear_knob_inlay', knobCapGeo, matHardware);
  rearKnobCap.position.set(-0.10 * S, L.bladeTopY + 0.062 * S, L.zRear + 0.014 * S);
  animGroup.add(rearKnobCap);

  const studGeo = makeLatheProfile([
    [0, -0.020 * S],
    [0.022 * S, -0.020 * S],
    [0.022 * S, -0.012 * S],
    [0.014 * S, -0.012 * S],
    [0.014 * S, 0.006 * S],
    [0.028 * S, 0.006 * S],
    [0.028 * S, 0.014 * S],
    [0.016 * S, 0.014 * S],
    [0.016 * S, 0.028 * S],
    [0.024 * S, 0.028 * S],
    [0.024 * S, 0.036 * S],
    [0.018 * S, 0.040 * S],
    [0, 0.040 * S]
  ], 14);

  const frontBladePivot = markNamedPart(mountPivotAtLocal('front_blade_pivot', animGroup, [0, L.bladeCenterY, L.zFrontClosed], {
    role: 'blade_slide',
    kind: 'prismatic_slide',
    axes: ['x', 'z'],
    limitsMeters: { x: [-0.28 * S, 0], z: [0, 0.24 * S] },
    defaultOpenRatio: spreadAmount
  }));
  const frontBladeOffset = makeOffsetGroup(frontBladePivot, 'front_blade_offset', { pos: [L.shiftX, 0, L.shiftZ] });

  const frontBladeGeo = makeBeveledExtrude(frontBladePts, L.bladeW, 0.003 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
  });
  const frontBlade = markNamedPart(makeMesh('front_acrylic_blade', frontBladeGeo, matAcrylic));
  frontBladeOffset.add(frontBlade);
  frontBladeGeo.dispose();

  mountSurfaceDecal('front_blade_scale', frontBlade, matFrontScale, [L.bladeW * 0.88, L.bladeD * 0.56], {
    face: '+y',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: frontBladeOffset
  });

  const frontLedStrip = makeMesh('front_edge_led', ledStripGeo, matGlow, false);
  frontLedStrip.position.set(0, 0, -halfD + 0.006 * S);
  frontBladeOffset.add(frontLedStrip);
  ledStripGeo.dispose();

  for (const sx of [-1, 1]) {
    const cap = makeMesh(`front_end_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matHardware);
    cap.position.set(sx * (L.bladeW * 0.5 - 0.010 * S), 0, 0);
    frontBladeOffset.add(cap);

    const pad = makeMesh(`front_grip_pad_${sx > 0 ? 'l' : 'r'}`, gripPadGeo, matRubber);
    pad.position.set(sx * (L.bladeW * 0.32), -halfH - 0.005 * S, -0.008 * S);
    frontBladeOffset.add(pad);
  }
  endCapGeo.dispose();
  gripPadGeo.dispose();

  const frontKnob = markNamedPart(makeMesh('front_finger_knob', knobGeo, matMetal));
  frontKnob.position.set(0.10 * S, halfH - 0.004 * S, -0.014 * S);
  frontBladeOffset.add(frontKnob);
  const frontKnobCap = makeMesh('front_knob_inlay', knobCapGeo, matHardware);
  frontKnobCap.position.set(0.10 * S, halfH + 0.062 * S, -0.014 * S);
  frontBladeOffset.add(frontKnobCap);
  knobGeo.dispose();
  knobCapGeo.dispose();

  const xFrontPinL = L.xRearL + L.dxClosed;
  const xFrontPinR = L.xRearR + L.dxClosed;
  for (const [tag, xFrontPin] of [['l', xFrontPinL], ['r', xFrontPinR]]) {
    const frontStud = makeMesh(`front_pivot_stud_${tag}`, studGeo, matMetal);
    frontStud.position.set(xFrontPin, halfH - 0.004 * S, 0);
    frontBladeOffset.add(frontStud);
  }

  const armHalfW = 0.024 * S;
  const armPad = 0.026 * S;
  const armPts = [
    [-armPad, -armHalfW],
    [L.linkLen + armPad, -armHalfW],
    [L.linkLen + armPad, armHalfW],
    [-armPad, armHalfW]
  ];
  const slotPad = 0.062 * S;
  const slotHalfW = 0.008 * S;
  const armHole = [
    [slotPad, -slotHalfW],
    [L.linkLen - slotPad, -slotHalfW],
    [L.linkLen - slotPad, slotHalfW],
    [slotPad, slotHalfW]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.012 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.016 * S,
    bevelSegments: 2,
    holes: [armHole]
  }));

  for (const [tag, xPin] of [['l', L.xRearL], ['r', L.xRearR]]) {
    const rearStud = makeMesh(`rear_pivot_stud_${tag}`, studGeo, matMetal);
    rearStud.position.set(xPin, L.bladeTopY - 0.004 * S, L.zRear);
    animGroup.add(rearStud);

    const linkPivot = markNamedPart(mountPivotAtLocal(`link_${tag}_pivot`, animGroup, [xPin, L.yLink, L.zRear], {
      role: 'linkage_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-85, -18] },
      defaultOpenRatio: spreadAmount
    }));
    const linkOffset = makeOffsetGroup(linkPivot, `link_${tag}_offset`, { rot: [0, -L.linkAng, 0] });

    const armMesh = makeMesh(`linkage_arm_${tag}`, armGeo, matMetal);
    armMesh.rotation.x = Math.PI / 2;
    linkOffset.add(armMesh);
  }
  armGeo.dispose();
  studGeo.dispose();

  addSocket('label_anchor', animGroup, [0, L.bladeTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_parallel_ruler',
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