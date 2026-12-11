// Asset: pendulum_clockwork | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Description: Stylized mechanical pendulum clockwork clock with open brass gears, a heavy copper key, and glowing warm amber accent runes.
// Archetype: interactive_prop | RigClass: rotary_mechanism | alignMode: bottom-only

export const meta = {
  id: 'pendulum_clockwork',
  name: 'Pendulum Clockwork',
  pack: 'steampunk',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'customizable_colorway', 'time_indicator'],
  sceneTags: ['steampunk', 'clock', 'prop', 'fantasy', 'mechanism', 'device'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    gear_attachment: 'Side spindle attachment for linkage gears or transmission belts',
    top_stack: 'Top spindle ornament socket for capping spikes or small status crystals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polished_brass',
      options: ['polished_brass', 'rusty_iron', 'antique_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clockHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasExposedGears: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Hour Clockwork',
      values: { colorway: 'polished_brass', accentColor: '', clockHeight: 0.95, hasExposedGears: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Worktop Clock',
      values: { colorway: 'rusty_iron', accentColor: '', clockHeight: 0.75, hasExposedGears: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Chamber Monumental Clock',
      values: { colorway: 'antique_bronze', accentColor: '', clockHeight: 1.25, hasExposedGears: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runed Steampunk Engine',
      values: { colorway: 'polished_brass', accentColor: '#FF9E2C', clockHeight: 1.00, hasExposedGears: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Faceted Iron Chronometer',
      values: { colorway: 'rusty_iron', accentColor: '#FF3B6B', clockHeight: 1.15, hasExposedGears: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'steampunk_wrench',
    'pressure_steampipe_cluster',
    'mechanized_goggles',
    'brass_cog_pickup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCogPoints, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polished_brass', 'rusty_iron', 'antique_bronze'], 'polished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clockHeight = clamp(options.clockHeight, 0.75, 1.25, 0.95);
  const hasExposedGears = options.hasExposedGears !== undefined ? Boolean(options.hasExposedGears) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, clockHeight, hasExposedGears, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    polished_brass: { frame: '#4E3629', trim: '#D4A24C', iron: '#3A414A', copper: '#B87333', glass: '#8FD3F4', rune: '#FF9E2C' },
    rusty_iron:     { frame: '#302621', trim: '#7A828E', iron: '#1F242D', copper: '#8B5A2B', glass: '#AEE1FC', rune: '#FF3B6B' },
    antique_bronze: { frame: '#3A2E2B', trim: '#CD7F32', iron: '#2A303A', copper: '#A0522D', glass: '#7FD8FF', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.polished_brass;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const height = clockHeight * S;
  const baseW = 0.46 * S;
  const baseH = 0.08 * S;
  const baseD = 0.38 * S;
  const bodyW = 0.34 * S;
  const bodyH = height - baseH - 0.22 * S;
  const bodyD = 0.28 * S;
  const dialRadius = 0.15 * S;
  const L = strictLayout({ S, height, baseW, baseH, baseD, bodyW, bodyH, bodyD, dialRadius });

  // 10 Standard materialSlots compliant PBR setups
  const matFrame = makeMat('mat_clock_frame', 'wood_natural', { color: pal.frame, roughness: 0.76, metalness: 0.04 });
  const matTrim = makeMat('mat_clock_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92 });
  const matIron = makeMat('mat_clock_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86 });
  const matCopper = makeMat('mat_clock_copper', 'metal_hardware', { color: pal.copper, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', { color: pal.glass, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.45, depthWrite: false });
  const matRune = makeMat('mat_clock_rune', 'emissive_core', {
    color: runeHex, roughness: 0.15, metalness: 0.10,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
    const rHexVal = rHex(applied.accentColor, p.rune);
    if (matByName.mat_clock_frame) matByName.mat_clock_frame.color.set(p.frame);
    if (matByName.mat_clock_trim) matByName.mat_clock_trim.color.set(p.trim);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_copper) matByName.mat_clock_copper.color.set(p.copper);
    if (matByName.mat_clock_rune) {
      matByName.mat_clock_rune.color.set(rHexVal);
      setDayEmissive(matByName.mat_clock_rune, rHexVal, 0.22);
      setNightEmissive(matByName.mat_clock_rune, rHexVal, 1.45);
    }
  });

  // Base Pedestal Diorama
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, 2.4));
  const baseMesh = markNamedPart(makeMesh('clock_base', baseGeo, matFrame));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Corner Base Supports (Brass feet)
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.03 * S, 0.06 * S, 0.01 * S, 1, 3.2));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`clock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.04 * S), -L.baseH * 0.5 - 0.015 * S, sz * (L.baseD * 0.5 - 0.04 * S));
      baseMesh.add(foot);
    }
  }
  footGeo.dispose();

  // Hollow Core Column Body
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.04 * S, L.bodyH * 0.84, 0.012 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('clock_body', bodyGeo, matFrame));
  bodyMesh.position.set(0, L.baseH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Dial Frame Structure on top of Column
  const dialFrameY = L.baseH + L.bodyH + L.dialRadius * 0.72;
  const frameCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.08, 0.05 * S, L.bodyD * 1.08, 0.01 * S, 1, 3.2));
  const frameCap = makeMesh('clock_frame_cap', frameCapGeo, matFrame);
  frameCap.position.set(0, L.baseH + L.bodyH, 0);
  animGroup.add(frameCap);
  frameCapGeo.dispose();

  const facePlateGeo = makeLatheProfile([
    [0, -0.015 * S],
    [L.dialRadius * 0.76, -0.015 * S],
    [L.dialRadius * 0.94, -0.005 * S],
    [L.dialRadius * 1.02, 0.012 * S],
    [L.dialRadius * 1.10, 0.018 * S],
    [0, 0.018 * S]
  ], 24);
  const facePlate = markNamedPart(makeMesh('clock_face_plate', facePlateGeo, matTrim));
  facePlate.rotation.x = Math.PI / 2;
  facePlate.position.set(0, dialFrameY, L.bodyD * 0.5 + 0.01 * S);
  animGroup.add(facePlate);
  facePlateGeo.dispose();

  // Dial Glass Protective Cover
  const glassGeo = new THREE.CylinderGeometry(L.dialRadius * 0.95, L.dialRadius * 0.95, 0.012 * S, 16);
  const glassMesh = makeMesh('clock_glass_cover', glassGeo, matGlass, false);
  glassMesh.rotation.x = Math.PI / 2;
  glassMesh.position.set(0, dialFrameY, L.bodyD * 0.5 + 0.024 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Dial Clock Decal via canvas graphics
  const matDialDecal = makeCanvasDecal('mat_clock_dial_ui', (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FFF2D4';
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#4E3629';
    ctx.lineWidth = 14;
    ctx.stroke();

    ctx.fillStyle = '#4E3629';
    ctx.font = 'bold 52px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    const rLabel = w * 0.35;
    for (let i = 0; i < 12; i++) {
      const ang = (i * Math.PI) / 6 - Math.PI / 2;
      const lx = w * 0.5 + Math.cos(ang) * rLabel;
      const ly = h * 0.5 + Math.sin(ang) * rLabel;
      ctx.fillText(numerals[i], lx, ly, 100);
    }
  }, { width: 512, height: 512, roughness: 0.45, metalness: 0.1 });

  mountSurfaceDecal('clock_dial_decal', facePlate, matDialDecal, [L.dialRadius * 1.8 * S, L.dialRadius * 1.8 * S], {
    face: '+y',
    offsetUV: [0, 0.005 * S],
    surfaceOffset: 0.003 * S,
    shape: 'circle',
    parent: animGroup
  });

  // Clock Hands Pivots & Meshes (Moving kinetic indicators)
  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, dialFrameY, L.bodyD * 0.5 + 0.026 * S], {
    role: 'hour_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: {},
    idleMotion: { spinRpm: -0.1, spinAxis: 'z' }
  }));
  const hourHandGeo = makeBeveledExtrude(
    [[0, -0.01 * S], [0.014 * S, 0], [0, L.dialRadius * 0.56], [-0.014 * S, 0]],
    0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S }
  );
  const hourHandMesh = makeMesh('hour_hand', hourHandGeo, matIron);
  hourPivot.add(hourHandMesh);
  hourHandGeo.dispose();

  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, dialFrameY, L.bodyD * 0.5 + 0.03 * S], {
    role: 'minute_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: {},
    idleMotion: { spinRpm: -1.2, spinAxis: 'z' }
  }));
  const minuteHandGeo = makeBeveledExtrude(
    [[0, -0.008 * S], [0.01 * S, 0], [0, L.dialRadius * 0.82], [-0.01 * S, 0]],
    0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S }
  );
  const minuteHandMesh = makeMesh('minute_hand', minuteHandGeo, matIron);
  minutePivot.add(minuteHandMesh);
  minuteHandGeo.dispose();

  // Pendulum Mechanism inside Hollow Column Body
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.baseH + L.bodyH * 0.82, 0], {
    role: 'pendulum_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-24, 24] },
    idleMotion: { swayAmpDeg: 14, swayHz: 0.75 }
  }));

  const rodGeo = makeBeveledExtrude(
    [[-0.01 * S, 0], [0.01 * S, 0], [0.006 * S, -L.bodyH * 0.68], [-0.006 * S, -L.bodyH * 0.68]],
    0.008 * S, 0.002 * S, { axis: 'z' }
  );
  const rodMesh = makeMesh('pendulum_rod', rodGeo, matIron);
  pendulumPivot.add(rodMesh);
  rodGeo.dispose();

  const weightGeo = makeLatheProfile([
    [0, -0.045 * S],
    [0.06 * S, -0.02 * S],
    [0.075 * S, 0],
    [0.06 * S, 0.02 * S],
    [0, 0.045 * S]
  ], 16);
  const weightMesh = makeMesh('pendulum_weight', weightGeo, matTrim);
  weightMesh.position.set(0, -L.bodyH * 0.65, 0.006 * S);
  weightMesh.rotation.x = Math.PI / 2;
  pendulumPivot.add(weightMesh);
  weightGeo.dispose();

  const runeCore = makeMesh('pendulum_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matRune, false);
  runeCore.position.set(0, -L.bodyH * 0.65, 0.022 * S);
  pendulumPivot.add(runeCore);

  // Exposed Moving Gears (Inside Column Cavity if openAmount > 0 / hasExposedGears is true)
  if (hasExposedGears) {
    const gearZ = -0.04 * S;
    const gear1Pivot = markNamedPart(mountPivotAtLocal('gear_l_pivot', animGroup, [-0.08 * S, L.baseH + L.bodyH * 0.5, gearZ], {
      role: 'gear_mechanism_l',
      kind: 'rigid_pivot',
      axes: ['z'],
      idleMotion: { spinRpm: 4.5, spinAxis: 'z' }
    }));
    const gear1Pts = makeCogPoints(12, 0.06 * S, 0.04 * S, 0.4);
    const gear1Geo = makeBeveledExtrude(gear1Pts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.002 * S });
    const gear1Mesh = makeMesh('exposed_gear_l', gear1Geo, matTrim);
    gear1Pivot.add(gear1Mesh);
    gear1Geo.dispose();

    const gear2Pivot = markNamedPart(mountPivotAtLocal('gear_r_pivot', animGroup, [0.08 * S, L.baseH + L.bodyH * 0.4, gearZ], {
      role: 'gear_mechanism_r',
      kind: 'rigid_pivot',
      axes: ['z'],
      idleMotion: { spinRpm: -3.0, spinAxis: 'z' }
    }));
    const gear2Pts = makeCogPoints(18, 0.095 * S, 0.07 * S, 0.4);
    const gear2Geo = makeBeveledExtrude(gear2Pts, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.002 * S });
    const gear2Mesh = makeMesh('exposed_gear_r', gear2Geo, matCopper);
    gear2Pivot.add(gear2Mesh);
    gear2Geo.dispose();

    // Central Drive Shaft Core
    const shaftGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.12 * S, 8);
    const shaftMesh = makeMesh('central_gear_shaft', shaftGeo, matIron);
    shaftMesh.rotation.x = Math.PI / 2;
    shaftMesh.position.set(0, L.baseH + L.bodyH * 0.46, gearZ - 0.01 * S);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();
  }

  // Winding Key on Side of Frame (rotary joint)
  const windingPivot = markNamedPart(mountPivotAtLocal('winding_key_pivot', animGroup, [-L.bodyW * 0.5 - 0.016 * S, L.baseH + L.bodyH * 0.5, 0], {
    role: 'winding_spindle',
    kind: 'rigid_pivot',
    axes: ['x'],
    idleMotion: { spinRpm: 1.5, spinAxis: 'x' }
  }));

  const keyShaftGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.05 * S, 8);
  const keyShaft = makeMesh('key_shaft', keyShaftGeo, matCopper);
  keyShaft.rotation.z = Math.PI / 2;
  keyShaft.position.set(-0.02 * S, 0, 0);
  windingPivot.add(keyShaft);
  keyShaftGeo.dispose();

  const keyWingGeo = makeBeveledExtrude(
    [[-0.035 * S, -0.015 * S], [-0.035 * S, 0.015 * S], [0.035 * S, 0.02 * S], [0.035 * S, -0.02 * S]],
    0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S }
  );
  const keyWing = makeMesh('key_wing_handle', keyWingGeo, matCopper);
  keyWing.position.set(-0.045 * S, 0, 0);
  windingPivot.add(keyWing);
  keyWingGeo.dispose();

  // Decal runic brand styling on lower column structure
  const matBrandDecal = makeCanvasDecal('mat_clock_brand_rune', (ctx2, w, h) => {
    ctx2.clearRect(0, 0, w, h);
    ctx2.strokeStyle = '#D4A24C';
    ctx2.lineWidth = 12;
    ctx2.strokeRect(10, 10, w - 20, h - 20);
    ctx2.fillStyle = '#D4A24C';
    ctx2.font = 'bold 36px monospace';
    ctx2.textAlign = 'center';
    ctx2.fillText('S T E A M', w * 0.5, h * 0.5 + 10, w - 40);
  }, { width: 256, height: 128, roughness: 0.35, metalness: 0.22 });

  mountSurfaceDecal('clock_front_brand', bodyMesh, matBrandDecal, [0.20 * S, 0.10 * S], {
    face: '+z',
    offsetUV: [0, -L.bodyH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Standard Sockets
  addSocket('gear_attachment', animGroup, [L.bodyW * 0.5 + 0.01 * S, L.baseH + L.bodyH * 0.46, 0], [0, Math.PI / 2, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, dialFrameY + L.dialRadius * 1.15, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Watertight rigid box collider bounds protection
  addAutoCollider(animGroup, {
    name: 'col_clock_body',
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
    rigMetrics: {
      totalHeight: L.height,
      faceOffsetZ: L.bodyD * 0.5
    }
  });
}