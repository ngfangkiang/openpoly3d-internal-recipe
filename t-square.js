// Asset: t_square | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Precision Drafting T-Square with rabbeted stock, swivel protractor head, brass cam-lock lever & sliding vernier cursor
// Rig: hinge_mechanism (blade_pivot Y-swivel, lever_pivot X-cam lock, conditional cursor_slide_pivot Z-prismatic)

export const meta = {
  id: 't_square',
  name: 'Drafting T-Square',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_tool', 'adjustable_angle', 'customizable_colorway'],
  sceneTags: ['drafting', 't_square', 'ruler', 'architecture', 'workshop', 'tool', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface of the T-square stock head for resting drafting weights, pencils, or small props',
    slot_1: 'Graduated blade upper edge anchor for aligning a set square, stylus, or small drafting accessory'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'maple_acrylic', 'anodized_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.65,
      max: 1.25,
      step: 0.05
    },
    hasSlidingCursor: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bladeAngle: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -30,
      max: 30,
      step: 5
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Master T-Square',
      values: { colorway: 'walnut_brass', accentColor: '', bladeLength: 0.92, hasSlidingCursor: true, bladeAngle: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Maple T-Square',
      values: { colorway: 'maple_acrylic', accentColor: '', bladeLength: 0.65, hasSlidingCursor: false, bladeAngle: 0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Anodized Drafting T-Square',
      values: { colorway: 'anodized_pro', accentColor: '', bladeLength: 1.25, hasSlidingCursor: true, bladeAngle: 15, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Illuminated CAD Night T-Square',
      values: { colorway: 'anodized_pro', accentColor: '#00E5FF', bladeLength: 0.95, hasSlidingCursor: true, bladeAngle: -20, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Angled Architect Swivel T-Square',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', bladeLength: 1.10, hasSlidingCursor: false, bladeAngle: 25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'drafting_compass',
    'architect_triangle_set',
    'wooden_drafting_table',
    'brass_vernier_caliper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'maple_acrylic', 'anodized_pro'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.65, 1.25, 0.92);
  const hasSlidingCursor = options.hasSlidingCursor !== undefined ? Boolean(options.hasSlidingCursor) : true;
  const bladeAngle = clamp(options.bladeAngle, -30, 30, 0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasSlidingCursor, bladeAngle, nightMode, scale: scaleVal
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
    walnut_brass:  { stock: '#7D4F2D', blade: '#DFC08E', brass: '#D4A24C', iron: '#3A414A', led: '#FF9E2C', acrylic: '#BCEBFF' },
    maple_acrylic: { stock: '#C89B62', blade: '#F2E5CF', brass: '#C4CCD4', iron: '#4B5563', led: '#38BDF8', acrylic: '#D6F3FF' },
    anodized_pro:  { stock: '#343D4B', blade: '#C6D0DC', brass: '#D9A74A', iron: '#262C36', led: '#00E5FF', acrylic: '#9EE6FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bladeL = bladeLength * S;
  const stockW = 0.46 * S;
  const stockH = 0.044 * S;
  const stockD = 0.088 * S;
  const padH = 0.008 * S;
  const stockBotY = padH * 0.65;
  const stockTopY = stockBotY + stockH;
  const stockZ = -bladeL * 0.42;
  const rHub = 0.064 * S;
  const hubH = 0.016 * S;
  const hubTopY = stockTopY + hubH - 0.004 * S;
  const bladeW = 0.072 * S;
  const bladeH = 0.014 * S;
  const bladeCenterY = stockTopY - 0.004 * S + bladeH * 0.5;
  const bladeTopY = bladeCenterY + bladeH * 0.5;
  const rKnob = 0.032 * S;
  const knobH = 0.034 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const L = strictLayout({
    S, bladeL, stockW, stockH, stockD, padH, stockBotY, stockTopY, stockZ,
    rHub, hubH, hubTopY, bladeW, bladeH, bladeCenterY, bladeTopY, rKnob, knobH,
    smoothVal, hasSlidingCursor, bladeAngle
  });

  const isAnodized = colorway === 'anodized_pro';
  const matStock = makeMat('mat_tsquare_stock', isAnodized ? 'primary_surface' : 'wood_natural', {
    color: pal.stock,
    roughness: isAnodized ? 0.40 : 0.72,
    metalness: isAnodized ? 0.44 : 0.03,
    hdrMetalness: isAnodized ? 0.78 : 0.04
  });
  const matBlade = makeMat('mat_tsquare_blade', 'primary_surface', {
    color: pal.blade,
    roughness: colorway === 'walnut_brass' ? 0.54 : 0.34,
    metalness: colorway === 'walnut_brass' ? 0.06 : 0.42,
    hdrMetalness: colorway === 'walnut_brass' ? 0.08 : 0.76
  });
  const matBrass = makeMat('mat_tsquare_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tsquare_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_tsquare_rubber', 'secondary_trim', {
    color: '#262B32',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matAcrylic = makeMat('mat_tsquare_acrylic', 'glass_clear', {
    color: pal.acrylic,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_tsquare_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const lHex = rHex(applied.accentColor, p.led);
    const anod = applied.colorway === 'anodized_pro';
    if (matByName.mat_tsquare_stock) {
      matByName.mat_tsquare_stock.color.set(p.stock);
      setBasePbr(matByName.mat_tsquare_stock, { roughness: anod ? 0.40 : 0.72, metalness: anod ? 0.44 : 0.03, hdrMetalness: anod ? 0.78 : 0.04 });
    }
    if (matByName.mat_tsquare_blade) {
      matByName.mat_tsquare_blade.color.set(p.blade);
      setBasePbr(matByName.mat_tsquare_blade, { roughness: applied.colorway === 'walnut_brass' ? 0.54 : 0.34, metalness: applied.colorway === 'walnut_brass' ? 0.06 : 0.42 });
    }
    if (matByName.mat_tsquare_brass) matByName.mat_tsquare_brass.color.set(p.brass);
    if (matByName.mat_tsquare_iron) matByName.mat_tsquare_iron.color.set(p.iron);
    if (matByName.mat_tsquare_acrylic) matByName.mat_tsquare_acrylic.color.set(p.acrylic);
    if (matByName.mat_tsquare_led) {
      matByName.mat_tsquare_led.color.set(lHex);
      setDayEmissive(matByName.mat_tsquare_led, lHex, 0.16);
      setNightEmissive(matByName.mat_tsquare_led, lHex, 1.35);
    }
  });

  const stockGroup = makeGroup('t_stock_assembly');
  animGroup.add(stockGroup);

  const padGeo = makeRoundedBox(0.095 * S, L.padH, L.stockD * 0.76, 0.003 * S, 2, 2.5);
  for (const [idx, sx] of [-1, 1].entries()) {
    const pad = makeMesh(`t_stock_pad_${idx === 0 ? 'r' : 'l'}`, padGeo, matRubber);
    pad.position.set(sx * L.stockW * 0.34, L.padH * 0.5, L.stockZ);
    stockGroup.add(pad);
  }
  padGeo.dispose();

  const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW, L.stockH, L.stockD, 0.010 * S, 2, L.smoothVal));
  const stockMesh = markNamedPart(makeMesh('t_stock_base', stockGeo, matStock));
  stockMesh.position.set(0, L.stockBotY + L.stockH * 0.5, L.stockZ);
  stockGroup.add(stockMesh);
  stockGeo.dispose();

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 0.94, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.6));
  const lipMesh = markNamedPart(makeMesh('t_stock_lip', lipGeo, matBrass));
  lipMesh.position.set(0, L.stockBotY + 0.012 * S, L.stockZ + L.stockD * 0.5 + 0.003 * S);
  stockGroup.add(lipMesh);
  lipGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.stockH + 0.008 * S, L.stockD + 0.008 * S, 0.007 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [ci, sx] of [-1, 1].entries()) {
    const tag = ci === 0 ? 'r' : 'l';
    const cap = makeMesh(`t_stock_cap_${tag}`, capGeo, matBrass);
    cap.position.set(sx * (L.stockW * 0.5 - 0.008 * S), L.stockBotY + L.stockH * 0.5, L.stockZ);
    stockGroup.add(cap);
    for (const [ri, sz] of [-1, 1].entries()) {
      const rvt = makeMesh(`t_stock_rivet_${tag}_${ri + 1}`, rivetGeo, matIron);
      rvt.position.set(sx * (L.stockW * 0.5 - 0.008 * S), L.stockTopY + 0.004 * S, L.stockZ + sz * L.stockD * 0.28);
      stockGroup.add(rvt);
    }
  }
  capGeo.dispose();
  rivetGeo.dispose();

  const plaqueBayGeo = makeRecessedPanel(0.115 * S, 0.012 * S, 0.036 * S, 0.007 * S, 0.005 * S, 0.0025 * S, { upAxis: '+y' });
  const plaqueBay = markNamedPart(makeMesh('t_stock_plaque_bay', plaqueBayGeo, matBrass));
  plaqueBay.position.set(-L.stockW * 0.29, L.stockTopY + 0.003 * S, L.stockZ);
  stockGroup.add(plaqueBay);
  plaqueBayGeo.dispose();

  const matMakerPlaque = makeCanvasDecal('mat_tsquare_maker_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2D18A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MASTER T-SQUARE', w * 0.5, h * 0.38, w - 24);
    ctx2d.fillStyle = '#C8A664';
    ctx2d.font = 'bold 13px monospace';
    ctx2d.fillText('PRECISION NO.01', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('t_maker_plaque', plaqueBay, matMakerPlaque, [0.098 * S, 0.024 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: stockGroup
  });

  const hangCollarGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.008 * S], [0.013 * S, 0.011 * S], [0, 0.011 * S]
  ], 14);
  const hangCollar = makeMesh('t_stock_hang_collar', hangCollarGeo, matBrass);
  hangCollar.position.set(L.stockW * 0.33, L.stockTopY - 0.002 * S, L.stockZ);
  stockGroup.add(hangCollar);
  hangCollarGeo.dispose();

  const hangRing = makeMesh('t_stock_hang_ring', new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 16), matIron);
  hangRing.rotation.x = Math.PI * 0.5;
  hangRing.position.set(L.stockW * 0.5 + 0.014 * S, L.stockBotY + L.stockH * 0.5, L.stockZ);
  stockGroup.add(hangRing);

  const rearGripGeo = makeRoundedBox(L.stockW * 0.82, L.stockH * 0.56, 0.014 * S, 0.004 * S, 2, 2.5);
  const rearGrip = makeMesh('t_stock_rear_grip', rearGripGeo, matRubber);
  rearGrip.position.set(0, L.stockBotY + L.stockH * 0.5, L.stockZ - L.stockD * 0.5 - 0.003 * S);
  stockGroup.add(rearGrip);
  rearGripGeo.dispose();

  const rearBoltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 6);
  for (const [bi, bx] of [-0.34, -0.14, 0.14, 0.34].entries()) {
    const bolt = makeMesh(`t_stock_rear_bolt_${bi + 1}`, rearBoltGeo, matBrass);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx * L.stockW, L.stockBotY + L.stockH * 0.5, L.stockZ - L.stockD * 0.5 - 0.008 * S);
    stockGroup.add(bolt);
  }
  rearBoltGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, 0], [L.rHub, 0], [L.rHub, L.hubH * 0.55], [L.rHub * 0.90, L.hubH], [0, L.hubH]
  ], 22);
  const hubMesh = markNamedPart(makeMesh('t_protractor_base', hubGeo, matBrass));
  hubMesh.position.set(0, L.stockTopY - 0.004 * S, L.stockZ);
  stockGroup.add(hubMesh);
  hubGeo.dispose();

  const matProtractorDial = makeCanvasDecal('mat_tsquare_protractor_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = '#252B34';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let deg = 0; deg < 360; deg += 10) {
      const a = (deg * Math.PI) / 180;
      const major = deg % 30 === 0;
      const r0 = major ? rOuter - 28 : rOuter - 18;
      ctx2d.strokeStyle = major ? '#FFF3D1' : '#C4A259';
      ctx2d.lineWidth = major ? 3.5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * (rOuter - 8), cy + Math.sin(a) * (rOuter - 8));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2D18A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0°', cx, cy + rOuter * 0.52, 48);
    ctx2d.fillText('90°', cx - rOuter * 0.54, cy, 48);
    ctx2d.fillText('90°', cx + rOuter * 0.54, cy, 48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('t_protractor_dial', hubMesh, matProtractorDial, [L.rHub * 1.62, L.rHub * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: stockGroup
  });

  const arcPts = [];
  for (let i = 0; i <= 10; i++) {
    const a = (-52 + (104 * i) / 10) * (Math.PI / 180);
    arcPts.push([Math.sin(a) * (L.rHub + 0.022 * S), Math.cos(a) * (L.rHub + 0.022 * S)]);
  }
  for (let i = 10; i >= 0; i--) {
    const a = (-52 + (104 * i) / 10) * (Math.PI / 180);
    arcPts.push([Math.sin(a) * (L.rHub + 0.004 * S), Math.cos(a) * (L.rHub + 0.004 * S)]);
  }
  const arcGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arcPts, 0.011 * S, 0.0025 * S, { axis: 'y', bevelSegments: 1 }));
  const arcMesh = markNamedPart(makeMesh('t_protractor_arc', arcGeo, matIron));
  arcMesh.position.set(0, L.stockTopY - 0.001 * S, L.stockZ);
  stockGroup.add(arcMesh);
  arcGeo.dispose();

  const indexPipGeo = makeRoundedBox(0.010 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.4);
  const indexPip = makeMesh('t_protractor_zero_pip', indexPipGeo, matLed, false);
  indexPip.position.set(0, L.stockTopY + 0.008 * S, L.stockZ + L.rHub + 0.014 * S);
  stockGroup.add(indexPip);
  indexPipGeo.dispose();

  const bladePivot = markNamedPart(mountPivotAtLocal('blade_pivot', animGroup, [0, L.bladeCenterY, L.stockZ], {
    role: 'swivel_blade',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 35] },
    defaultOpenRatio: (L.bladeAngle + 35) / 70
  }));
  const bladeOffset = makeOffsetGroup(bladePivot, 'blade_angle_offset', {
    rot: [0, THREE.MathUtils.degToRad(L.bladeAngle), 0]
  });

  const yokePts = [
    [-L.bladeW * 0.64, -0.022 * S],
    [L.bladeW * 0.64, -0.022 * S],
    [L.bladeW * 0.56, 0.115 * S],
    [-L.bladeW * 0.56, 0.115 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, L.bladeH + 0.010 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const yokeMesh = markNamedPart(makeMesh('t_blade_yoke', yokeGeo, matBrass));
  yokeMesh.position.set(0, -L.bladeH * 0.5 - 0.003 * S, 0);
  bladeOffset.add(yokeMesh);
  yokeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 6);
  for (const [bi, bx, bz] of [[1, -0.024, 0.068], [2, 0.024, 0.068], [3, -0.020, 0.098], [4, 0.020, 0.098]]) {
    const b = makeMesh(`t_blade_bolt_${bi}`, boltGeo, matIron);
    b.position.set(bx * S, L.bladeH * 0.5 + 0.007 * S, bz * S);
    bladeOffset.add(b);
  }
  boltGeo.dispose();

  const bladeGeo = makeRoundedBox(L.bladeW, L.bladeH, L.bladeL, 0.0035 * S, 2, 2.5);
  const bladeMesh = markNamedPart(makeMesh('t_blade_main', bladeGeo, matBlade));
  bladeMesh.position.set(0, 0, L.bladeL * 0.5);
  bladeOffset.add(bladeMesh);
  bladeGeo.dispose();

  const bevelPts = [
    [0, -L.bladeH * 0.42],
    [0.014 * S, -L.bladeH * 0.42],
    [0.014 * S, -L.bladeH * 0.12],
    [0, L.bladeH * 0.42]
  ];
  const bevelGeoL = makeBeveledExtrude(bevelPts, L.bladeL - 0.11 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 });
  const bevelL = makeMesh('t_blade_bevel_l', bevelGeoL, matAcrylic, false);
  bevelL.position.set(L.bladeW * 0.5 - 0.002 * S, 0, 0.095 * S);
  bladeOffset.add(bevelL);
  bevelGeoL.dispose();

  const bevelPtsR = [
    [-0.014 * S, -L.bladeH * 0.42],
    [0, -L.bladeH * 0.42],
    [0, L.bladeH * 0.42],
    [-0.014 * S, -L.bladeH * 0.12]
  ];
  const bevelGeoR = makeBeveledExtrude(bevelPtsR, L.bladeL - 0.11 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 });
  const bevelR = makeMesh('t_blade_bevel_r', bevelGeoR, matAcrylic, false);
  bevelR.position.set(-L.bladeW * 0.5 + 0.002 * S, 0, 0.095 * S);
  bladeOffset.add(bevelR);
  bevelGeoR.dispose();

  const matScaleDecal = makeCanvasDecal('mat_tsquare_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242C';
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const y = h - 18 - ((h - 36) * i) / steps;
      const major = i % 5 === 0;
      const tickLen = major ? 28 : 15;
      ctx2d.lineWidth = major ? 3 : 1.6;
      ctx2d.beginPath();
      ctx2d.moveTo(4, y);
      ctx2d.lineTo(4 + tickLen, y);
      ctx2d.moveTo(w - 4, y);
      ctx2d.lineTo(w - 4 - tickLen, y);
      ctx2d.stroke();
      if (major && i > 0 && i < steps) {
        const label = String(i * 2);
        ctx2d.fillText(label, w * 0.5, y, w - 68);
      }
    }
  }, { width: 128, height: 512, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('t_blade_scale_decal', bladeMesh, matScaleDecal, [L.bladeW * 0.86, L.bladeL * 0.80], {
    face: '+y',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045 * S,
    parent: bladeOffset
  });

  const ledStripGeo = makeRoundedBox(0.006 * S, 0.004 * S, L.bladeL * 0.68, 0.0015 * S, 1, 2.2);
  const ledStrip = makeMesh('t_blade_led_strip', ledStripGeo, matLed, false);
  ledStrip.position.set(0, L.bladeH * 0.5 + 0.0012 * S, L.bladeL * 0.54);
  bladeOffset.add(ledStrip);
  ledStripGeo.dispose();

  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW + 0.016 * S, L.bladeH + 0.008 * S, 0.036 * S, 0.005 * S, 2, 2.5));
  const tipCap = markNamedPart(makeMesh('t_blade_tip_cap', tipCapGeo, matBrass));
  tipCap.position.set(0, 0, L.bladeL - 0.008 * S);
  bladeOffset.add(tipCap);
  tipCapGeo.dispose();

  const tipRing = makeMesh('t_blade_tip_ring', new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 16), matIron);
  tipRing.rotation.x = Math.PI * 0.5;
  tipRing.position.set(0, 0, L.bladeL + 0.016 * S);
  bladeOffset.add(tipRing);

  const tipFootH = L.bladeCenterY - L.bladeH * 0.5 + 0.004 * S;
  const tipFootGeo = makeRoundedBox(L.bladeW * 0.72, tipFootH, 0.024 * S, 0.004 * S, 2, 2.5);
  const tipFoot = makeMesh('t_blade_tip_foot', tipFootGeo, matRubber);
  tipFoot.position.set(0, -L.bladeH * 0.5 - tipFootH * 0.5 + 0.004 * S, L.bladeL - 0.010 * S);
  bladeOffset.add(tipFoot);
  tipFootGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hubTopY + 0.004 * S, L.stockZ], {
    role: 'lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: L.bladeAngle !== 0 ? 0.35 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [L.bladeAngle !== 0 ? -0.32 : 0, 0, 0]
  });

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.76, 0],
    [L.rKnob * 0.76, L.knobH * 0.35],
    [L.rKnob, L.knobH * 0.45],
    [L.rKnob, L.knobH * 0.88],
    [L.rKnob * 0.82, L.knobH],
    [0, L.knobH]
  ], 18);
  const knobMesh = markNamedPart(makeMesh('t_lock_knob', knobGeo, matBrass));
  knobMesh.position.set(0, -0.004 * S, 0);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  const knurlGeo = makeRoundedBox(0.006 * S, L.knobH * 0.42, 0.008 * S, 0.0018 * S, 1, 2.2);
  for (let ki = 0; ki < 6; ki++) {
    const a = (ki * Math.PI) / 3;
    const kn = makeMesh(`t_lock_knurl_${ki + 1}`, knurlGeo, matIron);
    kn.position.set(Math.sin(a) * L.rKnob * 0.96, L.knobH * 0.62, Math.cos(a) * L.rKnob * 0.96);
    kn.rotation.y = a;
    leverOffset.add(kn);
  }
  knurlGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.011 * S, 0], [0.011 * S, 0], [0.008 * S, -0.088 * S], [-0.008 * S, -0.088 * S]
  ], 0.010 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const leverArm = markNamedPart(makeMesh('t_lock_lever', leverArmGeo, matBrass));
  leverArm.position.set(0, L.knobH * 0.62, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.032 * S, 0.005 * S, 2, 2.5);
  const leverGrip = makeMesh('t_lock_grip', leverGripGeo, matRubber);
  leverGrip.position.set(0, L.knobH * 0.62 + 0.005 * S, -0.082 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const leverLed = makeMesh('t_lock_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matLed, false);
  leverLed.position.set(0, L.knobH + 0.001 * S, 0);
  leverOffset.add(leverLed);

  if (L.hasSlidingCursor) {
    const cursorPivot = markNamedPart(mountPivotAtLocal('cursor_slide_pivot', bladeOffset, [0, 0, L.bladeL * 0.46], {
      role: 'cursor_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [-L.bladeL * 0.24, L.bladeL * 0.30] },
      defaultOpenRatio: 0.45
    }));
    const cursorOffset = makeOffsetGroup(cursorPivot, 'cursor_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bladeH + 0.014 * S, 0.072 * S, 0.0035 * S, 2, 2.5));
    for (const [ri, sx] of [-1, 1].entries()) {
      const rail = makeMesh(`t_cursor_rail_${ri === 0 ? 'r' : 'l'}`, railGeo, matBrass);
      rail.position.set(sx * (L.bladeW * 0.5 + 0.015 * S), 0.002 * S, 0);
      cursorOffset.add(rail);
    }
    railGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW + 0.040 * S, 0.009 * S, 0.018 * S, 0.0025 * S, 2, 2.5));
    for (const [bi, sz] of [-1, 1].entries()) {
      const bridge = makeMesh(`t_cursor_bridge_${bi === 0 ? 'b' : 'f'}`, bridgeGeo, matIron);
      bridge.position.set(0, L.bladeH * 0.5 + 0.009 * S, sz * 0.025 * S);
      cursorOffset.add(bridge);
    }
    bridgeGeo.dispose();

    const bezelRing = markNamedPart(makeMesh('t_cursor_bezel', new THREE.TorusGeometry(0.026 * S, 0.0045 * S, 8, 18), matBrass));
    bezelRing.rotation.x = Math.PI * 0.5;
    bezelRing.position.set(0, L.bladeH * 0.5 + 0.014 * S, 0);
    cursorOffset.add(bezelRing);

    const lensGeo = makeSmoothBlob(0.024 * S, { wSeg: 14, hSeg: 10, amp: 0.0, scaleX: 1.0, scaleY: 0.32, scaleZ: 1.0, seed: 3 });
    const lensMesh = makeMesh('t_cursor_lens', lensGeo, matAcrylic, false);
    lensMesh.position.set(0, L.bladeH * 0.5 + 0.014 * S, 0);
    cursorOffset.add(lensMesh);
    lensGeo.dispose();

    const reticleGeo = makeRoundedBox(0.036 * S, 0.003 * S, 0.003 * S, 0.001 * S, 1, 2.0);
    const reticle = makeMesh('t_cursor_reticle', reticleGeo, matLed, false);
    reticle.position.set(0, L.bladeH * 0.5 + 0.011 * S, 0);
    cursorOffset.add(reticle);
    reticleGeo.dispose();

    const screwGeo = makeLatheProfile([
      [0, 0], [0.005 * S, 0], [0.005 * S, 0.012 * S], [0.012 * S, 0.014 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const screwMesh = makeMesh('t_cursor_screw', screwGeo, matBrass);
    screwMesh.rotation.z = -Math.PI * 0.5;
    screwMesh.position.set(L.bladeW * 0.5 + 0.020 * S, 0.002 * S, 0);
    cursorOffset.add(screwMesh);
    screwGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.stockTopY, L.stockZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', bladeOffset, [0, L.bladeH * 0.5, L.bladeL * 0.68], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(stockGroup, {
    name: 'col_t_stock',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bladeOffset, {
    name: 'col_t_blade',
    type: 'box',
    parentNode: bladeOffset,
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