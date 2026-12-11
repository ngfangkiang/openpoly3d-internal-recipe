// Asset: hospital_stethoscope | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Dual-head clinical stethoscope with optional digital ECG module & recessed organizer tray.
// Rig: static_diorama + articulated chestpiece_pivot | PBR: clinical_lab_pro roughness ladder.

export const meta = {
  id: 'hospital_stethoscope',
  name: 'Hospital Stethoscope',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['medical_instrument', 'clinical_prop', 'pickup_item', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'stethoscope', 'doctor', 'cardiology', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 32, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for picking up or placing the hospital stethoscope on exam tables or carts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_navy',
      options: ['clinical_navy', 'cardiology_crimson', 'surgical_teal', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeLoopScale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.15,
      step: 0.05
    },
    isDigitalModel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDiagnosticTray: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Digital Cardiology Kit',
      values: { colorway: 'clinical_navy', accentColor: '', tubeLoopScale: 1.0, isDigitalModel: true, hasDiagnosticTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Classic Acoustic Loose',
      values: { colorway: 'surgical_teal', accentColor: '', tubeLoopScale: 0.85, isDigitalModel: false, hasDiagnosticTray: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Chief Surgeon Deluxe',
      values: { colorway: 'cardiology_crimson', accentColor: '', tubeLoopScale: 1.15, isDigitalModel: true, hasDiagnosticTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'ICU Night Shift Telemetry',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', tubeLoopScale: 1.05, isDigitalModel: true, hasDiagnosticTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Tray Set',
      values: { colorway: 'cardiology_crimson', accentColor: '#FF9E2C', tubeLoopScale: 0.95, isDigitalModel: false, hasDiagnosticTray: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_patient_monitor',
    'hospital_medical_cart',
    'hospital_iv_drip_stand',
    'hospital_examination_bed'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_navy', 'cardiology_crimson', 'surgical_teal', 'obsidian_pro'], 'clinical_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeLoopScale = clamp(options.tubeLoopScale, 0.85, 1.15, 1.0);
  const isDigitalModel = options.isDigitalModel !== undefined ? Boolean(options.isDigitalModel) : true;
  const hasDiagnosticTray = options.hasDiagnosticTray !== undefined ? Boolean(options.hasDiagnosticTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeLoopScale, isDigitalModel, hasDiagnosticTray, nightMode, scale: scaleVal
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
    clinical_navy:      { tube: '#234A78', shell: '#F2F6FA', steel: '#C2CDD8', dark: '#2E3540', silicone: '#2B323C', glow: '#00E5FF', badge: '#2F6FD6' },
    cardiology_crimson: { tube: '#9E2A3B', shell: '#F7F5F2', steel: '#CCD4DC', dark: '#363238', silicone: '#332C30', glow: '#FF4D6D', badge: '#C93B4B' },
    surgical_teal:      { tube: '#1F7A72', shell: '#EFF7F6', steel: '#C0CCD4', dark: '#2A383A', silicone: '#263436', glow: '#2EE6A6', badge: '#1F8A70' },
    obsidian_pro:       { tube: '#262B33', shell: '#3B424D', steel: '#9AA6B4', dark: '#1D2128', silicone: '#1C2026', glow: '#00E5FF', badge: '#38BDF8' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_navy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const loopS = S * tubeLoopScale;
  const footH = 0.008 * S;
  const trayH = 0.028 * S;
  const trayRecess = 0.014 * S;
  const trayW = (0.42 + (tubeLoopScale - 0.85) * 0.16) * S;
  const trayD = (0.42 + (tubeLoopScale - 0.85) * 0.18) * S;
  const restY = hasDiagnosticTray ? (footH + trayH - trayRecess) : 0;

  const rTube = 0.0088 * S;
  const rEar = 0.0052 * S;
  const rHub = 0.0135 * S;
  const rDiaphragm = 0.044 * S;
  const rWaist = 0.020 * S;
  const rBell = 0.028 * S;
  const rStem = 0.0072 * S;
  const chestH = 0.036 * S;
  const yHubZ = 0.018 * S;
  const chestX = 0.068 * loopS;
  const chestZ = 0.078 * loopS;
  const podX = -0.118 * loopS;
  const podZ = 0.088 * loopS;

  const L = strictLayout({
    S, loopS, footH, trayH, trayRecess, trayW, trayD, restY,
    rTube, rEar, rHub, rDiaphragm, rWaist, rBell, rStem, chestH,
    yHubZ, chestX, chestZ, podX, podZ,
    isDigitalModel, hasDiagnosticTray,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matTubing = makeMat('mat_steth_tubing', 'primary_surface', {
    color: pal.tube, roughness: 0.62, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matShell = makeMat('mat_steth_shell', 'secondary_trim', {
    color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: 'none'
  });
  const matSteel = makeMat('mat_steth_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_steth_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
  });
  const matSilicone = makeMat('mat_steth_silicone', 'secondary_trim', {
    color: pal.silicone, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_steth_glass', 'glass_clear', {
    color: '#AEE8FA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_steth_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_navy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_steth_tubing) matByName.mat_steth_tubing.color.set(p.tube);
    if (matByName.mat_steth_shell) matByName.mat_steth_shell.color.set(p.shell);
    if (matByName.mat_steth_steel) matByName.mat_steth_steel.color.set(p.steel);
    if (matByName.mat_steth_dark) matByName.mat_steth_dark.color.set(p.dark);
    if (matByName.mat_steth_silicone) matByName.mat_steth_silicone.color.set(p.silicone);
    if (matByName.mat_steth_glow) {
      matByName.mat_steth_glow.color.set(gHex);
      setDayEmissive(matByName.mat_steth_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_steth_glow, gHex, 1.45);
    }
    if (matByName.mat_ecg_screen_decal) {
      setDayEmissive(matByName.mat_ecg_screen_decal, gHex, 0.35);
      setNightEmissive(matByName.mat_ecg_screen_decal, gHex, 1.35);
    }
  });

  const upVec = new THREE.Vector3(0, 1, 0);

  if (L.hasDiagnosticTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, L.trayRecess, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('clinical_tray_base', trayGeo, matShell));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.016 * S, L.footH], [0, L.footH]], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSilicone);
        foot.position.set(sx * (L.trayW * 0.5 - 0.036 * S), 0, sz * (L.trayD * 0.5 - 0.036 * S));
        animGroup.add(foot);
      }
      const handlePts = [
        [sx * (L.trayW * 0.5 - 0.010 * S), L.footH + L.trayH * 0.58, -0.055 * S],
        [sx * (L.trayW * 0.5 + 0.014 * S), L.footH + L.trayH * 0.58, -0.042 * S],
        [sx * (L.trayW * 0.5 + 0.014 * S), L.footH + L.trayH * 0.58, 0.042 * S],
        [sx * (L.trayW * 0.5 - 0.010 * S), L.footH + L.trayH * 0.58, 0.055 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.0046 * S, 16, 8);
      const handle = makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matSteel);
      animGroup.add(handle);
      handleGeo.dispose();
    }
    footGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('tray_front_plaque', plaqueGeo, matDarkMetal));
    mountOnBounds(plaqueMesh, trayMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);
    plaqueGeo.dispose();

    const matTrayDecal = makeCanvasDecal('mat_tray_front_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2530';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.badge;
      ctx2d.fillRect(10, 10, 38, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(25, 16, 8, h - 32);
      ctx2d.fillRect(17, h * 0.5 - 4, 24, 8);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CARDIOLOGY · UNIT 04', 60, h * 0.5 + 1, w - 72);
    }, { width: 512, height: 64, roughness: 0.34, metalness: 0.12 });
    mountSurfaceDecal('tray_front_label_decal', plaqueMesh, matTrayDecal, [0.118 * S, 0.014 * S], {
      face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
    });

    const rearPlateGeo = makeRoundedBox(0.11 * S, 0.015 * S, 0.006 * S, 0.002 * S, 1, 2.5);
    const rearPlate = makeMesh('tray_rear_spec_plate', rearPlateGeo, matSteel);
    mountOnBounds(rearPlate, trayMesh, '-z', 0.002 * S, [0, 0, 0], animGroup);
    rearPlateGeo.dispose();
  }

  // ---- Y-Junction Hub & Binaural Headset ----
  const yHubY = L.restY + L.rHub;
  const yHubGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rTube * 1.15, -0.022 * S], [L.rHub, -0.004 * S],
    [L.rHub * 1.08, 0.014 * S], [L.rTube * 1.18, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(14, 10));
  const yHub = markNamedPart(makeMesh('y_junction_hub', yHubGeo, matTubing));
  yHub.rotation.x = Math.PI * 0.5;
  yHub.position.set(0, yHubY, L.yHubZ);
  animGroup.add(yHub);
  yHubGeo.dispose();

  const yRingGeo = new THREE.TorusGeometry(L.rHub * 0.98, 0.0032 * S, 8, lodSeg(16, 10));
  const yRing = makeMesh('y_junction_ring', yRingGeo, matSteel);
  yRing.position.set(0, yHubY, L.yHubZ + 0.012 * S);
  animGroup.add(yRing);
  yRingGeo.dispose();

  const earTipGeo = makeLatheProfile([
    [0, 0], [0.0056 * S, 0], [0.0086 * S, 0.005 * S], [0.0108 * S, 0.012 * S],
    [0.0096 * S, 0.020 * S], [0.0058 * S, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(14, 10));
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.0066 * S, 0], [0.0068 * S, 0.008 * S], [0, 0.008 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const earPts = [
      [sgn * 0.008 * S, yHubY, L.yHubZ - 0.014 * S],
      [sgn * 0.044 * S, yHubY + 0.002 * S, L.yHubZ - 0.036 * S],
      [sgn * 0.088 * S, yHubY + 0.005 * S, L.yHubZ - 0.072 * S],
      [sgn * 0.104 * S, yHubY + 0.008 * S, L.yHubZ - 0.118 * S],
      [sgn * 0.086 * S, yHubY + 0.007 * S, L.yHubZ - 0.156 * S],
      [sgn * 0.056 * S, yHubY + 0.005 * S, L.yHubZ - 0.168 * S],
      [sgn * 0.036 * S, yHubY + 0.004 * S, L.yHubZ - 0.160 * S]
    ];
    const earGeo = makeTaperedTube(earPts, L.rEar, lodSeg(26, 16), lodSeg(10, 8));
    const earTube = markNamedPart(makeMesh(`ear_tube_${tag}`, earGeo, matSteel));
    animGroup.add(earTube);
    earGeo.dispose();

    const springPts = [
      [sgn * 0.005 * S, yHubY + 0.005 * S, L.yHubZ - 0.018 * S],
      [sgn * 0.036 * S, yHubY + 0.007 * S, L.yHubZ - 0.040 * S],
      [sgn * 0.068 * S, yHubY + 0.009 * S, L.yHubZ - 0.068 * S]
    ];
    const springGeo = makeTaperedTube(springPts, 0.0042 * S, 14, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] });
    const springMesh = makeMesh(`tension_spring_${tag}`, springGeo, matSteel);
    animGroup.add(springMesh);
    springGeo.dispose();

    const pPrev = new THREE.Vector3(...earPts[earPts.length - 2]);
    const pEnd = new THREE.Vector3(...earPts[earPts.length - 1]);
    const tipDir = pEnd.clone().sub(pPrev).normalize();
    const tipQuat = new THREE.Quaternion().setFromUnitVectors(upVec, tipDir);

    const ferrule = makeMesh(`eartip_ferrule_${tag}`, ferruleGeo, matDarkMetal);
    ferrule.position.copy(pEnd).addScaledVector(tipDir, -0.004 * S);
    ferrule.quaternion.copy(tipQuat);
    animGroup.add(ferrule);

    const earTip = markNamedPart(makeMesh(`eartip_${tag}`, earTipGeo, matSilicone));
    earTip.position.copy(pEnd).addScaledVector(tipDir, 0.002 * S);
    earTip.quaternion.copy(tipQuat);
    animGroup.add(earTip);
  }
  earTipGeo.dispose();
  ferruleGeo.dispose();

  const springBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const springBridge = makeMesh('tension_bridge', springBridgeGeo, matDarkMetal);
  springBridge.position.set(0, yHubY + 0.006 * S, L.yHubZ - 0.018 * S);
  animGroup.add(springBridge);
  springBridgeGeo.dispose();

  // ---- Main Acoustic PVC Tubing Loop ----
  const stemEntryY = L.restY + L.chestH * 0.52;
  const tubePts = [
    [0, yHubY, L.yHubZ + 0.020 * S],
    [-0.036 * loopS, L.restY + L.rTube, 0.044 * loopS],
    [-0.088 * loopS, L.restY + L.rTube, 0.056 * loopS],
    [L.podX, L.restY + L.rTube * 1.15, L.podZ],
    [-0.106 * loopS, L.restY + L.rTube, 0.134 * loopS],
    [-0.042 * loopS, L.restY + L.rTube, 0.158 * loopS],
    [0.034 * loopS, L.restY + L.rTube, 0.156 * loopS],
    [0.092 * loopS, L.restY + L.rTube * 1.12, 0.132 * loopS],
    [L.chestX + 0.032 * S, L.restY + L.rTube * 1.35, L.chestZ + 0.036 * S],
    [L.chestX + 0.016 * S, stemEntryY, L.chestZ + 0.018 * S]
  ];
  const tubeGeo = makeTaperedTube(tubePts, L.rTube, lodSeg(44, 26), lodSeg(12, 8));
  const mainTube = markNamedPart(makeMesh('acoustic_tubing_main', tubeGeo, matTubing));
  animGroup.add(mainTube);
  tubeGeo.dispose();

  const sleeveGeo = makeLatheProfile([
    [0, 0], [L.rTube * 1.24, 0], [L.rTube * 1.28, 0.007 * S],
    [L.rTube * 1.16, 0.016 * S], [L.rTube * 1.06, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const sleeveYDir = new THREE.Vector3(...tubePts[1]).sub(new THREE.Vector3(...tubePts[0])).normalize();
  const sleeveY = makeMesh('strain_sleeve_y', sleeveGeo, matDarkMetal);
  sleeveY.position.set(0, yHubY, L.yHubZ + 0.018 * S);
  sleeveY.quaternion.setFromUnitVectors(upVec, sleeveYDir);
  animGroup.add(sleeveY);

  const pStemOuter = new THREE.Vector3(...tubePts[tubePts.length - 2]);
  const pStemInner = new THREE.Vector3(...tubePts[tubePts.length - 1]);
  const stemDir = pStemOuter.clone().sub(pStemInner).normalize();
  const sleeveStem = makeMesh('strain_sleeve_stem', sleeveGeo, matDarkMetal);
  sleeveStem.position.copy(pStemInner).addScaledVector(stemDir, 0.006 * S);
  sleeveStem.quaternion.setFromUnitVectors(upVec, stemDir);
  animGroup.add(sleeveStem);
  sleeveGeo.dispose();

  // ---- Asymmetric Clip-On Clinician Name Tag ----
  const tagPos = new THREE.Vector3(...tubePts[5]);
  const tagClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  const tagClip = markNamedPart(makeMesh('name_tag_clip', tagClipGeo, matShell));
  tagClip.position.set(tagPos.x, tagPos.y + 0.003 * S, tagPos.z);
  tagClip.rotation.y = 0.14;
  animGroup.add(tagClip);
  tagClipGeo.dispose();

  const tagPlateGeo = makeRoundedBox(0.036 * S, 0.004 * S, 0.016 * S, 0.0015 * S, 1, 2.4);
  const tagPlate = makeMesh('name_tag_plate', tagPlateGeo, matDarkMetal);
  mountOnBounds(tagPlate, tagClip, '+y', 0.001 * S, [0, 0, 0], animGroup);
  tagPlate.rotation.y = 0.14;
  tagPlateGeo.dispose();

  const matNameDecal = makeCanvasDecal('mat_clinician_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.badge;
    ctx2d.fillRect(0, 0, 56, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(22, 16, 12, h - 32);
    ctx2d.fillRect(10, h * 0.5 - 6, 36, 12);
    ctx2d.fillStyle = '#1E2530';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DR. LIN · MD', 68, h * 0.5 + 2, w - 78);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.04 });
  mountSurfaceDecal('name_tag_decal', tagPlate, matNameDecal, [0.032 * S, 0.013 * S], {
    face: '+y', surfaceOffset: 0.002 * S, parent: animGroup
  });

  // ---- Articulated Dual-Head Chestpiece ----
  const chestPivot = markNamedPart(mountPivotAtLocal('chestpiece_pivot', animGroup, [L.chestX, L.restY, L.chestZ], {
    role: 'chestpiece_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const chestBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rDiaphragm * 0.96, 0],
    [L.rDiaphragm, 0.004 * S],
    [L.rDiaphragm, 0.013 * S],
    [L.rDiaphragm * 0.72, 0.018 * S],
    [L.rWaist, 0.020 * S],
    [L.rWaist, 0.025 * S],
    [L.rBell * 0.92, 0.031 * S],
    [L.rBell, L.chestH - 0.002 * S],
    [L.rBell * 0.86, L.chestH],
    [0, L.chestH]
  ], lodSeg(24, 16));
  const chestBody = markNamedPart(makeMesh('chestpiece_body', chestBodyGeo, matSteel));
  chestPivot.add(chestBody);
  chestBodyGeo.dispose();

  const rimBotGeo = new THREE.TorusGeometry(L.rDiaphragm * 0.99, 0.0042 * S, 10, lodSeg(24, 16));
  const rimBot = makeMesh('chestpiece_chill_rim_bot', rimBotGeo, matSilicone);
  rimBot.rotation.x = Math.PI * 0.5;
  rimBot.position.set(0, 0.005 * S, 0);
  chestPivot.add(rimBot);
  rimBotGeo.dispose();

  const rimTopGeo = new THREE.TorusGeometry(L.rBell * 0.98, 0.0036 * S, 10, lodSeg(20, 14));
  const rimTop = makeMesh('chestpiece_chill_rim_top', rimTopGeo, matSilicone);
  rimTop.rotation.x = Math.PI * 0.5;
  rimTop.position.set(0, L.chestH - 0.001 * S, 0);
  chestPivot.add(rimTop);
  rimTopGeo.dispose();

  const bellRecessGeo = makeLatheProfile([
    [0, 0], [L.rBell * 0.76, 0], [L.rBell * 0.76, 0.003 * S], [0, 0.003 * S]
  ], lodSeg(18, 12));
  const bellRecess = makeMesh('chestpiece_bell_recess', bellRecessGeo, matDarkMetal);
  bellRecess.position.set(0, L.chestH - 0.0012 * S, 0);
  chestPivot.add(bellRecess);
  bellRecessGeo.dispose();

  const matBellDecal = makeCanvasDecal('mat_chestpiece_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.fillStyle = '#242B35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.glow;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.35 });
  mountSurfaceDecal('chestpiece_emblem_decal', bellRecess, matBellDecal, [L.rBell * 1.38, L.rBell * 1.38], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0022 * S, parent: chestPivot
  });

  const stemGeo = makeLatheProfile([
    [0, 0], [L.rStem * 1.18, 0], [L.rStem * 1.05, 0.012 * S], [L.rStem * 0.92, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const stemMesh = markNamedPart(makeMesh('chestpiece_stem', stemGeo, matSteel));
  stemMesh.position.set(0, L.chestH * 0.52, 0);
  stemMesh.quaternion.setFromUnitVectors(upVec, stemDir);
  chestPivot.add(stemMesh);
  stemGeo.dispose();

  const indexDot = makeMesh('chestpiece_index_dot', new THREE.SphereGeometry(0.0038 * S, 8, 6), matGlow, false);
  indexDot.position.set(stemDir.x * (L.rWaist + 0.003 * S), L.chestH * 0.56, stemDir.z * (L.rWaist + 0.003 * S));
  chestPivot.add(indexDot);

  // ---- Optional Smart Digital ECG Auscultation Module ----
  if (L.isDigitalModel) {
    const podYaw = 0.24;
    const podW = 0.044 * S;
    const podH = 0.024 * S;
    const podD = 0.078 * S;
    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.007 * S, 2, L.smoothness));
    const podBody = markNamedPart(makeMesh('digital_ecg_module', podBodyGeo, matShell));
    podBody.position.set(L.podX, L.restY + podH * 0.5 + 0.002 * S, L.podZ);
    podBody.rotation.y = podYaw;
    animGroup.add(podBody);
    podBodyGeo.dispose();

    const bezelGeo = makeRecessedPanel(podW * 0.78, 0.006 * S, podD * 0.56, 0.004 * S, 0.003 * S, 0.002 * S, { upAxis: '+y' });
    const bezel = makeMesh('digital_screen_bezel', bezelGeo, matDarkMetal);
    bezel.position.set(0, podH * 0.5 + 0.001 * S, -0.006 * S);
    podBody.add(bezel);
    bezelGeo.dispose();

    const matEcgScreen = makeCanvasDecal('mat_ecg_screen_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B1622';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(0,229,255,0.18)';
      ctx2d.lineWidth = 2;
      for (let gx = 32; gx < w; gx += 32) {
        ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
      }
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(12, h * 0.58);
      ctx2d.lineTo(w * 0.24, h * 0.58);
      ctx2d.lineTo(w * 0.32, h * 0.44);
      ctx2d.lineTo(w * 0.39, h * 0.74);
      ctx2d.lineTo(w * 0.48, h * 0.16);
      ctx2d.lineTo(w * 0.57, h * 0.82);
      ctx2d.lineTo(w * 0.65, h * 0.58);
      ctx2d.lineTo(w - 12, h * 0.58);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E8FAFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'right';
      ctx2d.textBaseline = 'top';
      ctx2d.fillText('72 BPM', w - 16, 14, w - 32);
    }, {
      width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
      emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
      nightUseAccent: true
    });
    mountSurfaceDecal('digital_ecg_screen', bezel, matEcgScreen, [podW * 0.62, podD * 0.46], {
      face: '+y', surfaceOffset: 0.002 * S, parent: podBody
    });

    const lensGeo = makeRoundedBox(podW * 0.66, 0.0025 * S, podD * 0.48, 0.001 * S, 1, 2.5);
    const lensMesh = makeMesh('digital_screen_glass', lensGeo, matGlass, false);
    lensMesh.position.set(0, podH * 0.5 + 0.0046 * S, -0.006 * S);
    podBody.add(lensMesh);
    lensGeo.dispose();

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.4));
    const btnPlus = makeMesh('pod_btn_plus', btnGeo, matDarkMetal);
    btnPlus.position.set(-0.009 * S, podH * 0.5 + 0.0015 * S, podD * 0.34);
    const btnMinus = makeMesh('pod_btn_minus', btnGeo, matDarkMetal);
    btnMinus.position.set(0.009 * S, podH * 0.5 + 0.0015 * S, podD * 0.34);
    podBody.add(btnPlus, btnMinus);
    btnGeo.dispose();

    const ledStripGeo = makeRoundedBox(0.014 * S, 0.003 * S, 0.004 * S, 0.001 * S, 1, 2.2);
    const ledStrip = makeMesh('pod_status_led', ledStripGeo, matGlow, false);
    ledStrip.position.set(0, podH * 0.5 + 0.002 * S, -podD * 0.40);
    podBody.add(ledStrip);
    ledStripGeo.dispose();

    const pulseRingGeo = new THREE.TorusGeometry(L.rWaist * 1.12, 0.0028 * S, 8, lodSeg(20, 14));
    const pulseRing = makeMesh('chestpiece_led_ring', pulseRingGeo, matGlow, false);
    pulseRing.rotation.x = Math.PI * 0.5;
    pulseRing.position.set(0, L.chestH * 0.62, 0);
    chestPivot.add(pulseRing);
    pulseRingGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.restY + 0.025 * S, 0.02 * S], [0, 0, 0], {
    provides: 'pickup',
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_hospital_stethoscope',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}