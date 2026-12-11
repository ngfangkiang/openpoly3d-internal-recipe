// Asset: front_load_washing_machine | Pack: interior | OpenPoly3D V1.0 Recipe
// Front-Load Washing Machine — Hinged Porthole Door, Sliding Detergent Drawer, Rotating Drum & Rear Plumbing
// Archetype: ergonomic_furniture | RigClass: hinge_mechanism | Pivot: bottom-center (bottom-only)

export const meta = {
  id: 'front_load_washing_machine',
  name: 'Front-Load Washing Machine',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['laundry', 'washing_machine', 'appliance', 'interior', 'home', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top worktop center for stacking a dryer, laundry basket, or detergent bottle',
    interior_socket: 'Inside stainless-steel wash drum cavity for laundry items or suds VFX',
    pipe_port_1: 'Rear cold-water inlet valve connection',
    pipe_port_2: 'Rear corrugated drain hose outlet connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_white',
      options: ['arctic_white', 'titanium_slate', 'mint_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.54,
      max: 0.74,
      step: 0.04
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arctic White Washer',
      values: { colorway: 'arctic_white', accentColor: '', bodyWidth: 0.62, hasPedestalBase: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Washer',
      values: { colorway: 'mint_pastel', accentColor: '', bodyWidth: 0.54, hasPedestalBase: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Titanium Pedestal Open',
      values: { colorway: 'titanium_slate', accentColor: '', bodyWidth: 0.74, hasPedestalBase: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Cycle Active',
      values: { colorway: 'titanium_slate', accentColor: '#00E5FF', bodyWidth: 0.66, hasPedestalBase: false, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Elevated Laundry Pedestal',
      values: { colorway: 'arctic_white', accentColor: '#FF9E2C', bodyWidth: 0.62, hasPedestalBase: true, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'woven_laundry_basket',
    'tumble_dryer_unit',
    'laundry_detergent_bottle',
    'foldable_ironing_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_white', 'titanium_slate', 'mint_pastel'], 'arctic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.54, 0.74, 0.62);
  const hasPedestalBase = Boolean(options.hasPedestalBase);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasPedestalBase, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    arctic_white:   { body: '#EFF3F7', trim: '#343B46', chrome: '#C6D0DA', drum: '#A8B4C0', rubber: '#323740', glow: '#00E5FF', glass: '#8FD3F4' },
    titanium_slate: { body: '#4A5260', trim: '#252A33', chrome: '#CFD8E2', drum: '#9FAAB6', rubber: '#262B32', glow: '#00E5FF', glass: '#7CC2E8' },
    mint_pastel:    { body: '#A8DDD0', trim: '#3B4A4A', chrome: '#D4DCE4', drum: '#AAB6C2', rubber: '#363E42', glow: '#FF9E2C', glass: '#9AE0F5' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.62 * S;
  const footH = 0.032 * S;
  const pedestalH = hasPedestalBase ? 0.26 * S : 0.0;
  const baseElevationY = footH + pedestalH;
  const plinthH = 0.085 * S;
  const drumBayH = 0.545 * S;
  const fasciaH = 0.165 * S;
  const topCapH = 0.036 * S;
  const totalH = baseElevationY + plinthH + drumBayH + fasciaH + topCapH;
  const frontZ = bodyD * 0.5;
  const drumY = baseElevationY + plinthH + drumBayH * 0.5;
  const drumZ = 0.02 * S;
  const bayBorder = Math.max(0.065 * S, (bodyW - 0.44 * S) * 0.5);
  const bayRecessD = bodyD * 0.60;
  const rDoorOuter = Math.min(bodyW * 0.37, drumBayH * 0.43);
  const rDoorInner = rDoorOuter * 0.72;
  const rDrum = rDoorInner * 1.12;
  const fasciaY = baseElevationY + plinthH + drumBayH + fasciaH * 0.5;
  const detergentW = bodyW * 0.27;
  const detergentH = fasciaH * 0.68;
  const detergentD = 0.26 * S;
  const detergentStroke = 0.16 * S;
  const pedestalStroke = 0.26 * S;
  const rDial = Math.min(fasciaH * 0.30, 0.044 * S);

  const L = strictLayout({
    S, bodyW, bodyD, footH, pedestalH, baseElevationY, plinthH, drumBayH,
    fasciaH, topCapH, totalH, frontZ, drumY, drumZ, bayBorder, bayRecessD,
    rDoorOuter, rDoorInner, rDrum, fasciaY, detergentW, detergentH, detergentD,
    detergentStroke, pedestalStroke, rDial
  });

  const smooth = clamp(roleProfile.smoothness, 2.35, 2.65, 2.50);

  const matBody = makeMat('mat_washer_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_washer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.06
  });
  const matRubber = makeMat('mat_washer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_washer_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDrum = makeMat('mat_washer_drum', 'metal_hardware', {
    color: pal.drum, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_washer_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_washer_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_washer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLedDecal = makeCanvasDecal('mat_washer_led_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#243447';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0:42', w * 0.36, h * 0.44, w * 0.52);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('1200 RPM', w * 0.74, h * 0.34, w * 0.38);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('40C ECO', w * 0.74, h * 0.64, w * 0.38);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i < 3 ? '#00E5FF' : '#2E4357';
      ctx2d.fillRect(24 + i * 36, h * 0.76, 26, 8);
    }
  }, {
    width: 256, height: 128, roughness: 0.14, metalness: 0.05, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_washer_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#222831';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C6D0DA';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.strokeStyle = i === 0 ? '#00E5FF' : '#D0D8E2';
      ctx2d.lineWidth = i === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.62, cy + Math.sin(a) * rad * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.82, cy + Math.sin(a) * rad * 0.82);
      ctx2d.stroke();
    }
  }, { width: 128, height: 128, roughness: 0.28, metalness: 0.25, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_washer_body) matByName.mat_washer_body.color.set(p.body);
    if (matByName.mat_washer_trim) matByName.mat_washer_trim.color.set(p.trim);
    if (matByName.mat_washer_chrome) matByName.mat_washer_chrome.color.set(p.chrome);
    if (matByName.mat_washer_drum) matByName.mat_washer_drum.color.set(p.drum);
    if (matByName.mat_washer_rubber) matByName.mat_washer_rubber.color.set(p.rubber);
    if (matByName.mat_washer_glass) matByName.mat_washer_glass.color.set(p.glass);
    if (matByName.mat_washer_glow) {
      matByName.mat_washer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_washer_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_washer_glow, gHex, 1.45);
    }
    if (matByName.mat_washer_led_decal) {
      setDayEmissive(matByName.mat_washer_led_decal, gHex, 0.32);
      setNightEmissive(matByName.mat_washer_led_decal, gHex, 1.15);
    }
  });

  // --- 1. Leveling Feet ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.020 * S, 0.020 * S],
    [0.014 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`washer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), 0, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // --- 2. Optional Laundry Pedestal Base + Sliding Storage Drawer ---
  if (hasPedestalBase) {
    const pedHousing = markNamedPart(makeMesh(
      'washer_pedestal_housing',
      makeRecessedPanel(L.bodyW, L.pedestalH, L.bodyD, 0.036 * S, L.bodyD * 0.72, 0.012 * S, { upAxis: '+z' }),
      matBody
    ));
    pedHousing.position.set(0, L.footH + L.pedestalH * 0.5, 0);
    animGroup.add(pedHousing);

    const pedDrawerPivot = markNamedPart(mountPivotAtLocal('drawer_pedestal_pivot', animGroup, [0, L.footH + L.pedestalH * 0.5, L.frontZ - 0.012 * S], {
      role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
      limitsMeters: { z: [0, L.pedestalStroke] }, defaultOpenRatio: openAmount
    }));
    const pedDrawerOff = makeOffsetGroup(pedDrawerPivot, 'pedestal_slide_offset', {
      rot: [0, 0, 0], pos: [0, 0, openAmount * L.pedestalStroke * 0.65]
    });

    const pedBoxW = L.bodyW - 0.088 * S;
    const pedBoxH = L.pedestalH - 0.068 * S;
    const pedBoxD = L.bodyD * 0.66;
    const pedBox = makeMesh('washer_pedestal_bin', makeRecessedPanel(pedBoxW, pedBoxH, pedBoxD, 0.016 * S, pedBoxH * 0.80, 0.006 * S, { upAxis: '+y' }), matTrim);
    pedBox.position.set(0, 0, -pedBoxD * 0.5);
    const pedFace = makeMesh('washer_pedestal_front', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.028 * S, L.pedestalH - 0.024 * S, 0.022 * S, 0.008 * S, 2, smooth)), matBody);
    pedFace.position.set(0, 0, 0.010 * S);
    const pedHandle = makeMesh('washer_pedestal_handle', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.36, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.8)), matChrome);
    pedHandle.position.set(0, L.pedestalH * 0.24, 0.026 * S);
    pedDrawerOff.add(pedBox, pedFace, pedHandle);
  }

  // --- 3. Lower Kick Plinth + Coin-Trap Filter Flap ---
  const plinthMesh = markNamedPart(makeMesh(
    'washer_kick_plinth',
    makeRoundedBox(L.bodyW - 0.008 * S, L.plinthH, L.bodyD - 0.008 * S, 0.012 * S, 2, smooth),
    matBody
  ));
  plinthMesh.position.set(0, L.baseElevationY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const filterFlap = makeMesh('washer_filter_flap', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.058 * S, 0.014 * S, 0.006 * S, 1, 2.6)), matTrim);
  filterFlap.position.set(L.bodyW * 0.30, L.baseElevationY + L.plinthH * 0.48, L.frontZ + 0.002 * S);
  animGroup.add(filterFlap);

  // --- 4. Main Cabinet Body with True Recessed Drum Bay (Zero Blind-Sealed Door) ---
  const cabinetBody = markNamedPart(makeMesh(
    'washer_cabinet_body',
    makeRecessedPanel(L.bodyW, L.drumBayH, L.bodyD, L.bayBorder, L.bayRecessD, 0.014 * S, { upAxis: '+z' }),
    matBody
  ));
  cabinetBody.position.set(0, L.drumY, 0);
  animGroup.add(cabinetBody);

  // Side anti-vibration stiffening ribs
  const sideRibGeo = makeRoundedBox(0.014 * S, L.drumBayH * 0.62, L.bodyD * 0.66, 0.006 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const sideRib = makeMesh(`washer_side_rib_${sgn > 0 ? 'l' : 'r'}`, sideRibGeo, matBody);
    sideRib.position.set(sgn * (L.bodyW * 0.5 + 0.002 * S), L.drumY, 0);
    animGroup.add(sideRib);
  }
  sideRibGeo.dispose();

  // Rubber door gasket bellows seated in front recess
  const gasketGeo = makeLatheProfile([
    [L.rDoorInner * 0.96, 0.0], [L.rDoorOuter * 0.98, 0.0], [L.rDoorOuter * 1.00, 0.028 * S],
    [L.rDoorInner * 1.04, 0.044 * S], [L.rDoorInner * 0.96, 0.026 * S], [L.rDoorInner * 0.96, 0.0]
  ], 24);
  const gasketMesh = markNamedPart(makeMesh('washer_door_gasket', gasketGeo, matRubber));
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, L.drumY, L.frontZ - 0.036 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // --- 5. Rotating Stainless-Steel Inner Wash Drum (drum_pivot) ---
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.drumY, L.drumZ], {
    role: 'drum_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
    limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 42, spinAxis: 'z' }
  }));
  const drumDepth = L.bayRecessD * 0.78;
  const drumShellGeo = makeLatheProfile([
    [0, -drumDepth * 0.5], [L.rDrum, -drumDepth * 0.5], [L.rDrum, drumDepth * 0.48],
    [L.rDoorInner * 0.94, drumDepth * 0.52], [L.rDoorInner * 0.90, drumDepth * 0.44],
    [L.rDrum * 0.94, drumDepth * 0.40], [L.rDrum * 0.94, -drumDepth * 0.42], [0, -drumDepth * 0.42]
  ], 24);
  const drumShell = markNamedPart(makeMesh('washer_inner_drum', drumShellGeo, matDrum));
  drumShell.rotation.x = Math.PI * 0.5;
  drumPivot.add(drumShell);
  drumShellGeo.dispose();

  const lifterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, drumDepth * 0.72, 0.008 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2;
    const lifter = makeMesh(`washer_drum_lifter_${i + 1}`, lifterGeo, matChrome);
    lifter.position.set(Math.cos(ang) * (L.rDrum * 0.84), Math.sin(ang) * (L.rDrum * 0.84), -0.01 * S);
    lifter.rotation.z = ang + Math.PI * 0.5;
    drumPivot.add(lifter);
  }
  lifterGeo.dispose();

  const drumSpider = makeMesh('washer_drum_spider', new THREE.CylinderGeometry(L.rDrum * 0.24, L.rDrum * 0.28, 0.018 * S, 12), matChrome);
  drumSpider.rotation.x = Math.PI * 0.5;
  drumSpider.position.set(0, 0, -drumDepth * 0.39);
  drumPivot.add(drumSpider);

  // --- 6. Hinged Front Porthole Door (door_l_pivot on -X viewer-left, opens with -Y) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.rDoorOuter, L.drumY, L.frontZ + 0.008 * S], {
    role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-125, 0] }, defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.85, 0] });

  const hingeKnuckle = makeMesh('washer_door_hinge', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.088 * S, 0.028 * S, 0.008 * S, 1, 2.8)), matChrome);
  hingeKnuckle.position.set(0.006 * S, 0, -0.006 * S);
  doorOffset.add(hingeKnuckle);

  const doorRimGeo = makeLatheProfile([
    [L.rDoorInner, -0.014 * S], [L.rDoorOuter, -0.014 * S], [L.rDoorOuter * 1.02, 0.010 * S],
    [L.rDoorOuter * 0.96, 0.038 * S], [L.rDoorInner * 1.04, 0.044 * S],
    [L.rDoorInner * 0.96, 0.018 * S], [L.rDoorInner, -0.014 * S]
  ], 28);
  const doorRim = markNamedPart(makeMesh('washer_door_rim', doorRimGeo, matChrome));
  doorRim.rotation.x = Math.PI * 0.5;
  doorRim.position.set(L.rDoorOuter, 0, 0.006 * S);
  doorOffset.add(doorRim);
  doorRimGeo.dispose();

  const innerTrimRing = makeMesh('washer_door_inner_ring', new THREE.TorusGeometry(L.rDoorInner * 0.99, 0.012 * S, 8, 24), matTrim);
  innerTrimRing.position.set(L.rDoorOuter, 0, 0.038 * S);
  doorOffset.add(innerTrimRing);

  const glassBowlGeo = makeLatheProfile([
    [0, -0.048 * S], [L.rDoorInner * 0.52, -0.042 * S], [L.rDoorInner * 0.86, -0.012 * S],
    [L.rDoorInner * 0.98, 0.026 * S], [L.rDoorInner * 0.92, 0.032 * S],
    [L.rDoorInner * 0.78, -0.004 * S], [L.rDoorInner * 0.46, -0.032 * S], [0, -0.038 * S]
  ], 24);
  const doorGlass = markNamedPart(makeMesh('washer_door_glass', glassBowlGeo, matGlass, false));
  doorGlass.rotation.x = Math.PI * 0.5;
  doorGlass.position.set(L.rDoorOuter, 0, 0.014 * S);
  doorOffset.add(doorGlass);
  glassBowlGeo.dispose();

  const doorHandle = makeMesh('washer_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.115 * S, 0.026 * S, 0.008 * S, 1, 2.8)), matTrim);
  doorHandle.position.set(L.rDoorOuter * 1.90, 0, 0.034 * S);
  doorOffset.add(doorHandle);

  // --- 7. Upper Control Fascia, Top Worktop Cap, Dial, LED Display & Detergent Drawer ---
  const fasciaMesh = markNamedPart(makeMesh(
    'washer_control_fascia',
    makeRoundedBox(L.bodyW - 0.006 * S, L.fasciaH, L.bodyD - 0.006 * S, 0.012 * S, 2, smooth),
    matBody
  ));
  fasciaMesh.position.set(0, L.fasciaY, 0);
  animGroup.add(fasciaMesh);

  const topCap = markNamedPart(makeMesh(
    'washer_top_worktop',
    makeRoundedBox(L.bodyW + 0.012 * S, L.topCapH, L.bodyD + 0.016 * S, 0.014 * S, 2, smooth),
    matBody
  ));
  topCap.position.set(0, L.totalH - L.topCapH * 0.5, 0.004 * S);
  animGroup.add(topCap);

  // Center rotary program dial (dial_pivot)
  const dialBezel = makeMesh('washer_dial_bezel', new THREE.CylinderGeometry(L.rDial * 1.24, L.rDial * 1.28, 0.014 * S, 20), matTrim);
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(0, L.fasciaY, L.frontZ + 0.002 * S);
  animGroup.add(dialBezel);

  mountSurfaceDecal('washer_dial_legend', dialBezel, matDialDecal, [L.rDial * 2.2, L.rDial * 2.2], {
    face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0, L.fasciaY, L.frontZ + 0.012 * S], {
    role: 'program_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
  }));
  const dialKnobGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.96, 0], [L.rDial * 0.98, 0.016 * S], [L.rDial * 0.88, 0.028 * S], [0, 0.028 * S]
  ], 20);
  const dialKnob = makeMesh('washer_program_dial', dialKnobGeo, matChrome);
  dialKnob.rotation.x = Math.PI * 0.5;
  const dialPip = makeMesh('washer_dial_pip', makeRoundedBox(0.007 * S, L.rDial * 0.42, 0.008 * S, 0.002 * S, 1, 2.6), matGlow, false);
  dialPip.position.set(0, L.rDial * 0.44, 0.028 * S);
  dialPivot.add(dialKnob, dialPip);
  dialKnobGeo.dispose();

  // Right (+X) recessed LED digital display & glowing power button
  const displayX = L.bodyW * 0.27;
  const displayW = L.bodyW * 0.30;
  const displayH = L.fasciaH * 0.56;
  const displayFrame = markNamedPart(makeMesh(
    'washer_led_frame',
    makeRecessedPanel(displayW, displayH, 0.020 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }),
    matTrim
  ));
  displayFrame.position.set(displayX, L.fasciaY + 0.004 * S, L.frontZ + 0.002 * S);
  animGroup.add(displayFrame);

  mountSurfaceDecal('washer_led_screen', displayFrame, matLedDecal, [displayW - 0.026 * S, displayH - 0.024 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.006 * S, surfaceOffset: 0.003 * S, parent: animGroup
  });

  const powerBtnRing = makeMesh('washer_power_led', new THREE.TorusGeometry(0.012 * S, 0.0035 * S, 8, 16), matGlow, false);
  powerBtnRing.position.set(displayX - displayW * 0.36, L.fasciaY - displayH * 0.62, L.frontZ + 0.006 * S);
  const startBtn = makeMesh('washer_start_btn', new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.010 * S, 12), matChrome);
  startBtn.rotation.x = Math.PI * 0.5;
  startBtn.position.set(displayX + displayW * 0.32, L.fasciaY - displayH * 0.62, L.frontZ + 0.004 * S);
  animGroup.add(powerBtnRing, startBtn);

  // Left (-X) sliding detergent dispenser drawer (drawer_detergent_pivot)
  const detX = -L.bodyW * 0.29;
  const detergentPivot = markNamedPart(mountPivotAtLocal('drawer_detergent_pivot', animGroup, [detX, L.fasciaY, L.frontZ + 0.004 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.detergentStroke] }, defaultOpenRatio: openAmount
  }));
  const detOffset = makeOffsetGroup(detergentPivot, 'detergent_slide_offset', {
    rot: [0, 0, 0], pos: [0, 0, openAmount * L.detergentStroke]
  });
  const detTray = markNamedPart(makeMesh(
    'washer_detergent_tray',
    makeRecessedPanel(L.detergentW - 0.018 * S, L.detergentH - 0.020 * S, L.detergentD, 0.012 * S, L.detergentH * 0.65, 0.004 * S, { upAxis: '+y' }),
    matTrim
  ));
  detTray.position.set(0, -0.004 * S, -L.detergentD * 0.5);
  const detFront = makeMesh('washer_detergent_front', bakeConvexEdgeHighlight(makeRoundedBox(L.detergentW, L.detergentH, 0.018 * S, 0.007 * S, 2, smooth)), matBody);
  detFront.position.set(0, 0, 0.004 * S);
  const detGrip = makeMesh('washer_detergent_grip', bakeConvexEdgeHighlight(makeRoundedBox(L.detergentW * 0.56, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.8)), matChrome);
  detGrip.position.set(0, -L.detergentH * 0.28, 0.014 * S);
  detOffset.add(detTray, detFront, detGrip);

  // --- 8. Back 3/4 Service Panel, Louvers, Brass Inlet Valves & Drain Hose ---
  const backZ = -L.frontZ;
  const servicePlate = markNamedPart(makeMesh(
    'washer_rear_service_plate',
    makeRecessedPanel(L.bodyW * 0.72, L.drumBayH * 0.74, 0.018 * S, 0.022 * S, 0.008 * S, 0.005 * S, { upAxis: '-z' }),
    matTrim
  ));
  servicePlate.position.set(0, L.drumY, backZ - 0.004 * S);
  animGroup.add(servicePlate);

  const screwGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const scr = makeMesh(`washer_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matChrome);
      scr.rotation.x = Math.PI * 0.5;
      scr.position.set(sx * L.bodyW * 0.31, L.drumY + sy * L.drumBayH * 0.31, backZ - 0.012 * S);
      animGroup.add(scr);
    }
  }
  screwGeo.dispose();

  const valveGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.022 * S], [0.013 * S, 0.026 * S],
    [0.013 * S, 0.044 * S], [0, 0.044 * S]
  ], 10);
  for (const [idx, vx] of [-L.bodyW * 0.24, -L.bodyW * 0.14].entries()) {
    const valve = makeMesh(`washer_inlet_valve_${idx + 1}`, valveGeo, matBrass);
    valve.rotation.x = -Math.PI * 0.5;
    valve.position.set(vx, L.fasciaY - 0.01 * S, backZ + 0.004 * S);
    animGroup.add(valve);
  }
  valveGeo.dispose();

  const hosePts = [
    [L.bodyW * 0.24, L.baseElevationY + L.plinthH + 0.06 * S, backZ + 0.01 * S],
    [L.bodyW * 0.24, L.baseElevationY + L.plinthH + 0.06 * S, backZ - 0.042 * S],
    [L.bodyW * 0.28, L.drumY + 0.14 * S, backZ - 0.046 * S],
    [L.bodyW * 0.16, L.fasciaY - 0.02 * S, backZ - 0.042 * S],
    [L.bodyW * 0.06, L.drumY + 0.10 * S, backZ - 0.036 * S]
  ];
  const drainHose = markNamedPart(makeMesh(
    'washer_drain_hose',
    makeTaperedTube(hosePts, 0.015 * S, 18, 8, { profile: 'round', capEnds: true }),
    matRubber
  ));
  animGroup.add(drainHose);

  // --- 9. Standard Sockets & Analytical Collider ---
  addSocket('tabletop_center', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('interior_socket', animGroup, [0, L.drumY, L.drumZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
  addSocket('pipe_port_1', animGroup, [-L.bodyW * 0.24, L.fasciaY - 0.01 * S, backZ - 0.040 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
  addSocket('pipe_port_2', animGroup, [L.bodyW * 0.06, L.drumY + 0.10 * S, backZ - 0.036 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

  addAutoCollider(animGroup, {
    name: 'col_washer_cabinet',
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