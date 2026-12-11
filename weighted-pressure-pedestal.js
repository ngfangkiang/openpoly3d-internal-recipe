// Asset: weighted_pressure_pedestal | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Kinetic puzzle pedestal with recessed pressure well, prismatic platen, calibration lever & arcane pylons
// Rig: hinge_mechanism (drawer_plate_pivot + lever_pivot + core_pivot) | Align: bottom-only

export const meta = {
  id: 'weighted_pressure_pedestal',
  name: 'Weighted Pressure Pedestal',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pressure_trigger', 'weight_sensor', 'customizable_colorway'],
  sceneTags: ['puzzle', 'trigger', 'pedestal', 'pressure_plate', 'dungeon', 'mechanism', 'arcane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of moving pressure platen for placing weighted cubes, relics, or props',
    interior_socket: 'Inside recessed pressure well for activation runes or status VFX',
    slot_1: 'Front indicator mount above the pressure dial for status sigils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'sandstone_temple', 'alabaster_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.42,
      max: 0.95,
      step: 0.04
    },
    hasCornerPylons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Arcane Pedestal',
      values: { colorway: 'obsidian_arcane', accentColor: '', pedestalWidth: 0.96, pedestalHeight: 0.62, hasCornerPylons: true, pressAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Floor Trigger Pad',
      values: { colorway: 'sandstone_temple', accentColor: '', pedestalWidth: 0.75, pedestalHeight: 0.42, hasCornerPylons: false, pressAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Temple Weight Altar',
      values: { colorway: 'sandstone_temple', accentColor: '#FF9E2C', pedestalWidth: 1.25, pedestalHeight: 0.92, hasCornerPylons: true, pressAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Activated Night Sanctum',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', pedestalWidth: 1.00, pedestalHeight: 0.66, hasCornerPylons: true, pressAmount: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Alabaster Plinth',
      values: { colorway: 'alabaster_sanctum', accentColor: '#FF3B6B', pedestalWidth: 1.15, pedestalHeight: 0.48, hasCornerPylons: false, pressAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'weighted_rune_cube',
    'ancient_wall_lever',
    'stone_spike_floor_trap',
    'dungeon_portcullis_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'sandstone_temple', 'alabaster_sanctum'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalWidth = clamp(options.pedestalWidth, 0.75, 1.25, 0.96);
  const pedestalHeight = clamp(options.pedestalHeight, 0.42, 0.95, 0.62);
  const hasCornerPylons = options.hasCornerPylons !== undefined ? Boolean(options.hasCornerPylons) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pedestalWidth, pedestalHeight, hasCornerPylons, pressAmount, nightMode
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
    obsidian_arcane:   { stone: '#505764', plate: '#626B7A', trim: '#D4A24C', iron: '#353C47', core: '#00E5FF' },
    sandstone_temple:  { stone: '#B59870', plate: '#C7AC86', trim: '#D9A441', iron: '#4B3E34', core: '#FF9E2C' },
    alabaster_sanctum: { stone: '#C4CCD6', plate: '#D8DFE8', trim: '#9AA8B8', iron: '#3C4450', core: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = pedestalWidth / 0.96;
  const baseH = 0.095 * S;
  const rBase = pedestalWidth * 0.56;
  const wellH = 0.13 * S;
  const colH = Math.max(0.18 * S, pedestalHeight - baseH - wellH);
  const colW = pedestalWidth * 0.72;
  const colD = pedestalWidth * 0.72;
  const wellW = pedestalWidth * 0.84;
  const wellD = pedestalWidth * 0.84;
  const wellBorder = 0.075 * S;
  const wellRecess = wellH * 0.76;
  const wellTopY = baseH + colH + wellH;
  const wellFloorY = wellTopY - wellRecess;
  const maxTravel = 0.072 * S;
  const plateH = 0.068 * S;
  const rPlate = (wellW * 0.5 - wellBorder) - 0.016 * S;
  const plateRestY = wellFloorY + maxTravel + 0.022 * S;
  const rGauge = 0.078 * S;
  const gaugeY = baseH + colH * 0.54;
  const gaugeZ = colD * 0.5 + 0.042 * S;
  const rSpring = 0.028 * S;
  const rShaft = 0.018 * S;
  const rRiv = 0.011 * S;
  const pylonOffset = rBase * 0.76;
  const pylonH = colH + wellH * 0.72;
  const L = strictLayout({
    S, baseH, rBase, wellH, colH, colW, colD, wellW, wellD,
    wellBorder, wellRecess, wellTopY, wellFloorY, maxTravel,
    plateH, rPlate, plateRestY, rGauge, gaugeY, gaugeZ,
    rSpring, rShaft, rRiv, pylonOffset, pylonH
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);
  const activeGlowDay = 0.24 + pressAmount * 0.72;
  const activeGlowNight = 1.25 + pressAmount * 0.45;

  const matStone = makeMat('mat_pedestal_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matPlate = makeMat('mat_pedestal_plate', 'secondary_trim', {
    color: pal.plate, roughness: 0.72, metalness: 0.08,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pedestal_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_pedestal_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matCore = makeMat('mat_pedestal_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? activeGlowNight : activeGlowDay,
    dayEmissive: coreHex, dayEmissiveIntensity: activeGlowDay,
    nightEmissive: coreHex, nightEmissiveIntensity: activeGlowNight,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_pedestal_glass', 'glass_clear', {
    color: '#A8E2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const matSigilDecal = makeCanvasDecal('mat_plate_sigil_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i * (Math.PI / 4);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.32, cy + Math.sin(a) * h * 0.32);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.15);
    ctx2d.lineTo(cx + w * 0.15, cy);
    ctx2d.lineTo(cx, cy + h * 0.15);
    ctx2d.lineTo(cx - w * 0.15, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    size: 256, clipCircle: true, roughness: 0.32, metalness: 0.18,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22 + pressAmount * 0.45,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B5';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, Math.PI * 0.78, Math.PI * 2.22);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 6 ? coreHex : '#DDE5EF';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.31, cy + Math.sin(a) * h * 0.31);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.41, cy + Math.sin(a) * h * 0.41);
      ctx2d.stroke();
    }
    const needleAng = Math.PI * 0.78 + pressAmount * Math.PI * 1.44;
    ctx2d.strokeStyle = '#FF4D5A';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAng) * w * 0.32, cy + Math.sin(needleAng) * h * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#DDE5EF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOAD', cx, h * 0.78, w * 0.48);
  }, {
    size: 256, clipCircle: true, roughness: 0.24, metalness: 0.12,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const cHex = rHex(applied.accentColor, p.core);
    const pRatio = clamp(applied.pressAmount, 0.0, 1.0, pressAmount);
    if (matByName.mat_pedestal_stone) matByName.mat_pedestal_stone.color.set(p.stone);
    if (matByName.mat_pedestal_plate) matByName.mat_pedestal_plate.color.set(p.plate);
    if (matByName.mat_pedestal_trim) matByName.mat_pedestal_trim.color.set(p.trim);
    if (matByName.mat_pedestal_iron) matByName.mat_pedestal_iron.color.set(p.iron);
    if (matByName.mat_pedestal_core) {
      matByName.mat_pedestal_core.color.set(cHex);
      setDayEmissive(matByName.mat_pedestal_core, cHex, 0.24 + pRatio * 0.72);
      setNightEmissive(matByName.mat_pedestal_core, cHex, 1.25 + pRatio * 0.45);
    }
    if (matByName.mat_plate_sigil_decal) {
      setDayEmissive(matByName.mat_plate_sigil_decal, cHex, 0.22 + pRatio * 0.45);
      setNightEmissive(matByName.mat_plate_sigil_decal, cHex, 1.05);
    }
    if (matByName.mat_gauge_dial_decal) {
      setDayEmissive(matByName.mat_gauge_dial_decal, cHex, 0.14);
      setNightEmissive(matByName.mat_gauge_dial_decal, cHex, 0.85);
    }
  });

  // 1. Primary Base Plinth & Tapered Pedestal Column
  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rBase), L.baseH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const baseMesh = markNamedPart(makeMesh('pedestal_base_plinth', baseGeo, matStone));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rBase * 0.86), 0.026 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1
  }));
  const baseRing = makeMesh('pedestal_base_collar', baseRingGeo, matIron);
  baseRing.position.set(0, L.baseH + 0.008 * S, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH + 0.024 * S, L.colD, 0.024 * S, 2, smoothVal, 0.90));
  const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matStone));
  colMesh.position.set(0, L.baseH + L.colH * 0.5, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const wellGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.wellW, L.wellH, L.wellD, L.wellBorder, L.wellRecess, 0.014 * S, { upAxis: '+y' }));
  const wellMesh = markNamedPart(makeMesh('pedestal_pressure_well', wellGeo, matIron));
  wellMesh.position.set(0, L.baseH + L.colH + L.wellH * 0.5 - 0.008 * S, 0);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  // 2. Corner Buttresses, Rivets & Perimeter Compression Springs
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.115 * S, 0], [0.095 * S, 0.045 * S], [0.036 * S, L.colH * 0.82], [0, L.colH * 0.82]],
    0.056 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRiv, 8, 6);
  const springPairs = [[0, 0], [L.rSpring * 1.15, 0], [L.rSpring * 1.15, 0.016 * S]];
  const springTopY = Math.max(0.06 * S, L.colH * 0.65);
  const springCoils = 5;
  for (let c = 0; c < springCoils; c++) {
    const y0 = 0.016 * S + (c / springCoils) * (springTopY - 0.032 * S);
    const yMid = 0.016 * S + ((c + 0.5) / springCoils) * (springTopY - 0.032 * S);
    springPairs.push([L.rSpring * 0.62, y0], [L.rSpring * 1.05, yMid]);
  }
  springPairs.push([L.rSpring * 1.15, springTopY - 0.016 * S], [L.rSpring * 1.15, springTopY], [0, springTopY]);
  const springGeo = bakeConvexEdgeHighlight(makeLatheProfile(springPairs, 12));

  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.5);
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const buttress = makeMesh(`pedestal_buttress_${i + 1}`, buttressGeo, matTrim);
    buttress.position.set(cx * (L.colW * 0.44), L.baseH - 0.008 * S, cz * (L.colD * 0.44));
    buttress.rotation.y = -ang;
    animGroup.add(buttress);

    const rivLow = makeMesh(`pedestal_rivet_low_${i + 1}`, rivetGeo, matIron);
    rivLow.position.set(cx * (L.colW * 0.44 + 0.095 * S), L.baseH + 0.025 * S, cz * (L.colD * 0.44 + 0.095 * S));
    animGroup.add(rivLow);

    const rivHi = makeMesh(`pedestal_rivet_hi_${i + 1}`, rivetGeo, matTrim);
    rivHi.position.set(cx * (L.wellW * 0.5 - 0.025 * S), L.wellTopY - 0.018 * S, cz * (L.wellD * 0.5 - 0.025 * S));
    animGroup.add(rivHi);

    const spring = makeMesh(`pedestal_spring_${i + 1}`, springGeo, matIron);
    spring.position.set(cx * (L.colW * 0.55), L.baseH + 0.004 * S, cz * (L.colD * 0.55));
    animGroup.add(spring);
  }
  buttressGeo.dispose();
  springGeo.dispose();

  // 3. Front (+Z) Pressure Gauge Housing, Circular Dial & Articulated Calibration Lever
  const gaugeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.21 * S, 0.09 * S, 0.014 * S, 2, smoothVal));
  const gaugeBox = markNamedPart(makeMesh('front_gauge_housing', gaugeBoxGeo, matIron));
  gaugeBox.position.set(0, L.gaugeY, L.colD * 0.5 + 0.015 * S);
  animGroup.add(gaugeBox);
  gaugeBoxGeo.dispose();

  const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rGauge * 1.16, 0], [L.rGauge * 1.16, 0.024 * S],
    [L.rGauge * 0.96, 0.028 * S], [L.rGauge * 0.92, 0.012 * S], [0, 0.012 * S]
  ], 18));
  const gaugeBezel = makeMesh('front_gauge_bezel', gaugeBezelGeo, matTrim);
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0, L.gaugeY, L.gaugeZ + 0.010 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const gaugeBackGeo = new THREE.CylinderGeometry(L.rGauge * 0.92, L.rGauge * 0.92, 0.014 * S, 16);
  gaugeBackGeo.rotateX(Math.PI * 0.5);
  const gaugeBack = makeMesh('front_gauge_back', gaugeBackGeo, matIron);
  gaugeBack.position.set(0, L.gaugeY, L.gaugeZ + 0.018 * S);
  animGroup.add(gaugeBack);
  gaugeBackGeo.dispose();

  mountSurfaceDecal('front_gauge_dial', gaugeBack, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge * 0.92, L.rGauge * 0.92, 0.006 * S, 16);
  gaugeGlassGeo.rotateX(Math.PI * 0.5);
  const gaugeGlass = makeMesh('front_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.position.set(0, L.gaugeY, L.gaugeZ + 0.032 * S);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.135 * S, L.gaugeY, L.colD * 0.5 + 0.018 * S], {
    role: 'calibration_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 35] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [-pressAmount * 0.68, 0, 0] });
  const leverHubGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.032 * S, 10);
  leverHubGeo.rotateZ(Math.PI * 0.5);
  leverOffset.add(makeMesh('lever_hub', leverHubGeo, matTrim));
  leverHubGeo.dispose();
  const leverArm = makeStrutBetween('lever_arm', [0.014 * S, 0, 0], [0.018 * S, 0.125 * S, 0.035 * S], [0.011 * S, 0.009 * S], matIron, { embed: 0.008 * S, parent: leverOffset });
  markNamedPart(leverArm);
  const leverKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.010 * S, 1, 2.5));
  const leverKnob = makeMesh('lever_knob', leverKnobGeo, matCore, false);
  leverKnob.position.set(0.018 * S, 0.132 * S, 0.037 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 4. Rear (-Z) Conduit Manifold & Arcane Core Pivot (Back-3/4 Polish)
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.075 * S, 0.012 * S, 2, smoothVal));
  const rearBox = markNamedPart(makeMesh('rear_conduit_box', rearBoxGeo, matIron));
  rearBox.position.set(0, L.gaugeY, -(L.colD * 0.5 + 0.012 * S));
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const rearVent = makeMesh('rear_conduit_vent', ventGeo, matTrim);
  rearVent.position.set(0, L.gaugeY, -(L.colD * 0.5 + 0.048 * S));
  animGroup.add(rearVent);
  ventGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rear_conduit_pipe_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.085 * S, L.baseH - 0.01 * S, -(L.colD * 0.5 + 0.024 * S)],
      [sx * 0.085 * S, L.wellTopY - 0.04 * S, -(L.colD * 0.5 + 0.024 * S)],
      0.014 * S, matTrim, { embed: 0.012 * S, parent: animGroup }
    );
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.wellFloorY + 0.012 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));
  const coreRingGeo = new THREE.TorusGeometry(L.rPlate * 0.72, 0.012 * S, 8, 20);
  coreRingGeo.rotateX(Math.PI * 0.5);
  corePivot.add(makeMesh('pedestal_core_ring', coreRingGeo, matCore, false));
  coreRingGeo.dispose();

  // 5. Prismatic Sliding Pressure Platen (drawer_plate_pivot -> plate_press_offset)
  const platePivot = markNamedPart(mountPivotAtLocal('drawer_plate_pivot', animGroup, [0, L.plateRestY, 0], {
    role: 'pressure_plate_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.maxTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const plateOffset = makeOffsetGroup(platePivot, 'plate_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -pressAmount * L.maxTravel, 0]
  });

  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlate), L.plateH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const plateMesh = markNamedPart(makeMesh('pressure_plate_slab', plateGeo, matPlate));
  plateMesh.position.set(0, L.plateH * 0.5, 0);
  plateOffset.add(plateMesh);
  plateGeo.dispose();

  const plateRimGeo = new THREE.TorusGeometry(L.rPlate * 0.90, 0.013 * S, 8, 24);
  plateRimGeo.rotateX(Math.PI * 0.5);
  const plateRim = makeMesh('pressure_plate_trim_ring', plateRimGeo, matTrim);
  plateRim.position.set(0, L.plateH - 0.004 * S, 0);
  plateOffset.add(plateRim);
  plateRimGeo.dispose();

  const plateGlowGeo = new THREE.TorusGeometry(L.rPlate * 0.96, 0.009 * S, 8, 24);
  plateGlowGeo.rotateX(Math.PI * 0.5);
  const plateGlow = makeMesh('pressure_plate_glow_ring', plateGlowGeo, matCore, false);
  plateGlow.position.set(0, 0.012 * S, 0);
  plateOffset.add(plateGlow);
  plateGlowGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, 0.064 * S, 0.007 * S, 1, 2.8));
  const shaftLen = L.maxTravel + 0.055 * S;
  const shaftGeo = new THREE.CylinderGeometry(L.rShaft, L.rShaft, shaftLen, 10);
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.5);
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const cleat = makeMesh(`plate_corner_cleat_${i + 1}`, cleatGeo, matTrim);
    cleat.position.set(cx * (L.rPlate * 0.68), L.plateH + 0.005 * S, cz * (L.rPlate * 0.68));
    cleat.rotation.y = Math.PI * 0.25;
    plateOffset.add(cleat);

    const shaft = makeMesh(`plate_guide_shaft_${i + 1}`, shaftGeo, matIron);
    shaft.position.set(cx * (L.rPlate * 0.52), -shaftLen * 0.5 + 0.012 * S, cz * (L.rPlate * 0.52));
    plateOffset.add(shaft);
  }
  cleatGeo.dispose();
  shaftGeo.dispose();

  mountSurfaceDecal('plate_top_sigil', plateMesh, matSigilDecal, [L.rPlate * 1.24, L.rPlate * 1.24], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: plateOffset
  });

  // 6. Optional Structure Knob: 4 Corner Arcane Guide Pylons
  if (hasCornerPylons) {
    const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.pylonH, 0.092 * S, 0.014 * S, 2, smoothVal, 0.82));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.056 * S, 0.022 * S], [0.032 * S, 0.048 * S], [0, 0.052 * S]
    ], 12));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));

    for (let i = 0; i < 4; i++) {
      const ang = (i + 0.5) * (Math.PI * 0.5);
      const px = Math.cos(ang) * L.pylonOffset;
      const pz = Math.sin(ang) * L.pylonOffset;

      const pylon = makeMesh(`corner_pylon_${i + 1}`, pylonBaseGeo, matIron);
      pylon.position.set(px, L.baseH + L.pylonH * 0.5 - 0.010 * S, pz);
      pylon.rotation.y = Math.PI * 0.25;
      animGroup.add(pylon);

      const cap = makeMesh(`corner_pylon_cap_${i + 1}`, pylonCapGeo, matTrim);
      cap.position.set(px, L.baseH + L.pylonH - 0.016 * S, pz);
      animGroup.add(cap);

      const crystal = makeMesh(`corner_pylon_crystal_${i + 1}`, crystalGeo, matCore, false);
      crystal.position.set(px, L.baseH + L.pylonH + 0.048 * S, pz);
      crystal.rotation.y = ang;
      animGroup.add(crystal);

      makeStrutBetween(
        `pylon_brace_${i + 1}`,
        [px, L.baseH + L.pylonH * 0.72, pz],
        [Math.cos(ang) * (L.wellW * 0.44), L.wellTopY - 0.045 * S, Math.sin(ang) * (L.wellD * 0.44)],
        0.012 * S, matTrim, { embed: 0.014 * S, parent: animGroup }
      );
    }
    pylonBaseGeo.dispose();
    pylonCapGeo.dispose();
    crystalGeo.dispose();
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', plateOffset, [0, L.plateH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.wellFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.wellTopY + 0.01 * S, L.wellD * 0.5 + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([baseMesh, colMesh, wellMesh], {
    name: 'col_pedestal_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(plateMesh, {
    name: 'col_pressure_plate',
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