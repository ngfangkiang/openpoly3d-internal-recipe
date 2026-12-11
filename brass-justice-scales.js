// Asset: brass_justice_scales | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted brass justice balance scales with articulated tilting beam, plumb-hanging pans, calibrated dial, and optional weight set.
export const meta = {
  id: 'brass_justice_scales',
  name: 'Brass Justice Scales',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'interactive_balance', 'weight_slots', 'customizable_colorway'],
  sceneTags: ['justice', 'scales', 'brass', 'balance', 'law', 'courtroom', 'antique', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left weighing pan center for placing calibration weights, coins, or small props',
    slot_2: 'Right weighing pan center for placing calibration weights, coins, or small props',
    top_stack: 'Front plinth apron tray for resting spare brass weights or courtroom gavel'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'antique_verdigris', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasWeightSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltBalance: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Justice Scales',
      values: { colorway: 'royal_brass', accentColor: '', beamSpan: 0.48, hasWeightSet: true, tiltBalance: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apothecary Balance',
      values: { colorway: 'antique_verdigris', accentColor: '', beamSpan: 0.36, hasWeightSet: false, tiltBalance: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand High Court Scales',
      values: { colorway: 'obsidian_gold', accentColor: '', beamSpan: 0.62, hasWeightSet: true, tiltBalance: 0.4, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Arcane Verdict Balance',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', beamSpan: 0.50, hasWeightSet: true, tiltBalance: -0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Merchant Balance',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', beamSpan: 0.58, hasWeightSet: false, tiltBalance: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_judge_gavel',
    'antique_brass_weights',
    'parchment_law_scroll',
    'banker_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'antique_verdigris', 'obsidian_gold'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamSpan = clamp(options.beamSpan, 0.36, 0.62, 0.48);
  const hasWeightSet = options.hasWeightSet !== undefined ? Boolean(options.hasWeightSet) : true;
  const tiltBalance = clamp(options.tiltBalance, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamSpan, hasWeightSet, tiltBalance, nightMode, scale: scaleVal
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
    royal_brass:       { wood: '#6E3F24', brass: '#D4A24C', bronze: '#8A6330', felt: '#7C2332', gem: '#FF9E2C' },
    antique_verdigris: { wood: '#5A4434', brass: '#B69B5C', bronze: '#4F7066', felt: '#2B5948', gem: '#4ADBC8' },
    obsidian_gold:     { wood: '#2B2F38', brass: '#E2B652', bronze: '#525A68', felt: '#23395B', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = Math.max(0.32, beamSpan * 0.66) * S;
  const baseD = 0.24 * S;
  const footH = 0.022 * S;
  const plinthLowerH = 0.030 * S;
  const plinthUpperH = 0.028 * S;
  const plinthTopY = footH + plinthLowerH + plinthUpperH;
  const pillarH = 0.41 * S;
  const pivotY = plinthTopY + pillarH;
  const beamLen = beamSpan * S;
  const halfBeam = beamLen * 0.5;
  const panHangDrop = 0.235 * S;
  const rPan = 0.086 * S;
  const panDepth = 0.024 * S;
  const rDial = 0.036 * S;
  const tiltRad = tiltBalance * 0.28;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    S, baseW, baseD, footH, plinthLowerH, plinthUpperH, plinthTopY,
    pillarH, pivotY, beamLen, halfBeam, panHangDrop, rPan, panDepth, rDial, tiltRad, smoothness
  });

  const matWood = makeMat('mat_scale_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matFelt = makeMat('mat_scale_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBronze = makeMat('mat_scale_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matGem = makeMat('mat_scale_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_scale_wood) matByName.mat_scale_wood.color.set(p.wood);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_bronze) matByName.mat_scale_bronze.color.set(p.bronze);
    if (matByName.mat_scale_felt) matByName.mat_scale_felt.color.set(p.felt);
    if (matByName.mat_scale_gem) {
      matByName.mat_scale_gem.color.set(gHex);
      setDayEmissive(matByName.mat_scale_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_scale_gem, gHex, 1.35);
    }
  });

  // 1. Stepped Plinth Base & Sculpted Brass Bun Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.022 * S, L.footH * 0.35],
    [0.020 * S, L.footH * 0.72],
    [0.015 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`scale_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBronze);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthLowerGeo = makeRoundedBox(L.baseW, L.plinthLowerH, L.baseD, 0.009 * S, 2, L.smoothness, 0.96);
  const plinthLower = markNamedPart(makeMesh('scale_plinth_lower', plinthLowerGeo, matWood));
  plinthLower.position.set(0, L.footH + L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = makeRoundedBox(L.baseW - 0.026 * S, L.plinthUpperH + 0.006 * S, L.baseD - 0.026 * S, 0.008 * S, 2, L.smoothness, 0.95);
  const plinthUpper = markNamedPart(makeMesh('scale_plinth_upper', plinthUpperGeo, matWood));
  plinthUpper.position.set(0, L.footH + L.plinthLowerH + L.plinthUpperH * 0.5 - 0.003 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.010 * S, 0.008 * S, L.baseD - 0.010 * S, 0.003 * S, 1, 2.8));
  const trimBand = makeMesh('scale_plinth_trim', trimBandGeo, matBrass);
  trimBand.position.set(0, L.footH + L.plinthLowerH, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const trayW = L.baseW * 0.62;
  const trayD = 0.056 * S;
  const trayZ = L.baseD * 0.25;
  const trayFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.014 * S, 0.008 * S, trayD + 0.014 * S, 0.003 * S, 1, 2.8));
  const trayFrame = makeMesh('scale_weight_tray_frame', trayFrameGeo, matBronze);
  trayFrame.position.set(0, L.plinthTopY + 0.001 * S, trayZ);
  animGroup.add(trayFrame);
  trayFrameGeo.dispose();

  const feltPadGeo = makeRoundedBox(trayW, 0.007 * S, trayD, 0.002 * S, 1, 2.5);
  const feltPad = markNamedPart(makeMesh('scale_weight_tray_felt', feltPadGeo, matFelt));
  feltPad.position.set(0, L.plinthTopY + 0.0045 * S, trayZ);
  animGroup.add(feltPad);
  feltPadGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.116 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('scale_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.footH + L.plinthLowerH * 0.55, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(frontPlaque);

  const backPlaque = makeMesh('scale_back_plaque', plaqueGeo, matBronze);
  backPlaque.position.set(0, L.footH + L.plinthLowerH * 0.55, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_scale_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2812';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7D786';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AEQUITAS', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('scale_front_plaque_decal', frontPlaque, matPlaqueDecal, [0.104 * S, 0.020 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`scale_plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.baseW * 0.5 - 0.028 * S), L.plinthTopY + 0.002 * S, sz * (L.baseD * 0.5 - 0.028 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 2. Turned Central Brass Pillar, Fulcrum Yoke & Calibration Dial
  const pillarGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.058 * S, -0.012 * S],
    [0.056 * S, 0.012 * S],
    [0.044 * S, 0.028 * S],
    [0.036 * S, 0.044 * S],
    [0.042 * S, 0.058 * S],
    [0.026 * S, 0.078 * S],
    [0.021 * S, L.pillarH * 0.36],
    [0.028 * S, L.pillarH * 0.43],
    [0.020 * S, L.pillarH * 0.50],
    [0.015 * S, L.pillarH * 0.78],
    [0.024 * S, L.pillarH * 0.85],
    [0.018 * S, L.pillarH * 0.92],
    [0.025 * S, L.pillarH - 0.014 * S],
    [0, L.pillarH - 0.014 * S]
  ], 18);
  const pillarMesh = markNamedPart(makeMesh('scale_pillar', pillarGeo, matBrass));
  pillarMesh.position.set(0, L.plinthTopY, 0);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const yokeCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026 * S, -0.020 * S],
    [0.026 * S, -0.020 * S],
    [0.020 * S, 0.036 * S],
    [0.009 * S, 0.058 * S],
    [-0.009 * S, 0.058 * S],
    [-0.020 * S, 0.036 * S]
  ], 0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
    const cheek = makeMesh(`scale_fulcrum_cheek_${zTag}`, yokeCheekGeo, matBronze);
    cheek.position.set(0, L.pivotY - 0.004 * S, sz * 0.016 * S);
    animGroup.add(cheek);
  }
  yokeCheekGeo.dispose();

  const dialDiscGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rDial, -0.006 * S],
    [L.rDial, 0.004 * S],
    [L.rDial * 0.86, 0.006 * S],
    [0, 0.006 * S]
  ], 20);
  const frontDial = markNamedPart(makeMesh('scale_dial_front', dialDiscGeo, matBrass));
  frontDial.rotation.x = Math.PI / 2;
  frontDial.position.set(0, L.pivotY - 0.056 * S, 0.022 * S);
  animGroup.add(frontDial);

  const backDial = makeMesh('scale_dial_back', dialDiscGeo, matBronze);
  backDial.rotation.x = -Math.PI / 2;
  backDial.position.set(0, L.pivotY - 0.056 * S, -0.022 * S);
  animGroup.add(backDial);
  dialDiscGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#8A6330';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    for (let i = -4; i <= 4; i++) {
      const ang = -Math.PI * 0.5 + i * 0.24;
      const r0 = i === 0 ? r * 0.56 : r * 0.66;
      ctx2d.strokeStyle = i === 0 ? '#A82834' : '#2C2620';
      ctx2d.lineWidth = i === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * (r * 0.86), cy + Math.sin(ang) * (r * 0.86));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#3B2812';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0', cx, cy + r * 0.36, w * 0.45);
  }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.12 });
  mountSurfaceDecal('scale_dial_face_decal', frontDial, matDialDecal, [L.rDial * 1.66, L.rDial * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const finialGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.014 * S, -0.010 * S],
    [0.018 * S, 0.010 * S],
    [0.011 * S, 0.026 * S],
    [0.015 * S, 0.038 * S],
    [0.008 * S, 0.056 * S],
    [0.002 * S, 0.072 * S],
    [0, 0.074 * S]
  ], 14);
  const finial = markNamedPart(makeMesh('scale_crown_finial', finialGeo, matBrass));
  finial.position.set(0, L.pivotY + 0.044 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const crownGem = markNamedPart(makeMesh('scale_crown_gem', crownGemGeo, matGem, false));
  crownGem.position.set(0, L.pivotY + 0.080 * S, 0);
  animGroup.add(crownGem);
  crownGemGeo.dispose();

  // 3. Articulated Balance Beam (lever_pivot -> beam_tilt_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'balance_beam',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 18] },
    defaultOpenRatio: 0
  }));
  const beamOffset = makeOffsetGroup(leverPivot, 'beam_tilt_offset', { rot: [0, 0, L.tiltRad] });

  const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.halfBeam - 0.010 * S, -0.006 * S],
    [-L.halfBeam + 0.012 * S, 0.010 * S],
    [-L.halfBeam * 0.45, 0.016 * S],
    [-0.032 * S, 0.024 * S],
    [0, 0.030 * S],
    [0.032 * S, 0.024 * S],
    [L.halfBeam * 0.45, 0.016 * S],
    [L.halfBeam - 0.012 * S, 0.010 * S],
    [L.halfBeam + 0.010 * S, -0.006 * S],
    [L.halfBeam - 0.012 * S, -0.014 * S],
    [0.030 * S, -0.014 * S],
    [0, -0.020 * S],
    [-0.030 * S, -0.014 * S],
    [-L.halfBeam + 0.012 * S, -0.014 * S]
  ], 0.018 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const beamMesh = markNamedPart(makeMesh('scale_balance_beam', beamGeo, matBrass));
  beamOffset.add(beamMesh);
  beamGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.052 * S, 12);
  const fulcrumPin = makeMesh('scale_fulcrum_pin', pinGeo, matBronze);
  fulcrumPin.rotation.x = Math.PI / 2;
  beamOffset.add(fulcrumPin);
  pinGeo.dispose();

  const pointerGeo = makeLatheProfile([
    [0, -0.068 * S],
    [0.0022 * S, -0.062 * S],
    [0.0055 * S, -0.016 * S],
    [0.0070 * S, 0],
    [0, 0]
  ], 10);
  const pointerMesh = markNamedPart(makeMesh('scale_pointer_needle', pointerGeo, matBronze));
  pointerMesh.position.set(0, 0, 0.031 * S);
  beamOffset.add(pointerMesh);
  pointerGeo.dispose();

  const pointerGem = makeMesh('scale_pointer_gem', new THREE.OctahedronGeometry(0.006 * S, 0), matGem, false);
  pointerGem.position.set(0, -0.064 * S, 0.031 * S);
  beamOffset.add(pointerGem);

  const endCapGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.011 * S, -0.006 * S],
    [0.013 * S, 0.004 * S],
    [0.007 * S, 0.016 * S],
    [0, 0.020 * S]
  ], 12);
  for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
    const cap = makeMesh(`scale_beam_cap_${tag}`, endCapGeo, matBrass);
    cap.rotation.z = -sgn * Math.PI * 0.5;
    cap.position.set(sgn * (L.halfBeam + 0.006 * S), 0.002 * S, 0);
    beamOffset.add(cap);
  }
  endCapGeo.dispose();

  // 4. Articulated Plumb-Hanging Weighing Pans (pan_l_pivot & pan_r_pivot)
  const panDishGeo = makeLatheProfile([
    [0, -L.panDepth],
    [L.rPan * 0.42, -L.panDepth],
    [L.rPan * 0.78, -L.panDepth * 0.72],
    [L.rPan, -0.002 * S],
    [L.rPan * 1.04, 0.004 * S],
    [L.rPan * 0.96, 0.006 * S],
    [L.rPan * 0.88, -0.002 * S],
    [L.rPan * 0.68, -L.panDepth * 0.58],
    [L.rPan * 0.36, -L.panDepth * 0.76],
    [0, -L.panDepth * 0.76]
  ], 24);
  const panLinerGeo = makeLatheProfile([
    [0, -0.003 * S],
    [L.rPan * 0.64, -0.003 * S],
    [L.rPan * 0.66, 0.0025 * S],
    [0, 0.0025 * S]
  ], 18);
  const topRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0032 * S, 8, 14);
  const lugGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  const panOffsets = {};
  for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
    const panPivot = markNamedPart(mountPivotAtLocal(`pan_${tag}_pivot`, beamOffset, [sgn * L.halfBeam, -0.012 * S, 0], {
      role: 'hanging_pan',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-22, 22] }
    }));
    const panOffset = makeOffsetGroup(panPivot, `pan_${tag}_plumb_offset`, { rot: [0, 0, -L.tiltRad] });
    panOffsets[tag] = panOffset;

    const topRing = makeMesh(`scale_pan_ring_${tag}`, topRingGeo, matBronze);
    topRing.position.set(0, -0.008 * S, 0);
    panOffset.add(topRing);

    const dish = markNamedPart(makeMesh(`scale_pan_dish_${tag}`, panDishGeo, matBrass));
    dish.position.set(0, -L.panHangDrop, 0);
    panOffset.add(dish);

    const liner = makeMesh(`scale_pan_liner_${tag}`, panLinerGeo, matFelt);
    liner.position.set(0, -L.panHangDrop - L.panDepth * 0.62, 0);
    panOffset.add(liner);

    for (let ci = 0; ci < 3; ci++) {
      const ang = (ci / 3) * Math.PI * 2 + Math.PI / 6;
      const lx = Math.cos(ang) * (L.rPan * 0.94);
      const lz = Math.sin(ang) * (L.rPan * 0.94);
      const lug = makeMesh(`scale_pan_lug_${tag}_${ci + 1}`, lugGeo, matBronze);
      lug.position.set(lx, -L.panHangDrop + 0.003 * S, lz);
      panOffset.add(lug);

      makeStrutBetween(
        `scale_chain_${tag}_${ci + 1}`,
        [0, -0.014 * S, 0],
        [lx, -L.panHangDrop + 0.002 * S, lz],
        0.0028 * S,
        matBronze,
        { embed: 0.006 * S, radialSeg: 8, parent: panOffset }
      );
    }
  }
  panDishGeo.dispose();
  panLinerGeo.dispose();
  topRingGeo.dispose();
  lugGeo.dispose();

  // 5. Optional Calibration Weight Set (Structure Knob)
  if (hasWeightSet) {
    const weightSpecs = [
      { idx: 1, x: -trayW * 0.34, r: 0.016 * S, h: 0.032 * S },
      { idx: 2, x: -trayW * 0.11, r: 0.013 * S, h: 0.026 * S },
      { idx: 3, x: trayW * 0.11,  r: 0.011 * S, h: 0.021 * S },
      { idx: 4, x: trayW * 0.32,  r: 0.009 * S, h: 0.017 * S }
    ];
    for (const ws of weightSpecs) {
      const wGeo = makeLatheProfile([
        [0, -0.002 * S],
        [ws.r, -0.002 * S],
        [ws.r * 0.94, ws.h * 0.68],
        [ws.r * 0.56, ws.h * 0.78],
        [ws.r * 0.36, ws.h * 0.84],
        [ws.r * 0.52, ws.h * 0.94],
        [0, ws.h]
      ], 12);
      const wt = markNamedPart(makeMesh(`scale_weight_${ws.idx}`, wGeo, matBrass));
      wt.position.set(ws.x, L.plinthTopY + 0.0075 * S, trayZ);
      animGroup.add(wt);
      wGeo.dispose();
    }

    const panWeightGeo = makeLatheProfile([
      [0, -0.002 * S],
      [0.018 * S, -0.002 * S],
      [0.016 * S, 0.022 * S],
      [0.009 * S, 0.027 * S],
      [0.011 * S, 0.034 * S],
      [0, 0.036 * S]
    ], 12);
    const panWtL = makeMesh('scale_pan_weight_l', panWeightGeo, matBrass);
    panWtL.position.set(0, -L.panHangDrop - L.panDepth * 0.56, 0);
    panOffsets.l.add(panWtL);

    const panWtR = makeMesh('scale_pan_weight_r', panWeightGeo, matBronze);
    panWtR.position.set(0, -L.panHangDrop - L.panDepth * 0.56, 0);
    panOffsets.r.add(panWtR);
    panWeightGeo.dispose();
  }

  // 6. Standard Sockets & Physics Collider
  addSocket('slot_1', panOffsets.l, [0, -L.panHangDrop - L.panDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', panOffsets.r, [0, -L.panHangDrop - L.panDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.plinthTopY + 0.008 * S, trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_scales_body',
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