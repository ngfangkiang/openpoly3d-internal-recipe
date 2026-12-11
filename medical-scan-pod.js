// Asset: medical_scan_pod | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Clinical Lab Pro Stylized Medical Scan Pod

export const meta = {
  id: 'medical_scan_pod',
  name: 'Medical Scan Pod',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'medical_scanner',
    'openable_canopy',
    'sliding_bed',
    'diagnostic_terminal',
    'customizable_colorway'
  ],
  sceneTags: ['hospital', 'clinic', 'medical', 'scanner', 'pod', 'diagnostic', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Patient reclining surface on the sliding diagnostic bed cushion',
    interior_socket: 'Inside the diagnostic scan chamber above the patient cradle',
    tabletop_center: 'Side diagnostic instrument tray for datapads or medical tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'bio_teal', 'trauma_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podLength: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.85,
      max: 2.40,
      step: 0.05
    },
    hasMonitorArm: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Diagnostic Pod',
      values: {
        colorway: 'clinical_white',
        accentColor: '',
        podLength: 2.10,
        hasMonitorArm: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Clinic Scanner',
      values: {
        colorway: 'bio_teal',
        accentColor: '',
        podLength: 1.85,
        hasMonitorArm: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Trauma Bay Open Pod',
      values: {
        colorway: 'trauma_cobalt',
        accentColor: '',
        podLength: 2.40,
        hasMonitorArm: true,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night Telemetry Scan',
      values: {
        colorway: 'trauma_cobalt',
        accentColor: '#00E5FF',
        podLength: 2.15,
        hasMonitorArm: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bio-Teal Open Cradle',
      values: {
        colorway: 'bio_teal',
        accentColor: '#FF9E2C',
        podLength: 2.25,
        hasMonitorArm: false,
        openAmount: 0.5,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'medical_monitor_cart',
    'hospital_iv_stand',
    'clinic_medicine_cabinet',
    'diagnostic_wall_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'bio_teal', 'trauma_cobalt'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podLength = clamp(options.podLength, 1.85, 2.40, 2.10);
  const hasMonitorArm = options.hasMonitorArm !== undefined ? Boolean(options.hasMonitorArm) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, podLength, hasMonitorArm, openAmount, nightMode, scale: S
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
    clinical_white: {
      shell: '#EEF3F7', trim: '#465260', cushion: '#3B7EA1',
      steel: '#B8C4D0', rubber: '#2C3138', glass: '#9CE3F8', glow: '#00E5FF'
    },
    bio_teal: {
      shell: '#DDEEEB', trim: '#2E5956', cushion: '#2B6E68',
      steel: '#B6C7C6', rubber: '#263030', glass: '#9FF2E8', glow: '#38F2AF'
    },
    trauma_cobalt: {
      shell: '#DCE4EE', trim: '#2A3F5F', cushion: '#324B70',
      steel: '#BCC6D4', rubber: '#252A34', glass: '#98D4F8', glow: '#3B9EFF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const podL = podLength * S;
  const podW = 1.02 * S;
  const footH = 0.048 * S;
  const plinthH = 0.34 * S;
  const deckH = 0.095 * S;
  const chassisTopY = footH + plinthH + deckH;
  const gantryD = 0.56 * S;
  const gantryW = podW + 0.14 * S;
  const gantryArchH = 0.88 * S;
  const gantryZ = -podL * 0.5 + gantryD * 0.5 + 0.04 * S;
  const gantryFrontZ = gantryZ + gantryD * 0.5;
  const bedW = podW - 0.18 * S;
  const bedL = podL - 0.30 * S;
  const bedRailY = chassisTopY - 0.02 * S;
  const bedBaseZ = 0.04 * S;
  const bedStroke = 0.54 * S;
  const mattressTopLocalY = 0.095 * S;
  const lidW = podW - 0.06 * S;
  const lidL = podL - gantryD - 0.12 * S;
  const lidH = 0.13 * S;
  const lidArchH = 0.24 * S;
  const lidHingeY = chassisTopY + 0.02 * S;
  const lidHingeZ = gantryFrontZ + 0.015 * S;
  const trayX = podW * 0.5 + 0.22 * S;
  const trayY = 0.78 * S;
  const trayZ = 0.18 * S;

  const L = strictLayout({
    S, podL, podW, footH, plinthH, deckH, chassisTopY,
    gantryD, gantryW, gantryArchH, gantryZ, gantryFrontZ,
    bedW, bedL, bedRailY, bedBaseZ, bedStroke, mattressTopLocalY,
    lidW, lidL, lidH, lidArchH, lidHingeY, lidHingeZ,
    trayX, trayY, trayZ, hasMonitorArm
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matShell = makeMat('mat_pod_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.12
  });
  const matCushion = makeMat('mat_pod_cushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_pod_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_pod_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_pod_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#25313E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7ED6F5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(22, 24, 14, h - 48);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MED-SCAN MK IV', 48, 58, w - 68);
    ctx2d.fillStyle = '#9BC8DE';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CLINICAL DIAGNOSTIC UNIT 04', 48, 92, w - 68);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18, transparent: false });

  const matScreenDecal = makeCanvasDecal('mat_pod_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#183C58';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('VITALS // SCAN READY', 20, 38, w - 40);
    ctx2d.strokeStyle = '#38F2AF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(20, 130);
    ctx2d.lineTo(95, 130);
    ctx2d.lineTo(120, 96);
    ctx2d.lineTo(145, 168);
    ctx2d.lineTo(175, 70);
    ctx2d.lineTo(205, 152);
    ctx2d.lineTo(235, 130);
    ctx2d.lineTo(340, 130);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('72 BPM', 360, 110, 132);
    ctx2d.fillStyle = '#38F2AF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('O2 99%', 360, 156, 132);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TEMP 36.8C  |  SYNC OK', 20, 224, w - 40);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pod_shell) matByName.mat_pod_shell.color.set(p.shell);
    if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
    if (matByName.mat_pod_cushion) matByName.mat_pod_cushion.color.set(p.cushion);
    if (matByName.mat_pod_steel) matByName.mat_pod_steel.color.set(p.steel);
    if (matByName.mat_pod_rubber) matByName.mat_pod_rubber.color.set(p.rubber);
    if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
    if (matByName.mat_pod_glow) {
      matByName.mat_pod_glow.color.set(g);
      setDayEmissive(matByName.mat_pod_glow, g, 0.28);
      setNightEmissive(matByName.mat_pod_glow, g, 1.45);
    }
    if (matByName.mat_pod_screen_decal) {
      setDayEmissive(matByName.mat_pod_screen_decal, g, 0.35);
      setNightEmissive(matByName.mat_pod_screen_decal, g, 0.95);
    }
  });

  // 1. Plinth base, leveling feet & recessed upper deck
  const footGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.064 * S, L.footH * 0.65], [0.048 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`pod_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.podW * 0.5 - 0.14 * S), 0, sz * (L.podL * 0.5 - 0.18 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.podW * 0.90, L.plinthH, L.podL * 0.94, 0.045 * S, {
    segments: 2, smoothness: smooth, taper: 1.04, taperAnchor: 'bottom'
  });
  const plinthMesh = markNamedPart(makeMesh('pod_plinth_base', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const underGlowGeo = makeRoundedBox(L.podW * 0.86, 0.018 * S, L.podL * 0.88, 0.006 * S, 1, 2.4);
  const underGlow = makeMesh('pod_underglow_strip', underGlowGeo, matGlow, false);
  underGlow.position.set(0, L.footH + 0.032 * S, 0);
  animGroup.add(underGlow);
  underGlowGeo.dispose();

  const deckGeo = makeRecessedPanel(L.podW, L.deckH, L.podL, 0.075 * S, L.deckH * 0.62, 0.020 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('pod_chassis_deck', deckGeo, matShell));
  deckMesh.position.set(0, L.footH + L.plinthH + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Side recessed service bays & stainless latches
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bayGeo = makeRecessedPanel(0.055 * S, L.plinthH * 0.58, L.podL * 0.44, 0.022 * S, 0.022 * S, 0.008 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const bay = makeMesh(`pod_side_bay_${tag}`, bayGeo, matShell);
    bay.position.set(sgn * (L.podW * 0.46), L.footH + L.plinthH * 0.54, 0.08 * S);
    animGroup.add(bay);
    bayGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.095 * S, 0.005 * S, 1, 2.6));
    const latch = makeMesh(`pod_side_latch_${tag}`, latchGeo, matSteel);
    latch.position.set(sgn * (L.podW * 0.488), L.footH + L.plinthH * 0.54, 0.08 * S);
    animGroup.add(latch);
    latchGeo.dispose();
  }

  // Front plinth plaque frame + decal
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.17 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  const plaqueFrame = markNamedPart(makeMesh('pod_front_plaque_frame', plaqueFrameGeo, matSteel));
  mountOnBounds(plaqueFrame, plinthMesh, '+z', 0.006 * S, [0, 0.02 * S, 0], animGroup);
  plaqueFrameGeo.dispose();
  mountSurfaceDecal('pod_front_plaque', plaqueFrame, matPlaqueDecal, [0.31 * S, 0.145 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Rear Diagnostic Gantry Arch (-Z Head End)
  const archHalfW = L.gantryW * 0.5;
  const boreR = L.podW * 0.39;
  const boreCenterY = L.gantryArchH * 0.44;
  const archPts = [
    [-archHalfW, 0],
    [-archHalfW + 0.02 * S, L.gantryArchH * 0.62],
    [-archHalfW * 0.72, L.gantryArchH * 0.94],
    [-archHalfW * 0.30, L.gantryArchH],
    [archHalfW * 0.30, L.gantryArchH],
    [archHalfW * 0.72, L.gantryArchH * 0.94],
    [archHalfW - 0.02 * S, L.gantryArchH * 0.62],
    [archHalfW, 0],
    [boreR, 0],
    [boreR, boreCenterY],
    [boreR * 0.707, boreCenterY + boreR * 0.707],
    [0, boreCenterY + boreR],
    [-boreR * 0.707, boreCenterY + boreR * 0.707],
    [-boreR, boreCenterY],
    [-boreR, 0]
  ];
  const gantryGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.gantryD, 0.026 * S, {
    axis: 'z', cornerRadius: 0.032 * S, bevelSegments: 2
  }));
  const gantryMesh = markNamedPart(makeMesh('pod_gantry_arch', gantryGeo, matShell));
  gantryMesh.position.set(0, L.chassisTopY - 0.02 * S, L.gantryZ);
  animGroup.add(gantryMesh);
  gantryGeo.dispose();

  // Inner diagnostic scan ring & top emitter crown
  const ringPts = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI;
    ringPts.push([Math.cos(a) * (boreR - 0.015 * S), Math.sin(a) * (boreR - 0.015 * S), 0]);
  }
  const scanRingGeo = makeTaperedTube(ringPts, 0.018 * S, 20, 8, { profile: 'round' });
  const scanRing = markNamedPart(makeMesh('pod_scan_emitter_ring', scanRingGeo, matGlow, false));
  scanRing.position.set(0, L.chassisTopY - 0.02 * S + boreCenterY, L.gantryZ + 0.06 * S);
  animGroup.add(scanRing);
  scanRingGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryW * 0.44, 0.065 * S, L.gantryD * 0.72, 0.016 * S, 2, 2.4));
  const crownCap = makeMesh('pod_gantry_crown', crownCapGeo, matTrim);
  crownCap.position.set(0, L.chassisTopY - 0.02 * S + L.gantryArchH + 0.022 * S, L.gantryZ);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  const beaconGeo = makeRoundedBox(L.gantryW * 0.24, 0.022 * S, 0.036 * S, 0.008 * S, 1, 2.4);
  const beacon = makeMesh('pod_status_beacon', beaconGeo, matGlow, false);
  beacon.position.set(0, L.chassisTopY - 0.02 * S + L.gantryArchH + 0.046 * S, L.gantryZ + L.gantryD * 0.26);
  animGroup.add(beacon);
  beaconGeo.dispose();

  // Rear (-Z) Back-3/4 Polish: recessed service panel, cooling louvers & twin braided conduits
  const rearPanelGeo = makeRecessedPanel(L.gantryW * 0.56, L.gantryArchH * 0.46, 0.06 * S, 0.028 * S, 0.028 * S, 0.010 * S, {
    upAxis: '-z'
  });
  const rearPanel = markNamedPart(makeMesh('pod_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.chassisTopY + L.gantryArchH * 0.54, L.gantryZ - L.gantryD * 0.5 - 0.012 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.gantryW * 0.42, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`pod_rear_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.chassisTopY + L.gantryArchH * (0.42 + i * 0.085), L.gantryZ - L.gantryD * 0.5 - 0.028 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hosePts = [
      [sgn * L.gantryW * 0.34, L.chassisTopY + L.gantryArchH * 0.32, L.gantryZ - L.gantryD * 0.5 + 0.02 * S],
      [sgn * L.gantryW * 0.38, L.chassisTopY + L.gantryArchH * 0.16, L.gantryZ - L.gantryD * 0.5 - 0.08 * S],
      [sgn * L.podW * 0.34, L.footH + L.plinthH * 0.65, -L.podL * 0.47 - 0.05 * S],
      [sgn * L.podW * 0.30, L.footH + L.plinthH * 0.42, -L.podL * 0.45 + 0.02 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.022 * S, 16, 8, { profile: 'round' });
    const hose = makeMesh(`pod_rear_conduit_${tag}`, hoseGeo, matRubber);
    animGroup.add(hose);
    hoseGeo.dispose();
  }

  // 3. Prismatic Sliding Patient Bed (tray_slide_bed_pivot -> bed_slide_offset)
  const bedPivot = markNamedPart(mountPivotAtLocal('tray_slide_bed_pivot', animGroup, [0, L.bedRailY, L.bedBaseZ], {
    role: 'bed_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.bedStroke] },
    defaultOpenRatio: openAmount
  }));
  const bedOffset = makeOffsetGroup(bedPivot, 'bed_slide_offset', { pos: [0, 0, openAmount * L.bedStroke] });

  const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, 0.048 * S, L.bedL, 0.014 * S, 2, 2.4));
  const carriage = markNamedPart(makeMesh('pod_bed_carriage', carriageGeo, matSteel));
  carriage.position.set(0, 0.024 * S, 0);
  bedOffset.add(carriage);
  carriageGeo.dispose();

  const mattressGeo = makeRoundedBox(L.bedW - 0.05 * S, 0.062 * S, L.bedL * 0.68, 0.026 * S, 2, 2.2);
  const mattress = markNamedPart(makeMesh('pod_mattress_main', mattressGeo, matCushion));
  mattress.position.set(0, 0.068 * S, 0.02 * S);
  bedOffset.add(mattress);
  mattressGeo.dispose();

  const pillowGeo = makeRoundedBox(L.bedW * 0.56, 0.072 * S, 0.24 * S, 0.030 * S, 2, 2.15);
  const pillow = makeMesh('pod_head_pillow', pillowGeo, matCushion);
  pillow.position.set(0, 0.078 * S, -L.bedL * 0.38);
  bedOffset.add(pillow);
  pillowGeo.dispose();

  const bolsterGeo = makeRoundedBox(L.bedW * 0.78, 0.058 * S, 0.22 * S, 0.026 * S, 2, 2.2);
  const bolster = makeMesh('pod_foot_bolster', bolsterGeo, matCushion);
  bolster.position.set(0, 0.068 * S, L.bedL * 0.39);
  bedOffset.add(bolster);
  bolsterGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const railPts = [
      [sgn * (L.bedW * 0.5 - 0.015 * S), 0.04 * S, -L.bedL * 0.24],
      [sgn * (L.bedW * 0.5 + 0.012 * S), 0.135 * S, -L.bedL * 0.20],
      [sgn * (L.bedW * 0.5 + 0.012 * S), 0.135 * S, L.bedL * 0.22],
      [sgn * (L.bedW * 0.5 - 0.015 * S), 0.04 * S, L.bedL * 0.26]
    ];
    const railGeo = makeTaperedTube(railPts, 0.012 * S, 14, 8, { profile: 'round' });
    const rail = makeMesh(`pod_bed_guard_rail_${tag}`, railGeo, matSteel);
    bedOffset.add(rail);
    railGeo.dispose();
  }

  const footHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.42, 0.026 * S, 0.032 * S, 0.009 * S, 1, 2.5));
  const footHandle = makeMesh('pod_bed_pull_handle', footHandleGeo, matTrim);
  footHandle.position.set(0, 0.028 * S, L.bedL * 0.5 + 0.022 * S);
  bedOffset.add(footHandle);
  footHandleGeo.dispose();

  // 4. Articulated Hinged Translucent Scan Canopy (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-68, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.05 * S], [0.028 * S, -0.05 * S], [0.028 * S, 0.05 * S], [0, 0.05 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`pod_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sgn * (L.lidW * 0.36), L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const canopyGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.94, L.lidH, L.lidL, L.lidL * 0.94, L.lidArchH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const canopyMesh = markNamedPart(makeMesh('pod_canopy_glass', canopyGeo, matGlass, false));
  canopyMesh.position.set(0, L.lidH * 0.5, L.lidL * 0.5);
  lidOffset.add(canopyMesh);
  canopyGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(L.lidW + 0.028 * S, L.lidW * 0.94 + 0.028 * S, L.lidH + 0.016 * S, 0.068 * S, 0.068 * S, L.lidArchH + 0.018 * S, {
    hollow: true, wallThickness: 0.026 * S
  }));
  for (const [rIdx, rz] of [[1, 0.05 * S], [2, L.lidL * 0.52], [3, L.lidL - 0.05 * S]]) {
    const rib = makeMesh(`pod_canopy_rib_${rIdx}`, ribGeo, matTrim);
    rib.position.set(0, L.lidH * 0.5, rz);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const canopyStripGeo = makeRoundedBox(L.lidW * 0.36, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  const canopyStrip = makeMesh('pod_canopy_status_bar', canopyStripGeo, matGlow, false);
  canopyStrip.position.set(0, L.lidH + L.lidArchH + 0.016 * S, L.lidL * 0.52);
  lidOffset.add(canopyStrip);
  canopyStripGeo.dispose();

  const canopyHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const canopyHandle = makeMesh('pod_canopy_handle', canopyHandleGeo, matSteel);
  canopyHandle.position.set(0, 0.05 * S, L.lidL + 0.024 * S);
  lidOffset.add(canopyHandle);
  canopyHandleGeo.dispose();

  // 5. Side Diagnostic Utility Tray & Optional Articulated Monitor Arm (Hero Asymmetry)
  const stanchionBase = makeMesh('pod_tray_mount_flange', makeRoundedBox(0.06 * S, 0.14 * S, 0.16 * S, 0.012 * S, 1, 2.5), matTrim);
  stanchionBase.position.set(L.podW * 0.45, L.footH + L.plinthH * 0.72, L.trayZ);
  animGroup.add(stanchionBase);

  makeStrutBetween(
    'pod_tray_stanchion',
    [L.podW * 0.46, L.footH + L.plinthH * 0.72, L.trayZ],
    [L.trayX, L.trayY - 0.02 * S, L.trayZ],
    0.024 * S, matSteel, { parent: animGroup, embed: 0.016 * S }
  );

  const trayGeo = makeRecessedPanel(0.30 * S, 0.036 * S, 0.36 * S, 0.018 * S, 0.016 * S, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('pod_side_instrument_tray', trayGeo, matShell));
  trayMesh.position.set(L.trayX, L.trayY - 0.018 * S, L.trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  if (L.hasMonitorArm) {
    const elbowPos = [L.trayX + 0.08 * S, L.trayY + 0.30 * S, L.trayZ - 0.14 * S];
    const screenPos = [L.trayX + 0.02 * S, L.trayY + 0.46 * S, L.trayZ - 0.06 * S];

    makeStrutBetween('pod_monitor_arm_low', [L.trayX, L.trayY - 0.01 * S, L.trayZ - 0.12 * S], elbowPos, 0.018 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('pod_monitor_arm_up', elbowPos, screenPos, 0.016 * S, matSteel, { parent: animGroup, embed: 0.012 * S });

    const rJoint = 0.026 * S;
    const elbowJoint = makeMesh('pod_monitor_elbow_joint', new THREE.SphereGeometry(rJoint, 10, 8), matTrim);
    elbowJoint.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
    animGroup.add(elbowJoint);

    const monitorGroup = markNamedPart(makeOffsetGroup(animGroup, 'pod_monitor_head', {
      pos: screenPos, rot: [-0.14, -0.32, 0]
    }));
    const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.28 * S, 0.044 * S, 0.024 * S, 0.014 * S, 0.010 * S, { upAxis: '+z' }));
    const bezelMesh = markNamedPart(makeMesh('pod_monitor_bezel', bezelGeo, matTrim));
    monitorGroup.add(bezelMesh);
    bezelGeo.dispose();

    mountSurfaceDecal('pod_monitor_screen', bezelMesh, matScreenDecal, [0.40 * S, 0.22 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S, parent: monitorGroup
    });

    const btnGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    for (let bi = 0; bi < 3; bi++) {
      const btn = makeMesh(`pod_monitor_btn_${bi + 1}`, btnGeo, bi === 0 ? matGlow : matSteel, false);
      btn.position.set((-0.14 + bi * 0.045) * S, -0.126 * S, 0.024 * S);
      monitorGroup.add(btn);
    }
    btnGeo.dispose();
  }

  // 6. Standard Sockets & Colliders
  addSocket('seat_point', bedOffset, [0, L.mattressTopLocalY, 0.02 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.chassisTopY + 0.22 * S, -0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('tabletop_center', animGroup, [L.trayX, L.trayY, L.trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, deckMesh], {
    name: 'col_pod_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(gantryMesh, {
    name: 'col_pod_gantry',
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