// Asset: analog_dial_kitchen_scale | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'analog_dial_kitchen_scale',
  name: 'Analog Dial Kitchen Scale',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'interactive_mechanism', 'customizable_colorway', 'measurement_prop'],
  sceneTags: ['kitchen', 'scale', 'retro', 'analog', 'appliance', 'dial', 'cooking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of weighing pan or bowl for ingredients, bowls, or small props',
    slot_1: 'Countertop accessory slot beside the scale base for measuring spoons or weights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_enamel',
      options: ['mint_enamel', 'cherry_red', 'cream_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.18,
      max: 0.28,
      step: 0.01
    },
    hasDeepBowl: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    loadAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Retro Scale',
      values: { colorway: 'mint_enamel', accentColor: '', bodyWidth: 0.22, hasDeepBowl: true, loadAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flat Tray Scale',
      values: { colorway: 'cream_vintage', accentColor: '', bodyWidth: 0.18, hasDeepBowl: false, loadAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Duty Cherry Scale',
      values: { colorway: 'cherry_red', accentColor: '', bodyWidth: 0.28, hasDeepBowl: true, loadAmount: 0.85, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Illuminated Night Dial',
      values: { colorway: 'mint_enamel', accentColor: '#00E5FF', bodyWidth: 0.23, hasDeepBowl: true, loadAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Countertop Platform',
      values: { colorway: 'cream_vintage', accentColor: '#FF9E2C', bodyWidth: 0.26, hasDeepBowl: false, loadAmount: 0.2, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'retro_kitchen_timer',
    'vintage_stand_mixer',
    'stainless_measuring_cups',
    'enamel_bread_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_enamel', 'cherry_red', 'cream_vintage'], 'mint_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.18, 0.28, 0.22);
  const hasDeepBowl = options.hasDeepBowl !== undefined ? Boolean(options.hasDeepBowl) : true;
  const loadAmount = clamp(options.loadAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasDeepBowl, loadAmount, nightMode, scale: scaleVal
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
    mint_enamel:   { enamel: '#6EC4A7', trim: '#2E524A', chrome: '#CED6DE', brass: '#D4A24C', rubber: '#2C3036', needle: '#D93B3B', glow: '#FF9E2C' },
    cherry_red:    { enamel: '#C93B4B', trim: '#383E47', chrome: '#D4DCE4', brass: '#E0AE52', rubber: '#282C32', needle: '#F5E6C8', glow: '#FF9E2C' },
    cream_vintage: { enamel: '#EDE2CE', trim: '#5A4636', chrome: '#C8D1DA', brass: '#D4A24C', rubber: '#332C28', needle: '#C93B4B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_enamel;
  const glowHex = resolveHex(accentColor, pal.glow);
  const needleHex = resolveHex(accentColor, pal.needle);

  const S = scaleVal;
  const W = bodyWidth * S;
  const D = W * 0.88;
  const footH = 0.014 * S;
  const plinthH = 0.024 * S;
  const bodyH = 0.185 * S;
  const bodyBotY = footH + plinthH;
  const bodyTopY = bodyBotY + bodyH;
  const topCollarH = 0.018 * S;
  const dialY = bodyBotY + bodyH * 0.54;
  const rDialOuter = Math.min(W * 0.41, bodyH * 0.43);
  const rDialInner = rDialOuter * 0.83;
  const dialPlateZ = D * 0.475;
  const dialFaceZ = dialPlateZ + 0.012 * S;
  const panBaseY = bodyTopY + topCollarH + 0.026 * S;
  const panDropMax = 0.014 * S;
  const rBowl = W * 0.56;
  const bowlH = 0.076 * S;
  const rFoot = 0.018 * S;
  const rShaft = 0.014 * S;
  const rKnob = 0.016 * S;
  const bodySmooth = clamp(roleProfile.smoothness, 2.2, 2.5, 2.35);

  const L = strictLayout({
    S, W, D, footH, plinthH, bodyH, bodyBotY, bodyTopY, topCollarH,
    dialY, rDialOuter, rDialInner, dialPlateZ, dialFaceZ,
    panBaseY, panDropMax, rBowl, bowlH, rFoot, rShaft, rKnob, bodySmooth
  });

  const matEnamel = makeMat('mat_scale_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.34,
    metalness: 0.06,
    clearcoat: 0.35,
    clearcoatRoughness: 0.18,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_scale_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.08
  });
  const matChrome = makeMat('mat_scale_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.55,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_scale_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matNeedle = makeMat('mat_scale_needle', 'secondary_trim', {
    color: needleHex,
    roughness: 0.40,
    metalness: 0.08
  });
  const matDialBacking = makeMat('mat_scale_dial_backing', 'primary_surface', {
    color: '#FAF3E6',
    roughness: 0.44,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: '#DDF2FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBacklight = makeMat('mat_scale_backlight', 'emissive_core', {
    color: glowHex,
    roughness: 0.18,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.06,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_enamel;
    const gHex = rHex(applied.accentColor, p.glow);
    const nHex = rHex(applied.accentColor, p.needle);
    if (matByName.mat_scale_enamel) matByName.mat_scale_enamel.color.set(p.enamel);
    if (matByName.mat_scale_trim) matByName.mat_scale_trim.color.set(p.trim);
    if (matByName.mat_scale_chrome) matByName.mat_scale_chrome.color.set(p.chrome);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_rubber) matByName.mat_scale_rubber.color.set(p.rubber);
    if (matByName.mat_scale_needle) matByName.mat_scale_needle.color.set(nHex);
    if (matByName.mat_scale_backlight) {
      matByName.mat_scale_backlight.color.set(gHex);
      setDayEmissive(matByName.mat_scale_backlight, gHex, 0.06);
      setNightEmissive(matByName.mat_scale_backlight, gHex, 1.45);
    }
  });

  // --- Primary Base, Plinth & Tapered Enamel Housing ---
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, 0.004 * S],
    [L.rFoot * 0.88, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 16);
  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.06, 0],
    [L.rFoot * 1.06, 0.006 * S],
    [0, 0.006 * S]
  ], 16);
  let footIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.W * 0.42);
      const fz = sz * (L.D * 0.40);
      const foot = makeMesh(`scale_foot_${footIdx}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const ring = makeMesh(`scale_foot_ring_${footIdx}`, footRingGeo, matChrome);
      ring.position.set(fx, L.footH - 0.003 * S, fz);
      animGroup.add(ring);
      footIdx += 1;
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 1.06, L.plinthH + 0.008 * S, L.D * 1.06, 0.012 * S, {
    segments: 2, smoothness: L.bodySmooth, taper: 0.96
  }));
  const plinthMesh = markNamedPart(makeMesh('scale_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + (L.plinthH + 0.008 * S) * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeRoundedBox(L.W, L.bodyH, L.D, 0.028 * S, {
    segments: 2, smoothness: L.bodySmooth, taper: 0.88
  });
  const bodyMesh = markNamedPart(makeMesh('scale_body', bodyGeo, matEnamel));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.58, L.topCollarH + 0.010 * S, L.D * 0.54, 0.008 * S, {
    segments: 2, smoothness: 2.3, taper: 0.92
  }));
  const topCollar = markNamedPart(makeMesh('scale_top_collar', collarGeo, matChrome));
  topCollar.position.set(0, L.bodyTopY + L.topCollarH * 0.5 - 0.005 * S, 0);
  animGroup.add(topCollar);
  collarGeo.dispose();

  // Top collar bolts & spirit level detail (top-down polish)
  const boltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.006 * S, 6);
  let boltIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`scale_top_bolt_${boltIdx}`, boltGeo, matBrass);
      bolt.position.set(sx * L.W * 0.21, L.bodyTopY + L.topCollarH + 0.001 * S, sz * L.D * 0.19);
      animGroup.add(bolt);
      boltIdx += 1;
    }
  }
  boltGeo.dispose();

  const levelRingGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.013 * S, 0.007 * S],
    [0, 0.007 * S]
  ], 16);
  const levelRing = makeMesh('scale_level_ring', levelRingGeo, matChrome);
  levelRing.position.set(0, L.bodyTopY - 0.002 * S, -L.D * 0.34);
  animGroup.add(levelRing);
  levelRingGeo.dispose();

  const levelDotGeo = new THREE.SphereGeometry(0.009 * S, 12, 8);
  const levelDot = makeMesh('scale_level_glass', levelDotGeo, matBacklight, false);
  levelDot.scale.set(1, 0.45, 1);
  levelDot.position.set(0, L.bodyTopY + 0.005 * S, -L.D * 0.34);
  animGroup.add(levelDot);
  levelDotGeo.dispose();

  // --- Front Dial Bezel, Calibrated Face, Backlight, Needle & Crystal Lens ---
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [L.rDialOuter * 1.04, -0.024 * S],
    [L.rDialOuter * 1.04, 0.016 * S],
    [L.rDialOuter * 0.98, 0.032 * S],
    [L.rDialInner * 1.01, 0.032 * S],
    [L.rDialInner * 0.99, 0.012 * S],
    [0, 0.012 * S]
  ], 32));
  const dialBezel = markNamedPart(makeMesh('scale_dial_bezel', bezelGeo, matChrome));
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(0, L.dialY, L.dialPlateZ);
  animGroup.add(dialBezel);
  bezelGeo.dispose();

  const dialPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rDialInner * 1.01, 0],
    [L.rDialInner * 1.01, 0.012 * S],
    [0, 0.012 * S]
  ], 28);
  const dialPlate = makeMesh('scale_dial_plate', dialPlateGeo, matDialBacking);
  dialPlate.rotation.x = Math.PI * 0.5;
  dialPlate.position.set(0, L.dialY, L.dialPlateZ);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = '#FAF3E6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.93, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.66, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 50; i++) {
      const ang = -Math.PI * 0.5 + (i / 50) * Math.PI * 2;
      const isMajor = i % 10 === 0;
      const isHalf = i % 5 === 0;
      const rOut = r * 0.91;
      const rIn = isMajor ? r * 0.74 : (isHalf ? r * 0.80 : r * 0.85);
      ctx2d.strokeStyle = isMajor ? '#1F242B' : '#4E5560';
      ctx2d.lineWidth = isMajor ? 5 : (isHalf ? 3 : 2);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx2d.stroke();

      if (isMajor) {
        const kgVal = i / 10;
        const rTxt = r * 0.60;
        ctx2d.fillStyle = '#1F242B';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`${kgVal}`, cx + Math.cos(ang) * rTxt, cy + Math.sin(ang) * rTxt, 48);
      }
    }

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KITCHEN SCALE', cx, cy - r * 0.24, w * 0.44);

    ctx2d.fillStyle = '#38404A';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MAX 5 KG · 20g', cx, cy + r * 0.30, w * 0.44);
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.38,
    metalness: 0.04
  });

  mountSurfaceDecal('scale_dial_face', dialPlate, matDialDecal, [L.rDialInner * 1.82, L.rDialInner * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backlightGeo = new THREE.TorusGeometry(L.rDialInner * 0.96, 0.0038 * S, 8, 32);
  const dialBacklight = makeMesh('scale_dial_backlight', backlightGeo, matBacklight, false);
  dialBacklight.position.set(0, L.dialY, L.dialFaceZ + 0.005 * S);
  animGroup.add(dialBacklight);
  backlightGeo.dispose();

  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.dialY, L.dialFaceZ + 0.011 * S], {
    role: 'dial_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-320, 0] },
    defaultOpenRatio: loadAmount
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_load_offset', { rot: [0, 0, -loadAmount * 5.2] });

  const needlePts = [
    [-0.0045 * S, -L.rDialInner * 0.24],
    [0.0045 * S, -L.rDialInner * 0.24],
    [0.0032 * S, L.rDialInner * 0.08],
    [0.0014 * S, L.rDialInner * 0.76],
    [0, L.rDialInner * 0.85],
    [-0.0014 * S, L.rDialInner * 0.76],
    [-0.0032 * S, L.rDialInner * 0.08]
  ];
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(needlePts, 0.0034 * S, 0.0009 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const needleBlade = markNamedPart(makeMesh('scale_needle_blade', needleGeo, matNeedle, false));
  needleOffset.add(needleBlade);
  needleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, -0.002 * S],
    [0.0095 * S, -0.002 * S],
    [0.0095 * S, 0.0035 * S],
    [0.006 * S, 0.0065 * S],
    [0, 0.0075 * S]
  ], 16);
  const needleCap = makeMesh('scale_needle_cap', capGeo, matBrass, false);
  needleCap.rotation.x = Math.PI * 0.5;
  needleOffset.add(needleCap);
  capGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rDialInner * 0.55, 0.0068 * S],
    [L.rDialInner * 0.88, 0.0032 * S],
    [L.rDialInner * 1.00, 0],
    [L.rDialInner * 0.98, -0.002 * S],
    [0, 0.005 * S]
  ], 28);
  const dialGlass = markNamedPart(makeMesh('scale_dial_glass', glassGeo, matGlass, false));
  dialGlass.rotation.x = Math.PI * 0.5;
  dialGlass.position.set(0, L.dialY, L.dialFaceZ + 0.018 * S);
  animGroup.add(dialGlass);
  glassGeo.dispose();

  // --- Side Tare Lever (Hinge Mechanism Baseline) & Left Calibration Knob ---
  const leverX = -L.W * 0.455;
  const leverY = L.bodyBotY + L.bodyH * 0.78;
  const leverBossGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.014 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  const leverBoss = makeMesh('scale_lever_boss', leverBossGeo, matChrome);
  leverBoss.rotation.z = Math.PI * 0.5;
  leverBoss.position.set(leverX + 0.010 * S, leverY, 0);
  animGroup.add(leverBoss);
  leverBossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX - 0.006 * S, leverY, 0], {
    role: 'tare_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0.18, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.010 * S, 0.044 * S, 0.003 * S, 1, 2.6));
  const leverArm = makeMesh('scale_lever_arm', leverArmGeo, matChrome);
  leverArm.position.set(-0.006 * S, 0, 0.016 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.011 * S, -0.010 * S],
    [0.013 * S, 0],
    [0.011 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 16);
  const leverKnob = makeMesh('scale_lever_knob', leverKnobGeo, matBrass);
  leverKnob.rotation.z = Math.PI * 0.5;
  leverKnob.position.set(-0.010 * S, 0, 0.036 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // Left Flank Zeroing Thumbwheel & Recessed Badge
  const leftKnobX = L.W * 0.455;
  const knobStemGeo = makeLatheProfile([
    [0, 0],
    [0.008 * S, 0],
    [0.008 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  const leftStem = makeMesh('scale_left_knob_stem', knobStemGeo, matChrome);
  leftStem.rotation.z = -Math.PI * 0.5;
  leftStem.position.set(leftKnobX - 0.008 * S, leverY, 0);
  animGroup.add(leftStem);
  knobStemGeo.dispose();

  const thumbwheelGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob, 0],
    [L.rKnob * 1.04, 0.004 * S],
    [L.rKnob * 1.04, 0.012 * S],
    [L.rKnob * 0.88, 0.016 * S],
    [0, 0.016 * S]
  ], 20);
  const leftKnob = makeMesh('scale_left_knob', thumbwheelGeo, matBrass);
  leftKnob.rotation.z = -Math.PI * 0.5;
  leftKnob.position.set(leftKnobX + 0.010 * S, leverY, 0);
  animGroup.add(leftKnob);
  thumbwheelGeo.dispose();

  const leftBadgeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, L.bodyH * 0.24, L.D * 0.42, 0.008 * S, 0.004 * S, 0.003 * S, {
    upAxis: '+x'
  }));
  const leftBadge = makeMesh('scale_left_badge', leftBadgeGeo, matChrome);
  leftBadge.position.set(L.W * 0.478, L.bodyBotY + L.bodyH * 0.36, 0);
  animGroup.add(leftBadge);
  leftBadgeGeo.dispose();

  // --- Back Face Inspection Hatch, Rivets & Spec Decal (Back-3/4 Polish) ---
  const backHatchY = L.bodyBotY + L.bodyH * 0.46;
  const backWallZ = -L.D * 0.472;
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.58, L.bodyH * 0.46, 0.016 * S, 0.006 * S, 1, 2.6));
  const backPlate = markNamedPart(makeMesh('scale_back_hatch', backPlateGeo, matChrome));
  backPlate.position.set(0, backHatchY, backWallZ - 0.003 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  let rIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`scale_back_rivet_${rIdx}`, rivetGeo, matBrass);
      rv.position.set(sx * L.W * 0.24, backHatchY + sy * L.bodyH * 0.17, backWallZ - 0.011 * S);
      animGroup.add(rv);
      rIdx += 1;
    }
  }
  rivetGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_scale_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E7D0';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL RT-5000', w * 0.5, h * 0.34, w - 36);
    ctx2d.fillStyle = '#CED6DE';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('CALIBRATED · 5KG MAX', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('scale_back_spec_decal', backPlate, matSpecDecal, [L.W * 0.40, L.bodyH * 0.24], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.36, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const backHandle = makeMesh('scale_back_handle', handleGeo, matTrim);
  backHandle.position.set(0, L.bodyTopY - 0.024 * S, -L.D * 0.455);
  animGroup.add(backHandle);
  handleGeo.dispose();

  // --- Weighing Platform / Mixing Bowl Assembly (Prismatic Slide) ---
  const panPivot = markNamedPart(mountPivotAtLocal('pan_pivot', animGroup, [0, L.panBaseY, 0], {
    role: 'weigh_pan_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.panDropMax, 0] },
    defaultOpenRatio: loadAmount
  }));
  const panOffset = makeOffsetGroup(panPivot, 'pan_load_offset', { pos: [0, -loadAmount * L.panDropMax, 0] });

  const shaftGeo = makeLatheProfile([
    [0, -0.058 * S],
    [L.rShaft, -0.058 * S],
    [L.rShaft, 0.006 * S],
    [L.rShaft * 1.45, 0.006 * S],
    [L.rShaft * 1.45, 0.014 * S],
    [0, 0.014 * S]
  ], 18);
  const plungerShaft = markNamedPart(makeMesh('scale_plunger_shaft', shaftGeo, matChrome));
  panOffset.add(plungerShaft);
  shaftGeo.dispose();

  const spiderArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.68, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5));
  const spiderX = makeMesh('scale_spider_x', spiderArmGeo, matChrome);
  spiderX.position.set(0, 0.012 * S, 0);
  panOffset.add(spiderX);
  const spiderZ = makeMesh('scale_spider_z', spiderArmGeo, matChrome);
  spiderZ.rotation.y = Math.PI * 0.5;
  spiderZ.position.set(0, 0.012 * S, 0);
  panOffset.add(spiderZ);
  spiderArmGeo.dispose();

  let topSocketY = 0.024 * S;

  if (hasDeepBowl) {
    const padGeo = makeLatheProfile([
      [0, 0],
      [L.rBowl * 0.44, 0],
      [L.rBowl * 0.46, 0.008 * S],
      [0, 0.008 * S]
    ], 24);
    const bowlPad = makeMesh('scale_bowl_pad', padGeo, matRubber);
    bowlPad.position.set(0, 0.016 * S, 0);
    panOffset.add(bowlPad);
    padGeo.dispose();

    const bowlGeo = makeLatheProfile([
      [0, 0],
      [L.rBowl * 0.48, 0],
      [L.rBowl * 0.72, L.bowlH * 0.24],
      [L.rBowl * 0.94, L.bowlH * 0.68],
      [L.rBowl * 1.00, L.bowlH * 0.94],
      [L.rBowl * 1.04, L.bowlH],
      [L.rBowl * 0.96, L.bowlH],
      [L.rBowl * 0.90, L.bowlH * 0.90],
      [L.rBowl * 0.84, L.bowlH * 0.64],
      [L.rBowl * 0.64, L.bowlH * 0.26],
      [L.rBowl * 0.42, 0.010 * S],
      [0, 0.010 * S]
    ], 32);
    const bowlMesh = markNamedPart(makeMesh('scale_mixing_bowl', bowlGeo, matChrome));
    bowlMesh.position.set(0, 0.020 * S, 0);
    panOffset.add(bowlMesh);
    bowlGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.010 * S, 0.044 * S, 0.004 * S, 1, 2.5));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const ear = makeMesh(`scale_bowl_ear_${side}`, earGeo, matBrass);
      ear.position.set(sx * (L.rBowl * 1.02), 0.020 * S + L.bowlH * 0.90, 0);
      panOffset.add(ear);
    }
    earGeo.dispose();
    topSocketY = 0.032 * S;
  } else {
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.W * 1.06, 0.022 * S, L.D * 1.04, 0.016 * S, 0.009 * S, 0.005 * S, { upAxis: '+y' }
    ));
    const trayMesh = markNamedPart(makeMesh('scale_flat_tray', trayGeo, matChrome));
    trayMesh.position.set(0, 0.026 * S, 0);
    panOffset.add(trayMesh);
    trayGeo.dispose();

    const bumperGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.005 * S, 10);
    let bIdx = 1;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bp = makeMesh(`scale_tray_bumper_${bIdx}`, bumperGeo, matRubber);
        bp.position.set(sx * L.W * 0.42, 0.036 * S, sz * L.D * 0.40);
        panOffset.add(bp);
        bIdx += 1;
      }
    }
    bumperGeo.dispose();
    topSocketY = 0.034 * S;
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', panOffset, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.W * 0.72, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, bodyMesh, dialBezel], {
    name: 'col_scale_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(panOffset, {
    name: 'col_scale_pan',
    type: 'box',
    parentNode: panOffset,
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