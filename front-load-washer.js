// Asset: front_load_washer | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'front_load_washer',
  name: 'Front Load Washer',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['washer', 'laundry', 'appliance', 'interior', 'home', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top counter surface for stacking a dryer, laundry basket, or detergent bottles',
    interior_socket: 'Inside the stainless steel wash drum for laundry bundles or props',
    slot_1: 'Detergent dispenser tray slot inside the upper-left pull-out drawer'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_white',
      options: ['ceramic_white', 'graphite_steel', 'retro_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    washerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.54,
      max: 0.72,
      step: 0.02
    },
    hasPedestalBase: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ceramic White Washer',
      values: { colorway: 'ceramic_white', accentColor: '', washerWidth: 0.62, hasPedestalBase: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apartment Washer',
      values: { colorway: 'ceramic_white', accentColor: '', washerWidth: 0.54, hasPedestalBase: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Graphite Pedestal',
      values: { colorway: 'graphite_steel', accentColor: '', washerWidth: 0.72, hasPedestalBase: true, openAmount: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Night Wash Cycle',
      values: { colorway: 'graphite_steel', accentColor: '#00E5FF', washerWidth: 0.64, hasPedestalBase: false, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Mint with Pedestal',
      values: { colorway: 'retro_mint', accentColor: '#FF9E2C', washerWidth: 0.66, hasPedestalBase: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'heat_pump_dryer',
    'woven_laundry_basket',
    'laundry_utility_sink',
    'wall_detergent_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_white', 'graphite_steel', 'retro_mint'], 'ceramic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const washerWidth = clamp(options.washerWidth, 0.54, 0.72, 0.62);
  const hasPedestalBase = options.hasPedestalBase !== undefined ? Boolean(options.hasPedestalBase) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, washerWidth, hasPedestalBase, openAmount, nightMode, scale: scaleVal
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
    ceramic_white:  { body: '#F2F5F8', trim: '#2E343E', chrome: '#C6D1DC', drum: '#A9B6C4', rubber: '#333942', glow: '#00E5FF', glass: '#8FD3F4' },
    graphite_steel: { body: '#474F5C', trim: '#232830', chrome: '#B8C4D0', drum: '#9EAAB8', rubber: '#262B32', glow: '#00E5FF', glass: '#6FA9C9' },
    retro_mint:     { body: '#89C9B8', trim: '#38464A', chrome: '#E2D4B7', drum: '#B4C0CC', rubber: '#374044', glow: '#FF9E2C', glass: '#9AD9F0' }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.028 * S;
  const pedH = hasPedestalBase ? 0.22 * S : 0;
  const bodyW = washerWidth * S;
  const bodyH = 0.812 * S;
  const bodyD = 0.60 * S;
  const bodyBaseY = footH + pedH;
  const topY = bodyBaseY + bodyH;
  const topLidH = 0.030 * S;
  const fasciaH = 0.145 * S;
  const frontBodyH = bodyH - topLidH - fasciaH;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;
  const drumCenterY = bodyBaseY + frontBodyH * 0.52;
  const rDoorOuter = Math.min(bodyW * 0.37, frontBodyH * 0.37);
  const rDoorInner = rDoorOuter * 0.72;
  const rDrum = rDoorInner * 0.96;
  const drumDepth = bodyD * 0.64;
  const detDrawerW = bodyW * 0.28;
  const detDrawerH = fasciaH * 0.66;
  const detDrawerD = 0.24 * S;
  const detStroke = 0.16 * S;
  const pedDrawerStroke = 0.26 * S;
  const rDial = fasciaH * 0.27;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, footH, pedH, bodyW, bodyH, bodyD, bodyBaseY, topY, topLidH,
    fasciaH, frontBodyH, frontZ, backZ, drumCenterY,
    rDoorOuter, rDoorInner, rDrum, drumDepth,
    detDrawerW, detDrawerH, detDrawerD, detStroke, pedDrawerStroke, rDial, sm
  });

  const matBody = makeMat('mat_washer_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.08, clearcoat: 0.22, clearcoatRoughness: 0.24
  });
  const matTrim = makeMat('mat_washer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.12
  });
  const matChrome = makeMat('mat_washer_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDrum = makeMat('mat_washer_drum', 'metal_hardware', {
    color: pal.drum, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matRubber = makeMat('mat_washer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_washer_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_washer_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHoseCold = makeMat('mat_washer_hose_cold', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.72, metalness: 0.04
  });
  const matHoseHot = makeMat('mat_washer_hose_hot', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.72, metalness: 0.04
  });

  const matDisplay = makeCanvasDecal('mat_washer_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3848';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 78px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0:42', 28, h * 0.44, w * 0.44);
    ctx2d.fillStyle = '#C6F4FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('40°C  1200 RPM', 28, h * 0.79, w * 0.62);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w - 138, 36, 102, 22);
    ctx2d.fillStyle = '#29485C';
    ctx2d.fillRect(w - 138, 72, 102, 18);
    ctx2d.fillRect(w - 138, 102, 74, 18);
  }, {
    width: 512, height: 192, roughness: 0.16, metalness: 0.08,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matDialRing = makeCanvasDecal('mat_washer_dial_ring', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E242C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#9FB2C4';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r0 = w * 0.36;
      const r1 = w * 0.42;
      ctx2d.strokeStyle = i === 1 ? '#00E5FF' : '#D5E0EA';
      ctx2d.lineWidth = i === 1 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, roughness: 0.34, metalness: 0.14, clipCircle: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_washer_body) matByName.mat_washer_body.color.set(p.body);
    if (matByName.mat_washer_trim) matByName.mat_washer_trim.color.set(p.trim);
    if (matByName.mat_washer_chrome) matByName.mat_washer_chrome.color.set(p.chrome);
    if (matByName.mat_washer_drum) matByName.mat_washer_drum.color.set(p.drum);
    if (matByName.mat_washer_rubber) matByName.mat_washer_rubber.color.set(p.rubber);
    if (matByName.mat_washer_glass) matByName.mat_washer_glass.color.set(p.glass);
    if (matByName.mat_washer_led) {
      matByName.mat_washer_led.color.set(g);
      setDayEmissive(matByName.mat_washer_led, g, 0.22);
      setNightEmissive(matByName.mat_washer_led, g, 1.45);
    }
    if (matByName.mat_washer_display) {
      setDayEmissive(matByName.mat_washer_display, g, 0.28);
      setNightEmissive(matByName.mat_washer_display, g, 1.25);
    }
  });

  const makeCirclePoints = (radius, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Leveling feet (watertight lathe pads seated cleanly on y = 0)
  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, L.footH * 0.45],
    [0.022 * S, L.footH * 0.72], [0.022 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fMesh = makeMesh(`washer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      fMesh.position.set(sx * (L.bodyW * 0.5 - 0.062 * S), 0, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(fMesh);
    }
  }
  footGeo.dispose();

  // 2. Optional Pedestal Base + Sliding Storage Drawer
  if (hasPedestalBase) {
    const pedShellGeo = makeRecessedPanel(L.bodyW, L.pedH, L.bodyD - 0.012 * S, 0.030 * S, L.bodyD * 0.72, 0.012 * S, { upAxis: '+z' });
    const pedShell = markNamedPart(makeMesh('washer_pedestal_shell', pedShellGeo, matBody));
    pedShell.position.set(0, L.footH + L.pedH * 0.5, -0.004 * S);
    animGroup.add(pedShell);
    pedShellGeo.dispose();

    const pedTrimGeo = makeRoundedBox(L.bodyW - 0.016 * S, 0.014 * S, L.bodyD - 0.018 * S, 0.005 * S, 1, L.sm);
    const pedTrim = makeMesh('washer_pedestal_seam', pedTrimGeo, matTrim);
    pedTrim.position.set(0, L.footH + L.pedH, -0.002 * S);
    animGroup.add(pedTrim);
    pedTrimGeo.dispose();

    const pedDrawerW = L.bodyW - 0.072 * S;
    const pedDrawerH = L.pedH - 0.066 * S;
    const pedDrawerD = L.bodyD * 0.66;
    const pedPivot = markNamedPart(mountPivotAtLocal('drawer_pedestal_pivot', animGroup, [0, L.footH + L.pedH * 0.5, L.frontZ - 0.014 * S], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.pedDrawerStroke] },
      defaultOpenRatio: openAmount * 0.65
    }));
    const pedOff = makeOffsetGroup(pedPivot, 'drawer_pedestal_offset', { pos: [0, 0, openAmount * L.pedDrawerStroke * 0.65] });

    const pedBoxGeo = makeRecessedPanel(pedDrawerW, pedDrawerH, pedDrawerD, 0.018 * S, pedDrawerH * 0.76, 0.005 * S, { upAxis: '+y' });
    const pedBox = makeMesh('pedestal_drawer_box', pedBoxGeo, matTrim);
    pedBox.position.set(0, 0, -pedDrawerD * 0.5);
    pedBoxGeo.dispose();

    const pedFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.044 * S, L.pedH - 0.042 * S, 0.022 * S, 0.008 * S, 2, L.sm));
    const pedFace = markNamedPart(makeMesh('pedestal_drawer_front', pedFaceGeo, matBody));
    pedFace.position.set(0, 0, 0.006 * S);
    pedFaceGeo.dispose();

    const pedHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.42, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.6));
    const pedHandle = makeMesh('pedestal_drawer_handle', pedHandleGeo, matChrome);
    pedHandle.position.set(0, L.pedH * 0.14, 0.026 * S);
    pedHandleGeo.dispose();

    pedOff.add(pedBox, pedFace, pedHandle);
  }

  // 3. Main Cabinet Body with True Hollow Drum Bay + Perforated Front Surround
  const cabShellGeo = makeRecessedPanel(L.bodyW, L.frontBodyH, L.bodyD, 0.052 * S, L.bodyD * 0.78, 0.018 * S, { upAxis: '+z' });
  const cabShell = markNamedPart(makeMesh('washer_cabinet_body', cabShellGeo, matBody));
  cabShell.position.set(0, L.bodyBaseY + L.frontBodyH * 0.5, 0);
  animGroup.add(cabShell);
  cabShellGeo.dispose();

  const halfFW = L.bodyW * 0.5 - 0.010 * S;
  const halfFH = L.frontBodyH * 0.5 - 0.008 * S;
  const holeOffY = L.drumCenterY - (L.bodyBaseY + L.frontBodyH * 0.5);
  const apertureHole = makeCirclePoints(L.rDoorInner * 1.04, 24).map(([px, py]) => [px, py + holeOffY]);
  const frontSurroundGeo = makeBeveledExtrude(
    [[-halfFW, -halfFH], [halfFW, -halfFH], [halfFW, halfFH], [-halfFW, halfFH]],
    0.026 * S, 0.007 * S,
    { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2, holes: [apertureHole] }
  );
  const frontSurround = markNamedPart(makeMesh('washer_front_panel', frontSurroundGeo, matBody));
  frontSurround.position.set(0, L.bodyBaseY + L.frontBodyH * 0.5, L.frontZ - 0.014 * S);
  animGroup.add(frontSurround);
  frontSurroundGeo.dispose();

  // Side anti-vibration stamped ribs (for crisp side/3-4 silhouettes)
  const sideRibGeo = makeRoundedBox(0.012 * S, L.frontBodyH * 0.62, L.bodyD * 0.56, 0.005 * S, 1, L.sm);
  for (const sgn of [-1, 1]) {
    const rib = makeMesh(`washer_side_rib_${sgn > 0 ? 'l' : 'r'}`, sideRibGeo, matBody);
    rib.position.set(sgn * (L.bodyW * 0.5 + 0.002 * S), L.drumCenterY, -0.01 * S);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  // Lower-right drain filter service hatch
  const filterHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.092 * S, 0.014 * S, 0.005 * S, 1, L.sm));
  const filterHatch = makeMesh('washer_drain_filter_hatch', filterHatchGeo, matBody);
  filterHatch.position.set(-L.bodyW * 0.34, L.bodyBaseY + 0.072 * S, L.frontZ + 0.004 * S);
  const filterNotch = makeMesh('washer_drain_filter_notch', makeRoundedBox(0.042 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5), matTrim);
  filterNotch.position.set(-L.bodyW * 0.34, L.bodyBaseY + 0.098 * S, L.frontZ + 0.010 * S);
  animGroup.add(filterHatch, filterNotch);
  filterHatchGeo.dispose();

  // Rubber door gasket bellows lining the aperture
  const gasketGeo = makeLatheProfile([
    [L.rDoorInner * 1.07, -0.068 * S],
    [L.rDoorInner * 0.99, -0.056 * S],
    [L.rDoorInner * 1.05, -0.028 * S],
    [L.rDoorInner * 0.98, -0.004 * S],
    [L.rDoorInner * 1.05, 0.006 * S],
    [L.rDoorInner * 1.09, 0.002 * S],
    [L.rDoorInner * 1.09, -0.068 * S]
  ], 24);
  const gasketMesh = markNamedPart(makeMesh('washer_rubber_gasket', gasketGeo, matRubber));
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, L.drumCenterY, L.frontZ - 0.006 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 4. Rotary Stainless Steel Wash Drum + 3 Lifter Paddles
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_spin_pivot', animGroup, [0, L.drumCenterY, L.frontZ - L.drumDepth * 0.56], {
    role: 'drum_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'z' }
  }));
  const halfDD = L.drumDepth * 0.5;
  const drumGeo = makeLatheProfile([
    [0, -halfDD],
    [L.rDrum * 0.98, -halfDD],
    [L.rDrum, -halfDD + 0.02 * S],
    [L.rDrum, halfDD - 0.015 * S],
    [L.rDrum * 0.94, halfDD],
    [L.rDrum * 0.91, halfDD - 0.012 * S],
    [L.rDrum * 0.94, -halfDD + 0.022 * S],
    [0, -halfDD + 0.018 * S]
  ], 24);
  const drumMesh = markNamedPart(makeMesh('washer_inner_drum', drumGeo, matDrum));
  drumMesh.rotation.x = Math.PI * 0.5;
  drumPivot.add(drumMesh);
  drumGeo.dispose();

  const lifterGeo = makeRoundedBox(0.032 * S, 0.026 * S, L.drumDepth * 0.72, 0.008 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const lifter = makeMesh(`washer_drum_lifter_${i + 1}`, lifterGeo, matChrome);
    const rPlace = L.rDrum * 0.87;
    lifter.position.set(Math.cos(a) * rPlace, Math.sin(a) * rPlace, 0.01 * S);
    lifter.rotation.z = a + Math.PI * 0.5;
    drumPivot.add(lifter);
  }
  lifterGeo.dispose();

  const hubGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.044 * S, 0.020 * S], [0, 0.026 * S]], 12);
  const drumHub = makeMesh('washer_drum_hub', hubGeo, matChrome);
  drumHub.rotation.x = Math.PI * 0.5;
  drumHub.position.set(0, 0, -halfDD + 0.018 * S);
  drumPivot.add(drumHub);
  hubGeo.dispose();

  // 5. Upper Control Fascia, Top Counter Lid, Detergent Drawer, Jog Dial & LED Screen
  const fasciaCenterY = L.topY - L.topLidH - L.fasciaH * 0.5;
  const upperCabGeo = makeRoundedBox(L.bodyW, L.fasciaH + 0.012 * S, L.bodyD - 0.026 * S, 0.016 * S, 2, L.sm);
  const upperCab = makeMesh('washer_upper_housing', upperCabGeo, matBody);
  upperCab.position.set(0, fasciaCenterY, -0.013 * S);
  animGroup.add(upperCab);
  upperCabGeo.dispose();

  const topLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.008 * S, L.topLidH, L.bodyD + 0.010 * S, 0.011 * S, 2, L.sm));
  const topLid = markNamedPart(makeMesh('washer_top_lid', topLidGeo, matBody));
  topLid.position.set(0, L.topY - L.topLidH * 0.5, 0.002 * S);
  animGroup.add(topLid);
  topLidGeo.dispose();

  const fasciaTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.016 * S, L.fasciaH - 0.014 * S, 0.024 * S, 0.008 * S, 2, L.sm));
  const fasciaTrim = markNamedPart(makeMesh('washer_control_fascia', fasciaTrimGeo, matTrim));
  fasciaTrim.position.set(0, fasciaCenterY, L.frontZ - 0.012 * S);
  animGroup.add(fasciaTrim);
  fasciaTrimGeo.dispose();

  // Detergent Dispenser Drawer (+X viewer-left side of fascia, prismatic_slide)
  const detX = L.bodyW * 0.5 - L.detDrawerW * 0.5 - 0.028 * S;
  const detPivot = markNamedPart(mountPivotAtLocal('drawer_detergent_pivot', animGroup, [detX, fasciaCenterY, L.frontZ - 0.006 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.detStroke] },
    defaultOpenRatio: openAmount * 0.75
  }));
  const detOff = makeOffsetGroup(detPivot, 'drawer_detergent_offset', { pos: [0, 0, openAmount * L.detStroke * 0.75] });

  const detBoxGeo = makeRecessedPanel(L.detDrawerW - 0.014 * S, L.detDrawerH * 0.78, L.detDrawerD, 0.012 * S, L.detDrawerH * 0.62, 0.004 * S, { upAxis: '+y' });
  const detBox = makeMesh('detergent_tray_box', detBoxGeo, matBody);
  detBox.position.set(0, -0.006 * S, -L.detDrawerD * 0.5);
  detBoxGeo.dispose();

  const detDivider = makeMesh('detergent_tray_divider', makeRoundedBox(0.008 * S, L.detDrawerH * 0.56, L.detDrawerD * 0.80, 0.002 * S, 1, 2.5), matTrim);
  detDivider.position.set(0, -0.006 * S, -L.detDrawerD * 0.48);

  const detCap = makeMesh('detergent_softener_cap', makeRoundedBox(L.detDrawerW * 0.34, 0.014 * S, L.detDrawerD * 0.36, 0.004 * S, 1, 2.5), matHoseCold);
  detCap.position.set(-L.detDrawerW * 0.22, 0.006 * S, -L.detDrawerD * 0.56);

  const detFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.detDrawerW, L.detDrawerH, 0.020 * S, 0.007 * S, 2, L.sm));
  const detFront = markNamedPart(makeMesh('detergent_drawer_front', detFrontGeo, matBody));
  detFront.position.set(0, 0, 0.008 * S);
  detFrontGeo.dispose();

  const detPull = makeMesh('detergent_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(L.detDrawerW * 0.58, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matChrome);
  detPull.position.set(0, -L.detDrawerH * 0.24, 0.020 * S);
  detOff.add(detBox, detDivider, detCap, detFront, detPull);

  // Center Program Selector Jog Dial
  const dialBackplateGeo = makeLatheProfile([[0, 0], [L.rDial * 1.44, 0], [L.rDial * 1.44, 0.008 * S], [0, 0.008 * S]], 20);
  const dialBackplate = makeMesh('washer_dial_backplate', dialBackplateGeo, matTrim);
  dialBackplate.rotation.x = Math.PI * 0.5;
  dialBackplate.position.set(0, fasciaCenterY, L.frontZ - 0.002 * S);
  animGroup.add(dialBackplate);
  dialBackplateGeo.dispose();

  mountSurfaceDecal('washer_dial_markings', dialBackplate, matDialRing, [L.rDial * 2.58, L.rDial * 2.58], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_selector_pivot', animGroup, [0, fasciaCenterY, L.frontZ + 0.006 * S], {
    role: 'program_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const dialKnobGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.96, 0], [L.rDial * 0.92, 0.024 * S],
    [L.rDial * 0.84, 0.032 * S], [0, 0.032 * S]
  ], 18);
  const dialKnob = markNamedPart(makeMesh('washer_program_dial', dialKnobGeo, matChrome));
  dialKnob.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialKnob);
  dialKnobGeo.dispose();

  const dialCapGeo = makeLatheProfile([[0, 0], [L.rDial * 0.72, 0], [L.rDial * 0.70, 0.008 * S], [0, 0.008 * S]], 16);
  const dialCap = makeMesh('washer_dial_cap', dialCapGeo, matTrim);
  dialCap.rotation.x = Math.PI * 0.5;
  dialCap.position.set(0, 0, 0.029 * S);
  dialPivot.add(dialCap);
  dialCapGeo.dispose();

  const dialPip = makeMesh('washer_dial_led_pip', makeRoundedBox(0.007 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.5), matLed, false);
  dialPip.position.set(0, L.rDial * 0.44, 0.036 * S);
  dialPivot.add(dialPip);

  // Right Digital LED Display & Control Buttons (-X viewer-right side)
  const dispW = L.bodyW * 0.30;
  const dispH = L.fasciaH * 0.58;
  const dispX = -L.bodyW * 0.5 + dispW * 0.5 + 0.030 * S;
  const dispBezelGeo = makeRoundedBox(dispW, dispH, 0.014 * S, 0.005 * S, 1, L.sm);
  const dispBezel = markNamedPart(makeMesh('washer_display_bezel', dispBezelGeo, matTrim));
  dispBezel.position.set(dispX, fasciaCenterY + 0.006 * S, L.frontZ + 0.001 * S);
  animGroup.add(dispBezel);
  dispBezelGeo.dispose();

  mountSurfaceDecal('washer_led_display', dispBezel, matDisplay, [dispW * 0.88, dispH * 0.80], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const btnGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const bx = dispX - dispW * 0.30 + i * (dispW * 0.30);
    const btn = makeMesh(`washer_ctrl_btn_${i + 1}`, btnGeo, i === 2 ? matLed : matChrome, i !== 2);
    btn.position.set(bx, fasciaCenterY - dispH * 0.62, L.frontZ + 0.004 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 6. Articulated Hinged Front Porthole Door (+X Hinge, +Y Rotation Swings Outward to +Z)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.rDoorOuter, L.drumCenterY, L.frontZ + 0.008 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 120] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const hingeKnuckle = makeMesh('washer_door_hinge', hingeKnuckleGeo, matChrome);
  hingeKnuckle.position.set(0.002 * S, 0, -0.004 * S);
  doorOff.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const doorOuterPts = makeCirclePoints(L.rDoorOuter, 28);
  const doorInnerPts = makeCirclePoints(L.rDoorInner, 24);
  const doorBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    doorOuterPts, 0.032 * S, 0.010 * S,
    { axis: 'z', bevelSegments: 2, holes: [doorInnerPts] }
  ));
  const doorBezel = markNamedPart(makeMesh('washer_door_bezel', doorBezelGeo, matChrome));
  doorBezel.position.set(-L.rDoorOuter, 0, 0.018 * S);
  doorOff.add(doorBezel);
  doorBezelGeo.dispose();

  const doorTrimPts = makeCirclePoints(L.rDoorOuter * 0.88, 24);
  const doorInnerRingGeo = makeBeveledExtrude(
    doorTrimPts, 0.016 * S, 0.004 * S,
    { axis: 'z', bevelSegments: 1, holes: [doorInnerPts] }
  );
  const doorInnerRing = makeMesh('washer_door_inner_trim', doorInnerRingGeo, matTrim);
  doorInnerRing.position.set(-L.rDoorOuter, 0, 0.036 * S);
  doorOff.add(doorInnerRing);
  doorInnerRingGeo.dispose();

  // Curved tinted porthole glass bowl (FrontSide, depthWrite: false)
  const glassDomeGeo = makeLatheProfile([
    [0, 0.044 * S],
    [L.rDoorInner * 0.42, 0.040 * S],
    [L.rDoorInner * 0.78, 0.024 * S],
    [L.rDoorInner * 1.02, 0.002 * S]
  ], 24);
  const doorGlass = markNamedPart(makeMesh('washer_door_glass', glassDomeGeo, matGlass, false));
  doorGlass.rotation.x = Math.PI * 0.5;
  doorGlass.position.set(-L.rDoorOuter, 0, 0.008 * S);
  doorOff.add(doorGlass);
  glassDomeGeo.dispose();

  // Door handle scoop & chrome pull on opposite (-X) edge of porthole
  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.11 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  const doorHandle = markNamedPart(makeMesh('washer_door_handle', doorHandleGeo, matTrim));
  doorHandle.position.set(-L.rDoorOuter * 1.88, 0, 0.036 * S);
  const doorLatch = makeMesh('washer_door_latch', makeRoundedBox(0.014 * S, 0.024 * S, 0.026 * S, 0.003 * S, 1, 2.5), matChrome);
  doorLatch.position.set(-L.rDoorOuter * 1.94, 0, -0.004 * S);
  doorOff.add(doorHandle, doorLatch);
  doorHandleGeo.dispose();

  // 7. Rear Service Panel, Water Inlet Valves, Drain Hose & Transit Caps (Back 3/4 Polish)
  const rearPlateGeo = makeRecessedPanel(L.bodyW * 0.72, L.frontBodyH * 0.68, 0.020 * S, 0.022 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('washer_rear_service_panel', rearPlateGeo, matDrum));
  rearPlate.position.set(0, L.drumCenterY, L.backZ - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const valveBlock = makeMesh('washer_rear_valve_block', makeRoundedBox(0.14 * S, 0.056 * S, 0.026 * S, 0.006 * S, 1, 2.5), matTrim);
  valveBlock.position.set(L.bodyW * 0.22, L.topY - L.topLidH - 0.065 * S, L.backZ - 0.010 * S);
  animGroup.add(valveBlock);

  const valveGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.024 * S], [0.012 * S, 0.034 * S], [0, 0.034 * S]], 10);
  const coldValve = makeMesh('washer_inlet_cold', valveGeo, matHoseCold);
  coldValve.rotation.x = -Math.PI * 0.5;
  coldValve.position.set(L.bodyW * 0.22 + 0.034 * S, L.topY - L.topLidH - 0.065 * S, L.backZ - 0.016 * S);
  const hotValve = makeMesh('washer_inlet_hot', valveGeo, matHoseHot);
  hotValve.rotation.x = -Math.PI * 0.5;
  hotValve.position.set(L.bodyW * 0.22 - 0.034 * S, L.topY - L.topLidH - 0.065 * S, L.backZ - 0.016 * S);
  animGroup.add(coldValve, hotValve);
  valveGeo.dispose();

  const drainHosePts = [
    [-L.bodyW * 0.28, L.bodyBaseY + 0.09 * S, L.backZ + 0.008 * S],
    [-L.bodyW * 0.28, L.bodyBaseY + 0.14 * S, L.backZ - 0.044 * S],
    [-L.bodyW * 0.22, L.drumCenterY + 0.08 * S, L.backZ - 0.048 * S],
    [-L.bodyW * 0.12, L.topY - 0.14 * S, L.backZ - 0.044 * S],
    [-L.bodyW * 0.04, L.topY - 0.18 * S, L.backZ - 0.036 * S],
    [-L.bodyW * 0.06, L.drumCenterY - 0.10 * S, L.backZ - 0.038 * S]
  ];
  const drainHoseGeo = makeTaperedTube(drainHosePts, 0.015 * S, 20, 10, { capEnds: true });
  const drainHose = markNamedPart(makeMesh('washer_rear_drain_hose', drainHoseGeo, matRubber));
  animGroup.add(drainHose);
  drainHoseGeo.dispose();

  const hoseClipGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.5);
  const hoseClip = makeMesh('washer_hose_retainer_clip', hoseClipGeo, matTrim);
  hoseClip.position.set(-L.bodyW * 0.12, L.topY - 0.14 * S, L.backZ - 0.018 * S);
  animGroup.add(hoseClip);
  hoseClipGeo.dispose();

  const capGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.012 * S, 8);
  for (const [ci, cx, cy] of [
    [1, -0.15, 0.14], [2, 0.15, 0.14], [3, -0.15, -0.14], [4, 0.15, -0.14]
  ]) {
    const cap = makeMesh(`washer_transit_cap_${ci}`, capGeo, matRubber);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(cx * S, L.drumCenterY + cy * S, L.backZ - 0.008 * S);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.drumCenterY - L.rDrum * 0.35, L.frontZ - L.drumDepth * 0.56], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', detOff, [0, 0, -L.detDrawerD * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_washer_body',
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