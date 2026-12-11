// Asset: arena_fury_pad | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (kinetic_trap_trigger) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arena_fury_pad',
  name: 'Arena Fury Pad',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pressure_trigger', 'buff_pad', 'customizable_colorway'],
  sceneTags: ['arena', 'fury', 'pad', 'trigger', 'boost', 'gameplay', 'scifi', 'combat'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the fury pressure plate for floating buff pickups or status VFX',
    interior_socket: 'Center of the rotating fury crystal core for energy burst VFX',
    slot_1: 'Upper pad emitter plane for status aura or impact ring attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_arena',
      options: ['crimson_arena', 'cyber_voltage', 'obsidian_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.30,
      max: 2.30,
      step: 0.10
    },
    hasCornerPylons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerCharge: {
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
      label: 'Crimson Fury Pad',
      values: { colorway: 'crimson_arena', accentColor: '', padDiameter: 1.80, hasCornerPylons: true, triggerCharge: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flush Pad',
      values: { colorway: 'obsidian_ember', accentColor: '', padDiameter: 1.30, hasCornerPylons: false, triggerCharge: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Overdrive Pad',
      values: { colorway: 'crimson_arena', accentColor: '#FF9E2C', padDiameter: 2.30, hasCornerPylons: true, triggerCharge: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Cyber Surge',
      values: { colorway: 'cyber_voltage', accentColor: '#00E5FF', padDiameter: 1.85, hasCornerPylons: true, triggerCharge: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Rimless Pad',
      values: { colorway: 'cyber_voltage', accentColor: '#FF3B6B', padDiameter: 2.00, hasCornerPylons: false, triggerCharge: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_jump_pad',
    'arena_shield_generator',
    'arena_energy_pylon',
    'arena_hazard_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_arena', 'cyber_voltage', 'obsidian_ember'], 'crimson_arena');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padDiameter = clamp(options.padDiameter, 1.30, 2.30, 1.80);
  const hasCornerPylons = options.hasCornerPylons !== undefined ? Boolean(options.hasCornerPylons) : true;
  const triggerCharge = clamp(options.triggerCharge, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, padDiameter, hasCornerPylons, triggerCharge, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    crimson_arena:  { stone: '#363C46', armor: '#525A68', trim: '#2A2F38', brass: '#D4A24C', rubber: '#252930', fury: '#FF3B4E', glass: '#FFB3B8' },
    cyber_voltage:  { stone: '#2D3545', armor: '#435068', trim: '#1F2633', brass: '#B8C4D0', rubber: '#1C222C', fury: '#00E5FF', glass: '#8FD3F4' },
    obsidian_ember: { stone: '#2B292E', armor: '#474046', trim: '#221F24', brass: '#E09A42', rubber: '#1E1B1F', fury: '#FF9E2C', glass: '#FFD49B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_arena;
  const furyHex = resolveHex(accentColor, pal.fury);

  const S = scaleVal;
  const rOuter = padDiameter * 0.5 * S;
  const baseH = 0.115 * S;
  const wellRimH = 0.042 * S;
  const rWellOuter = rOuter * 0.84;
  const rWellInner = rOuter * 0.62;
  const rPlate = rWellInner - 0.018 * S;
  const plateH = 0.056 * S;
  const plateRestY = baseH + 0.016 * S;
  const plateDropMax = 0.036 * S;
  const rCoreWell = rPlate * 0.42;
  const rCap = rCoreWell * 0.86;
  const coreCrystalH = 0.11 * S;
  const rBolt = 0.018 * S;
  const rampLen = 0.24 * S;
  const rampW = rOuter * 0.54;
  const pylonBaseH = 0.11 * S;
  const pylonFinLen = 0.18 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rOuter, baseH, wellRimH, rWellOuter, rWellInner, rPlate, plateH,
    plateRestY, plateDropMax, rCoreWell, rCap, coreCrystalH, rBolt,
    rampLen, rampW, pylonBaseH, pylonFinLen, smoothVal,
    hasCornerPylons: hasCornerPylons ? 1 : 0
  });

  const makeOctPts = (rad, ccw = true) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (ccw ? 1 : -1) * (i * Math.PI * 0.25 + Math.PI * 0.125);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const makeCirclePts = (rad, segs = 20, ccw = false) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (ccw ? 1 : -1) * (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const matStone = makeMat('mat_pad_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matArmor = makeMat('mat_pad_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_pad_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_pad_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFury = makeMat('mat_pad_emissive', 'emissive_core', {
    color: furyHex, roughness: 0.14, metalness: 0.10,
    emissive: furyHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: furyHex, dayEmissiveIntensity: 0.38,
    nightEmissive: furyHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_arena;
    const fHex = rHex(applied.accentColor, p.fury);
    if (matByName.mat_pad_stone) matByName.mat_pad_stone.color.set(p.stone);
    if (matByName.mat_pad_armor) matByName.mat_pad_armor.color.set(p.armor);
    if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
    if (matByName.mat_pad_brass) matByName.mat_pad_brass.color.set(p.brass);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_glass) matByName.mat_pad_glass.color.set(p.glass);
    if (matByName.mat_pad_emissive) {
      matByName.mat_pad_emissive.color.set(fHex);
      setDayEmissive(matByName.mat_pad_emissive, fHex, 0.38);
      setNightEmissive(matByName.mat_pad_emissive, fHex, 1.55);
    }
  });

  // 1. Primary Octagonal Armored Plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.rOuter, true),
    L.baseH, 0.018 * S,
    { axis: 'y', cornerRadius: 0.065 * S, bevelSegments: 2 }
  ));
  const plinthMesh = markNamedPart(makeMesh('pad_base_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Recessed Energy Well Collar (Hollow Octagonal Ring)
  const wellRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.rWellOuter, true),
    L.wellRimH, 0.012 * S,
    { axis: 'y', cornerRadius: 0.045 * S, bevelSegments: 2, holes: [makeCirclePts(L.rWellInner, 24, false)] }
  ));
  const wellRimMesh = markNamedPart(makeMesh('pad_well_collar', wellRimGeo, matArmor));
  wellRimMesh.position.set(0, L.baseH + L.wellRimH * 0.5 - 0.008 * S, 0);
  animGroup.add(wellRimMesh);
  wellRimGeo.dispose();

  // 3. Four Cardinal Approach Ramps + Traction Ribs + Fury Chevrons
  const rampProfile = [
    [-0.03 * S, 0],
    [L.rampLen, 0],
    [L.rampLen, 0.018 * S],
    [0.01 * S, L.baseH - 0.014 * S],
    [-0.03 * S, L.baseH - 0.014 * S]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, L.rampW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const ribGeo = makeRoundedBox(L.rampW * 0.76, 0.012 * S, 0.026 * S, 0.004 * S, 1, L.smoothVal);
  const chevPts = [
    [-0.075 * S, -0.045 * S], [0, 0.055 * S], [0.075 * S, -0.045 * S],
    [0.042 * S, -0.045 * S], [0, 0.014 * S], [-0.042 * S, -0.045 * S]
  ];
  const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPts, 0.014 * S, 0.003 * S, {
    axis: 'y', bevelSegments: 1
  }));

  const cardinalDirs = [
    { tag: 'f', rotY: 0 },
    { tag: 'b', rotY: Math.PI },
    { tag: 'l', rotY: Math.PI * 0.5 },
    { tag: 'r', rotY: -Math.PI * 0.5 }
  ];
  const rampSlopeAng = Math.atan2(L.baseH - 0.032 * S, L.rampLen - 0.01 * S);

  for (const dir of cardinalDirs) {
    const rampHolder = new THREE.Group();
    rampHolder.name = `ramp_grp_${dir.tag}`;
    rampHolder.rotation.y = dir.rotY;
    animGroup.add(rampHolder);

    const rStart = L.rOuter * 0.924;
    const ramp = makeMesh(`pad_ramp_${dir.tag}`, rampGeo, matTrim);
    ramp.position.set(0, 0, rStart);
    rampHolder.add(ramp);

    for (const [ri, frac] of [0.32, 0.64].entries()) {
      const rz = rStart + L.rampLen * frac;
      const ry = (L.baseH - 0.016 * S) * (1 - frac) + 0.012 * S;
      const rib = makeMesh(`pad_ramp_rib_${dir.tag}_${ri + 1}`, ribGeo, matRubber);
      rib.position.set(0, ry, rz);
      rib.rotation.x = rampSlopeAng;
      rampHolder.add(rib);
    }

    const chev = makeMesh(`pad_ramp_chevron_${dir.tag}`, chevGeo, matFury, false);
    chev.position.set(0, (L.baseH - 0.016 * S) * 0.52 + 0.018 * S, rStart + L.rampLen * 0.48);
    chev.rotation.x = rampSlopeAng;
    chev.rotation.y = Math.PI;
    rampHolder.add(chev);

    const conduitPts = [
      [0, L.baseH + 0.010 * S, L.rWellOuter - 0.015 * S],
      [0, L.baseH + L.wellRimH + 0.012 * S, (L.rWellOuter + L.rWellInner) * 0.5],
      [0, L.baseH + 0.018 * S, L.rWellInner - 0.012 * S]
    ];
    const condGeo = makeTaperedTube(conduitPts, [0.022 * S, 0.024 * S, 0.018 * S], 10, 8);
    const cond = makeMesh(`pad_conduit_${dir.tag}`, condGeo, matBrass);
    rampHolder.add(cond);
    condGeo.dispose();
  }
  rampGeo.dispose(); ribGeo.dispose(); chevGeo.dispose();

  // 4. Perimeter Heavy Anchor Bolts (8-fold) + Asymmetric Telemetry Junction Box (+X side)
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.45, 0], [L.rBolt * 1.35, 0.014 * S], [0, 0.014 * S]
  ], 10);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI * 0.25 + Math.PI * 0.125;
    const bx = Math.cos(a) * (L.rWellOuter - 0.045 * S);
    const bz = Math.sin(a) * (L.rWellOuter - 0.045 * S);
    const bCollar = makeMesh(`pad_bolt_collar_${i + 1}`, collarGeo, matTrim);
    bCollar.position.set(bx, L.baseH + L.wellRimH - 0.012 * S, bz);
    animGroup.add(bCollar);

    const bolt = makeMesh(`pad_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(bx, L.baseH + L.wellRimH + 0.002 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose(); collarGeo.dispose();

  const juncGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.088 * S, 0.12 * S, 0.012 * S, 2, L.smoothVal));
  const juncBox = markNamedPart(makeMesh('pad_side_junction', juncGeo, matArmor));
  juncBox.position.set(L.rOuter * 0.90, L.baseH * 0.56, 0.28 * S);
  juncBox.rotation.y = -0.36;
  animGroup.add(juncBox);
  juncGeo.dispose();

  const juncLedGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.056 * S, 0.005 * S, 1, 2.2);
  const juncLed = makeMesh('pad_junction_led', juncLedGeo, matFury, false);
  juncLed.position.set(L.rOuter * 0.90 + 0.074 * S, L.baseH * 0.64, 0.28 * S + 0.026 * S);
  juncLed.rotation.y = -0.36;
  animGroup.add(juncLed);
  juncLedGeo.dispose();

  const cablePts = [
    [L.rOuter * 0.88, L.baseH * 0.52, 0.22 * S],
    [L.rOuter * 0.96, L.baseH * 0.36, 0.14 * S],
    [L.rOuter * 0.86, L.baseH * 0.44, 0.05 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.014 * S, 10, 8);
  animGroup.add(makeMesh('pad_junction_cable', cableGeo, matRubber));
  cableGeo.dispose();

  // 5. Interactive Pressure Plate (Prismatic Slide Y Pivot)
  const platePivot = markNamedPart(mountPivotAtLocal('plate_pivot', animGroup, [0, L.plateRestY, 0], {
    role: 'pressure_plate',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.plateDropMax, 0] },
    defaultOpenRatio: triggerCharge
  }));
  const plateOffset = makeOffsetGroup(platePivot, 'plate_offset', {
    pos: [0, -triggerCharge * L.plateDropMax, 0]
  });

  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctPts(L.rPlate, true),
    L.plateH, 0.012 * S,
    { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 2, holes: [makeCirclePts(L.rCoreWell, 20, false)] }
  ));
  const plateMesh = markNamedPart(makeMesh('pad_pressure_plate', plateGeo, matArmor));
  plateMesh.position.set(0, L.plateH * 0.5, 0);
  plateOffset.add(plateMesh);
  plateGeo.dispose();

  const plateCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCap, 0],
    [L.rCap, 0.024 * S],
    [L.rCap * 0.94, 0.030 * S],
    [0, 0.030 * S]
  ], 24);
  const plateCap = markNamedPart(makeMesh('pad_plate_cap', plateCapGeo, matTrim));
  plateCap.position.set(0, 0.002 * S, 0);
  plateOffset.add(plateCap);
  plateCapGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rCoreWell + 0.038 * S, 24, true),
    0.022 * S, 0.005 * S,
    { axis: 'y', bevelSegments: 1, holes: [makeCirclePts(L.rCoreWell - 0.004 * S, 24, false)] }
  ));
  const bezelMesh = makeMesh('pad_core_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(0, L.plateH + 0.005 * S, 0);
  plateOffset.add(bezelMesh);
  bezelGeo.dispose();

  // 512px Circular Fury Emblem Decal on Core Cap
  const matEmblemDecal = makeCanvasDecal('mat_pad_fury_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1D2129';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = furyHex;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.33, cy + Math.sin(a) * h * 0.33);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * h * 0.38);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = furyHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.24);
    ctx2d.lineTo(cx + w * 0.14, cy - h * 0.02);
    ctx2d.lineTo(cx + w * 0.04, cy - h * 0.02);
    ctx2d.lineTo(cx + w * 0.10, cy + h * 0.22);
    ctx2d.lineTo(cx - w * 0.14, cy + h * 0.02);
    ctx2d.lineTo(cx - w * 0.04, cy + h * 0.02);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FURY', cx, cy + h * 0.28, w * 0.42);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.26, metalness: 0.20,
    emissive: furyHex, emissiveIntensity: nightMode ? 0.65 : 0.15,
    dayEmissive: furyHex, dayEmissiveIntensity: 0.15,
    nightEmissive: furyHex, nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('pad_fury_emblem', plateCap, matEmblemDecal, [L.rCap * 1.76, L.rCap * 1.76], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: plateOffset
  });

  // 6. Central Fury Energy Core (Rotary core_pivot inside Pressure Plate)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', plateOffset, [0, 0.032 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 1.4 }
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_offset', {
    rot: [0, triggerCharge * Math.PI * 0.5, 0]
  });

  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rCoreWell * 0.44, 0],
    [L.rCoreWell * 0.52, 0.028 * S],
    [L.rCoreWell * 0.36, 0.036 * S],
    [0, 0.022 * S]
  ], 16);
  const cupMesh = makeMesh('fury_core_cup', cupGeo, matBrass);
  coreOffset.add(cupMesh);
  cupGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.coreCrystalH * 0.62, 0)));
  crystalGeo.scale(0.82, 1.35, 0.82);
  const crystalMesh = markNamedPart(makeMesh('fury_core_crystal', crystalGeo, matFury, false));
  crystalMesh.position.set(0, 0.048 * S, 0);
  coreOffset.add(crystalMesh);
  crystalGeo.dispose();

  const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, L.rCoreWell * 0.36, 0.005 * S, 1, 2.4));
  for (let vi = 0; vi < 4; vi++) {
    const va = vi * Math.PI * 0.5 + Math.PI * 0.25;
    const vane = makeMesh(`fury_core_vane_${vi + 1}`, vaneGeo, matTrim);
    vane.position.set(Math.cos(va) * L.rCoreWell * 0.64, 0.026 * S, Math.sin(va) * L.rCoreWell * 0.64);
    vane.rotation.y = -va + Math.PI * 0.5;
    coreOffset.add(vane);
  }
  vaneGeo.dispose();

  // Protective Domed Glass Lens over Core Well
  const lensPts = [[0, 0.004 * S]];
  for (let li = 0; li <= 8; li++) {
    const t = li / 8;
    const ang = (1 - t) * Math.PI * 0.44;
    lensPts.push([Math.cos(ang) * (L.rCoreWell * 0.92), Math.sin(ang) * (0.095 * S) + 0.008 * S]);
  }
  lensPts.push([0, 0.103 * S]);
  const lensGeo = makeLatheProfile(lensPts, 20);
  const lensMesh = markNamedPart(makeMesh('fury_core_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, L.plateH * 0.72, 0);
  plateOffset.add(lensMesh);
  lensGeo.dispose();

  // 7. Optional Articulated Corner Fury Pylons (Structure Knob)
  if (hasCornerPylons) {
    const pBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.pylonBaseH, 0.16 * S, 0.016 * S, 2, L.smoothVal, 0.78));
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.038 * S, 0], [0.038 * S, 0], [0.024 * S, L.pylonFinLen], [-0.024 * S, L.pylonFinLen]
    ], 0.044 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    const pBoltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

    for (let pi = 0; pi < 4; pi++) {
      const a = pi * Math.PI * 0.5 + Math.PI * 0.25;
      const dist = L.rOuter * 0.82;
      const px = Math.cos(a) * dist;
      const pz = Math.sin(a) * dist;

      const pMount = new THREE.Group();
      pMount.name = `pylon_mount_${pi + 1}`;
      pMount.position.set(px, L.baseH - 0.016 * S, pz);
      pMount.rotation.y = -a + Math.PI * 0.5;
      animGroup.add(pMount);

      const pBase = markNamedPart(makeMesh(`pylon_base_${pi + 1}`, pBaseGeo, matTrim));
      pBase.position.set(0, L.pylonBaseH * 0.5, 0);
      pMount.add(pBase);

      for (const sx of [-1, 1]) {
        const pb = makeMesh(`pylon_bolt_${pi + 1}_${sx > 0 ? 'l' : 'r'}`, pBoltGeo, matBrass);
        pb.position.set(sx * 0.056 * S, L.pylonBaseH * 0.82, 0.064 * S);
        pMount.add(pb);
      }

      const finPivot = markNamedPart(mountPivotAtLocal(`fin_${pi + 1}_pivot`, pMount, [0, L.pylonBaseH - 0.012 * S, 0], {
        role: 'emitter_fin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-12, 38] },
        defaultOpenRatio: triggerCharge
      }));
      const finOffset = makeOffsetGroup(finPivot, `fin_${pi + 1}_offset`, {
        rot: [0.18 + triggerCharge * 0.44, 0, 0]
      });

      const finMesh = makeMesh(`pylon_fin_${pi + 1}`, finGeo, matArmor);
      finMesh.position.set(0, 0, 0);
      finOffset.add(finMesh);

      const tipMesh = makeMesh(`pylon_tip_${pi + 1}`, tipGeo, matFury, false);
      tipMesh.position.set(0, L.pylonFinLen + 0.008 * S, 0);
      finOffset.add(tipMesh);
    }
    pBaseGeo.dispose(); finGeo.dispose(); tipGeo.dispose(); pBoltGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', plateOffset, [0, L.plateH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', coreOffset, [0, 0.048 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.baseH + L.wellRimH + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_pad_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(plateMesh, {
    name: 'col_pad_plate',
    type: 'box',
    parentNode: plateOffset,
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