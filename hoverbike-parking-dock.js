// Asset: hoverbike_parking_dock | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized sci-fi hoverbike docking pad with recessed mag-lev bay, rear telemetry pylon, hinged coupler hatch & clamps, and optional cantilevered solar canopy.
// Rig: hinge_mechanism (lid_pivot, clamp_l_pivot, clamp_r_pivot) | Sockets: interior_socket, slot_1, top_stack

export const meta = {
  id: 'hoverbike_parking_dock',
  name: 'Hoverbike Parking Dock',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'vehicle_dock', 'charging_station', 'customizable_colorway'],
  sceneTags: ['scifi', 'cyberpunk', 'hoverbike', 'dock', 'parking', 'charging', 'trigger', 'station'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of magnetic hover-pad bay for docking a hoverbike or status hologram',
    slot_1: 'Recessed charging coupler bay on the rear pylon for power cells or tools',
    top_stack: 'Upper pylon crown for auxiliary beacon, drone perch, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_civic',
      options: ['neo_civic', 'hazard_industrial', 'stealth_syndicate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padLength: {
      type: 'number',
      group: 'proportion',
      default: 2.30,
      min: 1.80,
      max: 2.80,
      step: 0.10
    },
    hasOverheadCanopy: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neo Civic Charging Dock',
      values: { colorway: 'neo_civic', accentColor: '', padLength: 2.30, hasOverheadCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Air Pad',
      values: { colorway: 'stealth_syndicate', accentColor: '', padLength: 1.80, hasOverheadCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Bay',
      values: { colorway: 'hazard_industrial', accentColor: '', padLength: 2.80, hasOverheadCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Neon Dock Active',
      values: { colorway: 'stealth_syndicate', accentColor: '#00E5FF', padLength: 2.40, hasOverheadCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Street Berth',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', padLength: 2.10, hasOverheadCanopy: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cyber_street_hoverbike',
    'portable_fusion_cell',
    'neon_traffic_bollard',
    'street_charging_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_civic', 'hazard_industrial', 'stealth_syndicate'], 'neo_civic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padLength = clamp(options.padLength, 1.80, 2.80, 2.30);
  const hasOverheadCanopy = options.hasOverheadCanopy !== undefined ? Boolean(options.hasOverheadCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, padLength, hasOverheadCanopy, openAmount, nightMode, scale: scaleVal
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
    neo_civic:         { hull: '#DCE4EE', trim: '#39424E', base: '#2F3640', metal: '#A8B6C6', brass: '#D4A24C', warn: '#FF9E2C', glow: '#00E5FF' },
    hazard_industrial: { hull: '#E5A938', trim: '#323842', base: '#2A2F38', metal: '#98A4B2', brass: '#C98A3A', warn: '#E04F33', glow: '#FF9E2C' },
    stealth_syndicate: { hull: '#3E4656', trim: '#252A34', base: '#1E222A', metal: '#8894A4', brass: '#C89B4B', warn: '#FF3B6B', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.neo_civic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const padW = 1.38 * S;
  const padH = 0.16 * S;
  const padL = padLength * S;
  const bayBorder = 0.15 * S;
  const bayDepth = padH * 0.48;
  const bayFloorY = padH - bayDepth;
  const rampL = 0.28 * S;
  const pylonW = 0.78 * S;
  const pylonD = 0.34 * S;
  const pylonPedH = 0.92 * S;
  const pylonHeadH = 0.64 * S;
  const pylonZ = -padL * 0.5 + pylonD * 0.5 + 0.10 * S;
  const pylonFrontZ = pylonZ + pylonD * 0.5;
  const pylonMidY = padH + pylonPedH;
  const pylonTopY = pylonMidY + pylonHeadH;
  const bayCenterZ = 0.20 * S;
  const clampZ = bayCenterZ + padL * 0.10;
  const clampX = padW * 0.5 - 0.08 * S;
  const couplerCenterY = padH + 0.52 * S;
  const couplerH = 0.28 * S;
  const couplerW = 0.36 * S;
  const couplerTopY = couplerCenterY + couplerH * 0.5;
  const canopyY = pylonTopY + 0.42 * S;
  const canopyL = Math.min(padL * 0.64, 1.48 * S);
  const canopyW = padW * 0.94;
  const canopyZ = pylonZ + canopyL * 0.34;
  const rBolt = 0.015 * S;
  const rMagCore = Math.min(padW, padL) * 0.24;
  const rBeacon = 0.068 * S;

  const L = strictLayout({
    S, padW, padH, padL, bayBorder, bayDepth, bayFloorY, rampL,
    pylonW, pylonD, pylonPedH, pylonHeadH, pylonZ, pylonFrontZ, pylonMidY, pylonTopY,
    bayCenterZ, clampZ, clampX, couplerCenterY, couplerH, couplerW, couplerTopY,
    canopyY, canopyL, canopyW, canopyZ, rBolt, rMagCore, rBeacon,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.4)
  });

  const matBase = makeMat('mat_dock_base', 'stone_mineral', {
    color: pal.base, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matHull = makeMat('mat_dock_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_dock_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.14,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_dock_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_dock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matWarn = makeMat('mat_dock_warn', 'cloth_accent', {
    color: pal.warn, roughness: 0.48, metalness: 0.06
  });
  const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matEmissive = makeMat('mat_dock_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_dock_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#13283F';
    ctx2d.fillRect(28, 28, w - 56, 78);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BAY 04 // DOCK', 44, 82, w - 88);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MAG-LOCK READY', 44, 152, w - 88);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? '#00E5FF' : '#263B52';
      ctx2d.fillRect(44 + i * 68, 184, 54, 46);
    }
    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(64, 326);
    ctx2d.lineTo(156, 286);
    ctx2d.lineTo(310, 286);
    ctx2d.lineTo(426, 316);
    ctx2d.lineTo(396, 354);
    ctx2d.lineTo(96, 354);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('480V DC  |  94% CHG', 44, 434, w - 88);
  }, {
    width: 512, height: 512, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.65 : 0.16,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_dock_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 24 + h * 0.55, 0);
      ctx2d.lineTo(x + h * 0.55, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#14181F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 64, roughness: 0.48, metalness: 0.08, transparent: false });

  const matBayNumDecal = makeCanvasDecal('mat_dock_baynum', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EE';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 112px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('H-04', w * 0.5, h * 0.68, w - 56);
  }, { width: 256, height: 192, roughness: 0.46, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_civic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dock_base) matByName.mat_dock_base.color.set(p.base);
    if (matByName.mat_dock_hull) matByName.mat_dock_hull.color.set(p.hull);
    if (matByName.mat_dock_trim) matByName.mat_dock_trim.color.set(p.trim);
    if (matByName.mat_dock_metal) matByName.mat_dock_metal.color.set(p.metal);
    if (matByName.mat_dock_brass) matByName.mat_dock_brass.color.set(p.brass);
    if (matByName.mat_dock_warn) matByName.mat_dock_warn.color.set(p.warn);
    if (matByName.mat_dock_emissive) {
      matByName.mat_dock_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_dock_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_dock_emissive, gHex, 1.35);
    }
    if (matByName.mat_dock_screen) {
      setDayEmissive(matByName.mat_dock_screen, gHex, 0.16);
      setNightEmissive(matByName.mat_dock_screen, gHex, 0.65);
    }
  });

  // --- 1. Primary Docking Pad & Entry Ramp ---
  const padGeo = makeRecessedPanel(L.padW, L.padH, L.padL, L.bayBorder, L.bayDepth, 0.020 * S, { upAxis: '+y' });
  const padMesh = markNamedPart(makeMesh('dock_pad_base', padGeo, matBase));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const rampProfile = [
    [-0.03 * S, 0],
    [L.rampL, 0],
    [L.rampL, 0.026 * S],
    [0, L.padH - 0.012 * S],
    [-0.03 * S, L.padH - 0.012 * S]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, L.padW - 0.22 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const rampMesh = markNamedPart(makeMesh('dock_entry_ramp', rampGeo, matTrim));
  rampMesh.position.set(0, 0, L.padL * 0.5);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.022 * S, L.rampL * 0.72, 0.006 * S, 2, 2.4));
  for (const [idx, rx] of [-0.34, 0, 0.34].entries()) {
    const rib = makeMesh(`dock_ramp_rib_${idx + 1}`, ribGeo, matMetal);
    rib.position.set(rx * S, L.padH * 0.52, L.padL * 0.5 + L.rampL * 0.44);
    rib.rotation.x = 0.42;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // --- 2. Recessed Mag-Lev Core, Guide Strips & Corner Bumpers ---
  const magPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMagCore * 2.1, 0.026 * S, L.rMagCore * 2.4, 0.012 * S, 2, 2.4));
  const magPad = markNamedPart(makeMesh('dock_mag_pad', magPadGeo, matTrim));
  magPad.position.set(0, L.bayFloorY + 0.013 * S, L.bayCenterZ);
  animGroup.add(magPad);
  magPadGeo.dispose();

  const coilProfile = [
    [0, 0],
    [L.rMagCore * 0.72, 0],
    [L.rMagCore * 0.78, 0.018 * S],
    [L.rMagCore * 0.56, 0.032 * S],
    [0, 0.032 * S]
  ];
  const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile(coilProfile, 18));
  const coilMesh = makeMesh('dock_mag_coil', coilGeo, matBrass);
  coilMesh.position.set(0, L.bayFloorY + 0.024 * S, L.bayCenterZ);
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const emitterRingGeo = new THREE.TorusGeometry(L.rMagCore * 0.76, 0.016 * S, 10, 24);
  const emitterRing = makeMesh('dock_mag_ring_glow', emitterRingGeo, matEmissive, false);
  emitterRing.rotation.x = Math.PI * 0.5;
  emitterRing.position.set(0, L.bayFloorY + 0.032 * S, L.bayCenterZ);
  animGroup.add(emitterRing);
  emitterRingGeo.dispose();

  const stripLen = L.padL * 0.48;
  const guideStripGeo = makeRoundedBox(0.034 * S, 0.018 * S, stripLen, 0.006 * S, 2, 2.2);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.padH + 0.044 * S, 0.22 * S, 0.020 * S, 2, L.smoothness));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const strip = makeMesh(`dock_guide_strip_${tagX}`, guideStripGeo, matEmissive, false);
    strip.position.set(sx * (L.padW * 0.5 - L.bayBorder - 0.06 * S), L.bayFloorY + 0.011 * S, L.bayCenterZ);
    animGroup.add(strip);

    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const bumper = makeMesh(`dock_bumper_${tagX}_${tagZ}`, bumperGeo, matHull);
      bumper.position.set(sx * (L.padW * 0.5 - 0.04 * S), (L.padH + 0.044 * S) * 0.5, sz * (L.padL * 0.5 - 0.14 * S));
      animGroup.add(bumper);

      const bolt = makeMesh(`dock_bumper_bolt_${tagX}_${tagZ}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.padW * 0.5 + 0.034 * S), L.padH * 0.68, sz * (L.padL * 0.5 - 0.14 * S));
      animGroup.add(bolt);
    }

    const bollardProfile = [
      [0, 0], [0.068 * S, 0], [0.062 * S, 0.04 * S],
      [0.048 * S, 0.06 * S], [0.044 * S, 0.34 * S], [0.054 * S, 0.36 * S],
      [0.046 * S, 0.42 * S], [0, 0.44 * S]
    ];
    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile(bollardProfile, 14));
    const bollard = makeMesh(`dock_front_bollard_${tagX}`, bollardGeo, matWarn);
    bollard.position.set(sx * (L.padW * 0.5 - 0.05 * S), L.padH - 0.015 * S, L.padL * 0.5 - 0.14 * S);
    animGroup.add(bollard);
    bollardGeo.dispose();

    const capGlowGeo = new THREE.TorusGeometry(0.046 * S, 0.010 * S, 8, 16);
    const capGlow = makeMesh(`dock_bollard_ring_${tagX}`, capGlowGeo, matEmissive, false);
    capGlow.rotation.x = Math.PI * 0.5;
    capGlow.position.set(sx * (L.padW * 0.5 - 0.05 * S), L.padH + 0.34 * S, L.padL * 0.5 - 0.14 * S);
    animGroup.add(capGlow);
    capGlowGeo.dispose();
  }
  guideStripGeo.dispose();
  bumperGeo.dispose();
  boltGeo.dispose();

  mountSurfaceDecal('dock_side_hazard_l', padMesh, matHazardDecal, [L.padL * 0.42, L.padH * 0.58], {
    face: '+x', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('dock_side_hazard_r', padMesh, matHazardDecal, [L.padL * 0.42, L.padH * 0.58], {
    face: '-x', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- 3. Rear Charging & Telemetry Pylon ---
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonPedH + 0.04 * S, L.pylonD, 0.032 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.92
  }));
  const pedMesh = markNamedPart(makeMesh('pylon_pedestal', pedGeo, matHull));
  pedMesh.position.set(0, L.padH + L.pylonPedH * 0.5 - 0.015 * S, L.pylonZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.05 * S, 0.075 * S, L.pylonD + 0.05 * S, 0.016 * S, 2, 2.4));
  const collarMesh = makeMesh('pylon_waist_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.pylonMidY, L.pylonZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const headProfile = [
    [-L.pylonD * 0.5, 0],
    [L.pylonD * 0.52, 0],
    [L.pylonD * 0.62, L.pylonHeadH * 0.48],
    [L.pylonD * 0.46, L.pylonHeadH],
    [-L.pylonD * 0.44, L.pylonHeadH],
    [-L.pylonD * 0.54, L.pylonHeadH * 0.42]
  ];
  const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headProfile, L.pylonW * 0.96, 0.022 * S, {
    axis: 'x', cornerRadius: 0.026 * S, bevelSegments: 2
  }));
  const headMesh = markNamedPart(makeMesh('pylon_head', headGeo, matHull));
  headMesh.position.set(0, L.pylonMidY - 0.015 * S, L.pylonZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const screenFrameW = L.pylonW * 0.72;
  const screenFrameH = L.pylonHeadH * 0.66;
  const screenFrameD = 0.07 * S;
  const screenFrameGeo = makeRecessedPanel(screenFrameW, screenFrameH, screenFrameD, 0.036 * S, 0.032 * S, 0.010 * S, { face: '+z' });
  const screenFrame = markNamedPart(makeMesh('pylon_screen_bezel', screenFrameGeo, matTrim));
  screenFrame.position.set(0, L.pylonMidY + L.pylonHeadH * 0.48, L.pylonZ + L.pylonD * 0.54);
  animGroup.add(screenFrame);
  screenFrameGeo.dispose();

  mountSurfaceDecal('pylon_screen_decal', screenFrame, matScreenDecal, [screenFrameW - 0.08 * S, screenFrameH - 0.08 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.026 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenFrameW - 0.072 * S, screenFrameH - 0.072 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const screenGlass = makeMesh('pylon_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.pylonMidY + L.pylonHeadH * 0.48, L.pylonZ + L.pylonD * 0.54 + screenFrameD * 0.5 - 0.010 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Top Beacon
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBeacon * 1.45, 0], [L.rBeacon * 1.32, 0.042 * S], [L.rBeacon * 1.05, 0.056 * S], [0, 0.056 * S]
  ], 16));
  const beaconBase = makeMesh('pylon_beacon_base', beaconBaseGeo, matTrim);
  beaconBase.position.set(0, L.pylonTopY - 0.018 * S, L.pylonZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.58, 0], [L.rBeacon * 0.62, 0.075 * S], [L.rBeacon * 0.40, 0.11 * S], [0, 0.115 * S]
  ], 14);
  const beaconCore = makeMesh('pylon_beacon_core', beaconCoreGeo, matEmissive, false);
  beaconCore.position.set(0, L.pylonTopY + 0.030 * S, L.pylonZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.98, 0], [L.rBeacon * 0.95, 0.08 * S], [L.rBeacon * 0.68, 0.135 * S], [0, 0.155 * S]
  ], 16);
  const beaconDome = makeMesh('pylon_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, L.pylonTopY + 0.032 * S, L.pylonZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // --- 4. Back-3/4 Polish & Hero Asymmetry (Rear Radiator, Conduit, Comms Antenna & Charging Cable) ---
  const rearVentW = L.pylonW * 0.66;
  const rearVentH = L.pylonPedH * 0.54;
  const rearVentGeo = makeRecessedPanel(rearVentW, rearVentH, 0.055 * S, 0.032 * S, 0.030 * S, 0.008 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('pylon_rear_radiator', rearVentGeo, matTrim));
  rearVent.position.set(0, L.padH + L.pylonPedH * 0.54, L.pylonZ - L.pylonD * 0.5 - 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearVentW - 0.075 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`pylon_rear_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, L.padH + L.pylonPedH * 0.36 + i * 0.095 * S, L.pylonZ - L.pylonD * 0.5 - 0.018 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.18 * S, 0.018 * S, 2, 2.4));
  const junctionBox = makeMesh('dock_power_junction', junctionGeo, matTrim);
  junctionBox.position.set(-0.20 * S, L.padH + 0.065 * S, L.pylonZ - L.pylonD * 0.5 - 0.08 * S);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-0.18 * S, L.padH + 0.12 * S, L.pylonZ - L.pylonD * 0.5 - 0.07 * S],
    [-0.22 * S, L.padH + 0.36 * S, L.pylonZ - L.pylonD * 0.5 - 0.14 * S],
    [-0.16 * S, L.padH + 0.62 * S, L.pylonZ - L.pylonD * 0.5 - 0.09 * S],
    [-0.14 * S, L.padH + 0.68 * S, L.pylonZ - L.pylonD * 0.5 + 0.03 * S]
  ], 0.028 * S, 16, 10);
  const conduitMesh = makeMesh('pylon_power_conduit', conduitGeo, matMetal);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // Asymmetric +X Comms Antenna Mast
  const antBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.18 * S, 0.11 * S, 0.014 * S, 2, 2.4));
  const antBase = makeMesh('pylon_antenna_mount', antBaseGeo, matTrim);
  antBase.position.set(L.pylonW * 0.5 + 0.025 * S, L.pylonMidY + L.pylonHeadH * 0.58, L.pylonZ - 0.04 * S);
  animGroup.add(antBase);
  antBaseGeo.dispose();

  const antMastGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.016 * S, 0.36 * S], [0.008 * S, 0.68 * S], [0, 0.70 * S]
  ], 10);
  const antMast = makeMesh('pylon_antenna_mast', antMastGeo, matMetal);
  antMast.position.set(L.pylonW * 0.5 + 0.042 * S, L.pylonMidY + L.pylonHeadH * 0.64, L.pylonZ - 0.04 * S);
  animGroup.add(antMast);
  antMastGeo.dispose();

  const antTipGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  const antTip = makeMesh('pylon_antenna_tip', antTipGeo, matEmissive, false);
  antTip.position.set(L.pylonW * 0.5 + 0.042 * S, L.pylonMidY + L.pylonHeadH * 0.64 + 0.70 * S, L.pylonZ - 0.04 * S);
  animGroup.add(antTip);
  antTipGeo.dispose();

  // Asymmetric -X Side Charging Cable Holster & Loop
  const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.22 * S, 0.14 * S, 0.016 * S, 2, 2.4));
  const holster = makeMesh('pylon_cable_holster', holsterGeo, matWarn);
  holster.position.set(-L.pylonW * 0.5 - 0.028 * S, L.padH + L.pylonPedH * 0.66, L.pylonZ + 0.02 * S);
  animGroup.add(holster);
  holsterGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-L.pylonW * 0.5 - 0.03 * S, L.padH + L.pylonPedH * 0.58, L.pylonZ + 0.03 * S],
    [-L.pylonW * 0.5 - 0.13 * S, L.padH + L.pylonPedH * 0.32, L.pylonZ + 0.08 * S],
    [-L.pylonW * 0.5 - 0.09 * S, L.padH + L.pylonPedH * 0.18, L.pylonZ - 0.04 * S],
    [-L.pylonW * 0.5 + 0.02 * S, L.padH + L.pylonPedH * 0.36, L.pylonZ - 0.03 * S]
  ], 0.022 * S, 18, 10);
  const cableMesh = makeMesh('pylon_charging_cable', cableGeo, matTrim);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // --- 5. Hinged Coupler Service Hatch (lid_pivot at Z <= 0, opens around -X) ---
  const couplerBayGeo = makeRecessedPanel(L.couplerW, L.couplerH, 0.075 * S, 0.032 * S, 0.052 * S, 0.010 * S, { face: '+z' });
  const couplerBay = markNamedPart(makeMesh('pylon_coupler_bay', couplerBayGeo, matTrim));
  couplerBay.position.set(0, L.couplerCenterY, L.pylonFrontZ + 0.010 * S);
  animGroup.add(couplerBay);
  couplerBayGeo.dispose();

  const couplerPlugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.055 * S, 0], [0.052 * S, 0.038 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]
  ], 14));
  const couplerPlug = makeMesh('pylon_coupler_plug', couplerPlugGeo, matBrass);
  couplerPlug.rotation.x = Math.PI * 0.5;
  couplerPlug.position.set(0, L.couplerCenterY, L.pylonFrontZ - 0.008 * S);
  animGroup.add(couplerPlug);
  couplerPlugGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.couplerTopY, L.pylonFrontZ + 0.048 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.couplerW - 0.02 * S, L.couplerH - 0.015 * S, 0.028 * S, 0.008 * S, 2, 2.4));
  const hatchMesh = markNamedPart(makeMesh('pylon_coupler_hatch', hatchGeo, matWarn));
  hatchMesh.position.set(0, -L.couplerH * 0.5 + 0.006 * S, 0.014 * S);
  lidOffset.add(hatchMesh);
  hatchGeo.dispose();

  const hatchHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const hatchHandle = makeMesh('pylon_hatch_handle', hatchHandleGeo, matMetal);
  hatchHandle.position.set(0, -L.couplerH + 0.048 * S, 0.032 * S);
  lidOffset.add(hatchHandle);
  hatchHandleGeo.dispose();

  // --- 6. Articulated Twin Magnetic Docking Clamps (clamp_l_pivot, clamp_r_pivot) ---
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.07 * S], [0.056 * S, -0.07 * S], [0.062 * S, -0.05 * S],
    [0.062 * S, 0.05 * S], [0.056 * S, 0.07 * S], [0, 0.07 * S]
  ], 14));
  const clampPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.14 * S, 0.22 * S, 0.012 * S, 2, 2.4));
  const clampPipGeo = makeRoundedBox(0.026 * S, 0.068 * S, 0.095 * S, 0.006 * S, 1, 2.2);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const pivotName = `clamp_${side}_pivot`;
    const clampPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * L.clampX, L.padH - 0.012 * S, L.clampZ], {
      role: 'dock_clamp',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: sx > 0 ? [-55, 10] : [-10, 55] },
      defaultOpenRatio: openAmount
    }));
    const clampOffset = makeOffsetGroup(clampPivot, `clamp_${side}_offset`, {
      rot: [0, 0, sx > 0 ? -openAmount * 0.78 : openAmount * 0.78]
    });

    const knuckle = makeMesh(`dock_clamp_knuckle_${side}`, knuckleGeo, matTrim);
    knuckle.rotation.x = Math.PI * 0.5;
    clampPivot.add(knuckle);

    const armPts = sx > 0
      ? [[0.03 * S, 0], [0.08 * S, 0.16 * S], [0.04 * S, 0.38 * S], [-0.12 * S, 0.46 * S], [-0.15 * S, 0.38 * S], [-0.04 * S, 0.30 * S], [-0.03 * S, 0]]
      : [[-0.03 * S, 0], [-0.08 * S, 0.16 * S], [-0.04 * S, 0.38 * S], [0.12 * S, 0.46 * S], [0.15 * S, 0.38 * S], [0.04 * S, 0.30 * S], [0.03 * S, 0]];
    const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.18 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const armMesh = markNamedPart(makeMesh(`dock_clamp_arm_${side}`, armGeo, matMetal));
    clampOffset.add(armMesh);
    armGeo.dispose();

    const pad = makeMesh(`dock_clamp_pad_${side}`, clampPadGeo, matTrim);
    pad.position.set(-sx * 0.145 * S, 0.39 * S, 0);
    clampOffset.add(pad);

    const pip = makeMesh(`dock_clamp_pip_${side}`, clampPipGeo, matEmissive, false);
    pip.position.set(sx * 0.078 * S, 0.24 * S, 0);
    clampOffset.add(pip);
  }
  knuckleGeo.dispose();
  clampPadGeo.dispose();
  clampPipGeo.dispose();

  // --- 7. Optional Cantilevered Weather & Solar Canopy (Structure Knob) ---
  if (hasOverheadCanopy) {
    const canopyPostX = L.pylonW * 0.5 - 0.06 * S;
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `canopy_post_${side}`,
        [sx * canopyPostX, L.pylonMidY + 0.06 * S, L.pylonZ - 0.06 * S],
        [sx * (L.canopyW * 0.38), L.canopyY, L.pylonZ + 0.04 * S],
        [0.042 * S, 0.034 * S],
        matMetal,
        { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
      );
      makeStrutBetween(
        `canopy_brace_${side}`,
        [sx * canopyPostX, L.pylonTopY - 0.14 * S, L.pylonZ + 0.08 * S],
        [sx * (L.canopyW * 0.38), L.canopyY - 0.02 * S, L.canopyZ + L.canopyL * 0.24],
        0.024 * S,
        matTrim,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const roofProfile = [
      [-L.canopyL * 0.42, 0.02 * S],
      [L.canopyL * 0.58, -0.05 * S],
      [L.canopyL * 0.54, 0.05 * S],
      [-L.canopyL * 0.36, 0.14 * S],
      [-L.canopyL * 0.46, 0.08 * S]
    ];
    const roofGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(roofProfile, L.canopyW, 0.018 * S, {
      axis: 'x', cornerRadius: 0.020 * S, bevelSegments: 2
    }));
    const roofMesh = markNamedPart(makeMesh('dock_canopy_roof', roofGeo, matHull));
    roofMesh.position.set(0, L.canopyY, L.canopyZ);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const solarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW * 0.40, 0.022 * S, L.canopyL * 0.68, 0.008 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const solar = makeMesh(`dock_solar_panel_${sx > 0 ? 'l' : 'r'}`, solarGeo, matTrim);
      solar.position.set(sx * L.canopyW * 0.24, L.canopyY + 0.095 * S, L.canopyZ + 0.06 * S);
      solar.rotation.x = 0.095;
      animGroup.add(solar);
    }
    solarGeo.dispose();

    const underBarGeo = makeRoundedBox(L.canopyW * 0.68, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.2);
    const underBar = makeMesh('dock_canopy_lightbar', underBarGeo, matEmissive, false);
    underBar.position.set(0, L.canopyY - 0.036 * S, L.canopyZ + L.canopyL * 0.32);
    animGroup.add(underBar);
    underBarGeo.dispose();

    mountSurfaceDecal('dock_canopy_baynum', roofMesh, matBayNumDecal, [0.42 * S, 0.32 * S], {
      face: '+y', offsetUV: [0, -0.06 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });
  }

  // --- 8. Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.bayFloorY + 0.04 * S, L.bayCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.couplerCenterY, L.pylonFrontZ + 0.03 * S], [0, 0, 0], {
    accepts: ['pickup', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.pylonTopY + 0.16 * S, L.pylonZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addCollider({
    name: 'col_dock_pad',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.padH * 0.5, L.rampL * 0.25],
    halfExtents: [L.padW * 0.5, L.padH * 0.5, (L.padL + L.rampL) * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_dock_pylon',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.padH + (L.pylonPedH + L.pylonHeadH) * 0.5, L.pylonZ],
    halfExtents: [L.pylonW * 0.55, (L.pylonPedH + L.pylonHeadH) * 0.5, L.pylonD * 0.65],
    layer: 'prop'
  });
  if (hasOverheadCanopy) {
    addCollider({
      name: 'col_dock_canopy',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.canopyY + 0.04 * S, L.canopyZ + 0.08 * S],
      halfExtents: [L.canopyW * 0.5, 0.09 * S, L.canopyL * 0.52],
      layer: 'architecture'
    });
  }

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