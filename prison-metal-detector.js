// Asset: prison_metal_detector | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// 2m modular prison security walk-through metal detector checkpoint with hinged barrier gate & inspection tray.
// Archetype: modular_2m_kit | RigClass: hinge_mechanism | GridLock: 2.0m

export const meta = {
  id: 'prison_metal_detector',
  name: 'Prison Metal Detector Gate',
  pack: 'prison_escape',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'security_scanner', 'openable_gate', 'customizable_colorway'],
  sceneTags: ['prison', 'security', 'metal_detector', 'checkpoint', 'gate', 'modular', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular wall mating face at x = -1.0m',
    snap_right: 'Right 2m modular wall mating face at x = +1.0m',
    slot_1: 'Side stainless-steel inspection tray for contraband items or security props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'penitentiary_slate',
      options: ['penitentiary_slate', 'high_sec_amber', 'facility_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    hasInspectionTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    topTrimStyle: {
      type: 'select',
      group: 'structure',
      default: 'beacon_bar',
      options: ['beacon_bar', 'cctv_dome', 'clean_header']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Max-Sec Checkpoint',
      values: {
        colorway: 'penitentiary_slate', accentColor: '', wallHeight: 3.0,
        hasInspectionTray: true, topTrimStyle: 'beacon_bar', openAmount: 0.0, nightMode: false
      }
    },
    compact_min: {
      label: 'Low Bare Scanner',
      values: {
        colorway: 'facility_steel', accentColor: '', wallHeight: 2.6,
        hasInspectionTray: false, topTrimStyle: 'clean_header', openAmount: 0.0, nightMode: false
      }
    },
    grand_max: {
      label: 'Tall CCTV Security Gate',
      values: {
        colorway: 'high_sec_amber', accentColor: '', wallHeight: 3.4,
        hasInspectionTray: true, topTrimStyle: 'cctv_dome', openAmount: 0.7, nightMode: false
      }
    },
    night_or_state: {
      label: 'Lockdown Alert Night',
      values: {
        colorway: 'penitentiary_slate', accentColor: '#FF3B30', wallHeight: 3.0,
        hasInspectionTray: true, topTrimStyle: 'cctv_dome', openAmount: 0.2, nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open Yard Transit Gate',
      values: {
        colorway: 'high_sec_amber', accentColor: '#00E5FF', wallHeight: 3.2,
        hasInspectionTray: false, topTrimStyle: 'beacon_bar', openAmount: 0.8, nightMode: false
      }
    }
  },
  relatedAssets: [
    'prison_cell_door_wall',
    'prison_security_desk',
    'prison_cctv_wall_camera',
    'prison_contraband_locker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['penitentiary_slate', 'high_sec_amber', 'facility_steel'], 'penitentiary_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const hasInspectionTray = options.hasInspectionTray !== undefined ? Boolean(options.hasInspectionTray) : true;
  const topTrimStyle = pick(options.topTrimStyle, ['beacon_bar', 'cctv_dome', 'clean_header'], 'beacon_bar');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, hasInspectionTray, topTrimStyle, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    penitentiary_slate: {
      concrete: '#767E89', body: '#49525E', trim: '#2E343D',
      steel: '#B6C2CE', hazard: '#E5A823', status: '#2ECC71', alert: '#FF3B30'
    },
    high_sec_amber: {
      concrete: '#827E76', body: '#3E4652', trim: '#262B33',
      steel: '#BCC6D0', hazard: '#F29F05', status: '#00E5FF', alert: '#FF5722'
    },
    facility_steel: {
      concrete: '#8A929C', body: '#6B7785', trim: '#38404B',
      steel: '#C6D1DC', hazard: '#D99B26', status: '#3FB950', alert: '#FF453A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.penitentiary_slate;
  const statusHex = resolveHex(accentColor, pal.status);
  const alertHex = resolveHex(accentColor, pal.alert);

  const L = strictLayout({
    wallW: 2.0,
    wallH: wallHeight,
    wallD: 0.30,
    dadoH: 0.42,
    corniceH: 0.16,
    portalW: 0.84,
    portalH: 2.08,
    pillarW: 0.13,
    pillarD: 0.64,
    pillarX: 0.485,
    headerH: 0.25,
    headerW: 1.12,
    headerD: 0.66,
    matH: 0.022,
    matW: 1.14,
    matD: 0.84,
    gateY: 0.94,
    gateZ: 0.25,
    trayX: 0.77,
    trayY: 0.88,
    trayZ: 0.33,
    smooth: roleProfile.smoothness || 2.55,
    hasInspectionTray,
    topTrimStyle
  });

  const matConcrete = makeMat('mat_md_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
  });
  const matBody = makeMat('mat_md_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
  });
  const matTrim = makeMat('mat_md_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoYRange: [0, L.wallH]
  });
  const matSteel = makeMat('mat_md_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_md_rubber', 'secondary_trim', {
    color: '#252A31', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matHazard = makeMat('mat_md_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.50, metalness: 0.04
  });
  const matGlass = makeMat('mat_md_glass', 'glass_clear', {
    color: '#A5D8F3', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matStatusLed = makeMat('mat_md_status_led', 'emissive_core', {
    color: statusHex, roughness: 0.14, metalness: 0.10,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.32,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matAlertBeacon = makeMat('mat_md_alert_beacon', 'emissive_core', {
    color: alertHex, roughness: 0.12, metalness: 0.10,
    emissive: alertHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: alertHex, dayEmissiveIntensity: 0.28,
    nightEmissive: alertHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.penitentiary_slate;
    const sHex = rHex(applied.accentColor, p.status);
    const aHex = rHex(applied.accentColor, p.alert);
    if (matByName.mat_md_concrete) matByName.mat_md_concrete.color.set(p.concrete);
    if (matByName.mat_md_body) matByName.mat_md_body.color.set(p.body);
    if (matByName.mat_md_trim) matByName.mat_md_trim.color.set(p.trim);
    if (matByName.mat_md_steel) matByName.mat_md_steel.color.set(p.steel);
    if (matByName.mat_md_hazard) matByName.mat_md_hazard.color.set(p.hazard);
    if (matByName.mat_md_status_led) {
      matByName.mat_md_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_md_status_led, sHex, 0.32);
      setNightEmissive(matByName.mat_md_status_led, sHex, 1.45);
    }
    if (matByName.mat_md_alert_beacon) {
      matByName.mat_md_alert_beacon.color.set(aHex);
      setDayEmissive(matByName.mat_md_alert_beacon, aHex, 0.28);
      setNightEmissive(matByName.mat_md_alert_beacon, aHex, 1.55);
    }
  });

  // 1. Modular 2.000m Prison Partition Wall (Flat x = ±1.000m Mating Faces)
  const sideWallW = L.wallW * 0.5 - (L.pillarX + L.pillarW * 0.5) + 0.015;
  const sideWallH = L.wallH - L.corniceH;
  const sideWallGeo = makeRoundedBox(sideWallW, sideWallH, L.wallD, 0.010, {
    segments: 1, smoothness: L.smooth, flatAxes: ['x']
  });
  const dadoGeo = makeRoundedBox(sideWallW - 0.016, L.dadoH, L.wallD + 0.036, 0.010, 1, L.smooth);
  const railGeo = makeRoundedBox(sideWallW - 0.022, 0.045, L.wallD + 0.048, 0.008, 1, L.smooth);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wallCx = sgn * (L.wallW * 0.5 - sideWallW * 0.5);
    const flank = markNamedPart(makeMesh(`wall_flank_${tag}`, sideWallGeo, matConcrete));
    flank.position.set(wallCx, sideWallH * 0.5, 0);
    animGroup.add(flank);

    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
    dado.position.set(wallCx - sgn * 0.006, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const chairRail = makeMesh(`wall_rail_${tag}`, railGeo, matSteel);
    chairRail.position.set(wallCx - sgn * 0.008, L.dadoH + 0.024, 0);
    animGroup.add(chairRail);
  }
  sideWallGeo.dispose(); dadoGeo.dispose(); railGeo.dispose();

  const headerTopY = L.portalH + L.headerH;
  const transomH = Math.max(0.10, L.wallH - L.corniceH - headerTopY + 0.02);
  const transomW = (L.pillarX + L.pillarW * 0.5) * 2 - 0.02;
  const transomMesh = markNamedPart(makeMesh(
    'wall_transom',
    makeRoundedBox(transomW, transomH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
    matConcrete
  ));
  transomMesh.position.set(0, L.wallH - L.corniceH - transomH * 0.5, 0);
  animGroup.add(transomMesh);

  const corniceMesh = markNamedPart(makeMesh(
    'wall_cornice',
    makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
    matTrim
  ));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);

  // 2. Rubberized Threshold Mat & Hazard Strips
  const matBase = markNamedPart(makeMesh(
    'detector_floor_mat',
    makeRoundedBox(L.matW, L.matH, L.matD, 0.006, 1, 2.8),
    matRubber
  ));
  matBase.position.set(0, L.matH * 0.5, 0);
  animGroup.add(matBase);

  const matStripGeo = makeRoundedBox(L.portalW + 0.06, 0.008, 0.042, 0.003, 1, 2.6);
  for (const [si, sz] of [[1, L.matD * 0.5 - 0.036], [2, -(L.matD * 0.5 - 0.036)]]) {
    const strip = makeMesh(`detector_hazard_strip_${si}`, matStripGeo, matHazard);
    strip.position.set(0, L.matH + 0.002, sz);
    animGroup.add(strip);
  }
  matStripGeo.dispose();

  const treadGeo = makeRoundedBox(L.portalW - 0.06, 0.006, 0.028, 0.002, 1, 2.5);
  for (let ti = -3; ti <= 3; ti++) {
    const rib = makeMesh(`detector_mat_rib_${ti + 4}`, treadGeo, matTrim);
    rib.position.set(0, L.matH + 0.001, ti * 0.095);
    animGroup.add(rib);
  }
  treadGeo.dispose();

  // 3. Walk-Through Metal Detector Side Archway Panels, Anchor Shoes, Sensor Bays & Zone LEDs
  const pillarH = L.portalH + 0.04;
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, pillarH, L.pillarD, 0.018, 2, L.smooth));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.048, 0.068, L.pillarD + 0.056, 0.012, 1, 2.8));
  const ledGeo = makeRoundedBox(0.024, 0.24, 0.016, 0.004, 1, 2.4);
  const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.016, 8);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.pillarX;

    const pillar = markNamedPart(makeMesh(`detector_pillar_${tag}`, pillarGeo, matBody));
    pillar.position.set(px, L.matH + pillarH * 0.5 - 0.008, 0);
    animGroup.add(pillar);

    const shoe = makeMesh(`detector_shoe_${tag}`, shoeGeo, matTrim);
    shoe.position.set(px, 0.034, 0);
    animGroup.add(shoe);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`detector_shoe_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(px - sgn * 0.012, 0.072, sz * (L.pillarD * 0.5 + 0.008));
      animGroup.add(bolt);
    }

    const innerFaceX = px - sgn * (L.pillarW * 0.5 - 0.004);
    const coilGeo = makeRecessedPanel(0.024, 1.56, L.pillarD - 0.14, 0.036, 0.014, 0.006, {
      upAxis: sgn > 0 ? '-x' : '+x'
    });
    const coilPanel = makeMesh(`detector_coil_bay_${tag}`, coilGeo, matTrim);
    coilPanel.position.set(innerFaceX, L.matH + 1.04, 0);
    animGroup.add(coilPanel);
    coilGeo.dispose();

    const zoneYs = [0.42, 0.86, 1.30, 1.74];
    for (const zDir of [1, -1]) {
      const faceTag = zDir > 0 ? 'f' : 'b';
      for (let zi = 0; zi < zoneYs.length; zi++) {
        const useAlert = nightMode && zi === 1;
        const led = makeMesh(
          `detector_zone_led_${tag}_${faceTag}_${zi + 1}`,
          ledGeo,
          useAlert ? matAlertBeacon : matStatusLed,
          false
        );
        led.position.set(px - sgn * 0.022, zoneYs[zi], zDir * (L.pillarD * 0.5 + 0.003));
        animGroup.add(led);
      }
    }
  }
  pillarGeo.dispose(); shoeGeo.dispose(); ledGeo.dispose(); boltGeo.dispose();

  // 4. Overhead Scanner Control Header Unit, Front Readout Screen & Rear Service Panel
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.020, 2, L.smooth));
  const headerMesh = markNamedPart(makeMesh('detector_header', headerGeo, matBody));
  headerMesh.position.set(0, L.portalH + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const collarGeo = makeRoundedBox(L.headerW + 0.024, 0.032, L.headerD + 0.024, 0.008, 1, 2.8);
  const headerCollar = makeMesh('detector_header_collar', collarGeo, matTrim);
  headerCollar.position.set(0, L.portalH + 0.016, 0);
  animGroup.add(headerCollar);
  collarGeo.dispose();

  const frontBezelW = 0.72;
  const frontBezelH = 0.165;
  const frontBezel = markNamedPart(makeMesh(
    'detector_front_bezel',
    makeRecessedPanel(frontBezelW, frontBezelH, 0.032, 0.020, 0.016, 0.006, { upAxis: '+z' }),
    matTrim
  ));
  frontBezel.position.set(0, L.portalH + L.headerH * 0.52, L.headerD * 0.5 + 0.008);
  animGroup.add(frontBezel);

  const matScreenDecal = makeCanvasDecal('mat_md_front_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D171F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#384B5C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#E5A823';
    ctx2d.fillRect(18, 18, w - 36, 30);
    ctx2d.fillStyle = '#11161C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SECTOR B - METAL DETECTOR 04', w * 0.5, 40, w - 52);

    ctx2d.fillStyle = nightMode ? '#FF3B30' : '#2ECC71';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(nightMode ? 'ALARM: ZONE 2' : 'READY / SCAN', 28, 102, 290);

    for (let bi = 0; bi < 8; bi++) {
      ctx2d.fillStyle = bi < (nightMode ? 7 : 3) ? (bi >= 5 ? '#FF3B30' : '#2ECC71') : '#1E303D';
      ctx2d.fillRect(340 + bi * 18, 66, 12, 46);
    }

    ctx2d.fillStyle = '#92B0C7';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('EMPTY POCKETS - PROCEED ONE AT A TIME', 28, 140, w - 56);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: '#38B6FF', emissiveIntensity: nightMode ? 0.55 : 0.16,
    dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FF5A4E', nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('detector_front_screen_decal', headerMesh, matScreenDecal, [frontBezelW - 0.055, frontBezelH - 0.045], {
    face: '+z', offsetUV: [0, 0.004], surfaceOffset: 0.011, parent: animGroup
  });

  const screenGlass = makeMesh(
    'detector_screen_glass',
    makeRoundedBox(frontBezelW - 0.044, frontBezelH - 0.036, 0.006, 0.002, 1, 2.2),
    matGlass,
    false
  );
  screenGlass.position.set(0, L.portalH + L.headerH * 0.52, L.headerD * 0.5 + 0.022);
  animGroup.add(screenGlass);

  // Rear Service Panel, Louver Vents & Power Conduit (back_34 + top_down polish)
  const rearPanel = makeMesh(
    'detector_rear_service_panel',
    makeRecessedPanel(0.56, 0.15, 0.026, 0.022, 0.012, 0.005, { upAxis: '-z' }),
    matTrim
  );
  rearPanel.position.set(0, L.portalH + L.headerH * 0.5, -(L.headerD * 0.5 + 0.006));
  animGroup.add(rearPanel);

  const matRearDecal = makeCanvasDecal('mat_md_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2129';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A823';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5A823';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUTHORIZED GUARD ACCESS', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('240V AC // DO NOT OBSTRUCT', w * 0.5, 86, w - 32);
  }, { width: 320, height: 112, transparent: false, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('detector_rear_label', headerMesh, matRearDecal, [0.46, 0.11], {
    face: '-z', offsetUV: [0, 0], surfaceOffset: 0.010, parent: animGroup
  });

  const conduitGeo = makeTaperedTube(
    [
      [-0.36, L.portalH + L.headerH - 0.02, -0.18],
      [-0.36, L.portalH + L.headerH + 0.10, -0.18],
      [-0.58, L.portalH + L.headerH + 0.14, -0.14],
      [-0.68, L.wallH - L.corniceH - 0.04, -0.06]
    ],
    0.018, 14, 8
  );
  const conduitMesh = makeMesh('detector_power_conduit', conduitGeo, matSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const topJbox = makeMesh(
    'detector_top_junction_box',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.072, 0.22, 0.010, 1, 2.6)),
    matTrim
  );
  topJbox.position.set(-0.34, L.portalH + L.headerH + 0.032, -0.16);
  animGroup.add(topJbox);

  // 5. Structural Knob 1: Top Security Hardware (beacon_bar | cctv_dome | clean_header)
  if (topTrimStyle === 'beacon_bar') {
    const barBase = markNamedPart(makeMesh(
      'detector_beacon_bar',
      bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.042, 0.16, 0.010, 1, 2.8)),
      matTrim
    ));
    barBase.position.set(0, L.portalH + L.headerH + 0.020, 0.16);
    animGroup.add(barBase);

    const domeGeo = makeLatheProfile(
      [[0, 0], [0.046, 0], [0.046, 0.056], [0.036, 0.082], [0.014, 0.094], [0, 0.096]],
      14
    );
    const coreGeo = makeLatheProfile(
      [[0, 0.008], [0.026, 0.008], [0.026, 0.052], [0.014, 0.070], [0, 0.072]],
      10
    );
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * 0.30;
      const bCore = makeMesh(`alarm_beacon_core_${tag}`, coreGeo, matAlertBeacon, false);
      bCore.position.set(bx, L.portalH + L.headerH + 0.036, 0.16);
      const bGlass = makeMesh(`alarm_beacon_dome_${tag}`, domeGeo, matGlass, false);
      bGlass.position.set(bx, L.portalH + L.headerH + 0.036, 0.16);
      animGroup.add(bCore, bGlass);
    }
    domeGeo.dispose(); coreGeo.dispose();
  } else if (topTrimStyle === 'cctv_dome') {
    const camBracket = markNamedPart(makeMesh(
      'cctv_mount_bracket',
      bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08, 0.06], [0.08, 0.06], [0.06, -0.05], [-0.06, -0.05]],
        0.14, 0.008, { axis: 'z', cornerRadius: 0.008 }
      )),
      matTrim
    ));
    camBracket.position.set(0, L.portalH + L.headerH + 0.055, 0.24);
    animGroup.add(camBracket);

    const camHousing = makeMesh(
      'cctv_dome_housing',
      makeLatheProfile([[0, 0], [0.088, 0], [0.088, 0.036], [0.068, 0.050], [0, 0.050]], 16),
      matSteel
    );
    camHousing.position.set(0, L.portalH + L.headerH + 0.082, 0.28);
    animGroup.add(camHousing);

    const camLensDome = makeMesh(
      'cctv_lens_dome',
      new THREE.SphereGeometry(0.064, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      matTrim
    );
    camLensDome.rotation.x = Math.PI;
    camLensDome.position.set(0, L.portalH + L.headerH + 0.086, 0.28);
    animGroup.add(camLensDome);

    const camLed = makeMesh('cctv_rec_led', new THREE.SphereGeometry(0.013, 8, 6), matAlertBeacon, false);
    camLed.position.set(0.056, L.portalH + L.headerH + 0.098, 0.34);
    animGroup.add(camLed);
  }

  // 6. Hinged Security Swing Barrier Gate (Zeroed Rest Pose + Offset Group)
  const hingeX = -(L.portalW * 0.5 - 0.035);
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, 0, L.gateZ], {
    role: 'barrier_gate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const gateOffset = makeOffsetGroup(doorPivot, 'barrier_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const gateSpan = L.portalW - 0.09;
  const gatePost = makeMesh(
    'barrier_hinge_post',
    makeLatheProfile([[0, 0], [0.032, 0], [0.032, 0.06], [0.022, 0.075], [0.022, L.gateY + 0.04], [0, L.gateY + 0.04]], 12),
    matSteel
  );
  gatePost.position.set(0, L.matH - 0.006, 0);
  gateOffset.add(gatePost);

  const railLoop = makeMesh(
    'barrier_gate_frame',
    makeTaperedTube([
      [0.015, L.gateY, 0],
      [gateSpan, L.gateY, 0],
      [gateSpan, L.gateY - 0.36, 0],
      [0.015, L.gateY - 0.36, 0]
    ], 0.016, 16, 8),
    matSteel
  );
  gateOffset.add(railLoop);

  const paddleW = gateSpan - 0.14;
  const paddleH = 0.28;
  const gatePaddle = markNamedPart(makeMesh(
    'barrier_stop_paddle',
    bakeConvexEdgeHighlight(makeRoundedBox(paddleW, paddleH, 0.022, 0.008, 1, 2.5)),
    matHazard
  ));
  gatePaddle.position.set(gateSpan * 0.5 + 0.01, L.gateY - 0.18, 0);
  gateOffset.add(gatePaddle);

  const matPaddleDecal = makeCanvasDecal('mat_md_gate_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B82520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STOP', w * 0.5, 68, w - 40);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('WAIT FOR GREEN', w * 0.5, 106, w - 36);
  }, { width: 256, height: 128, transparent: false, roughness: 0.38, metalness: 0.06 });

  mountSurfaceDecal('barrier_paddle_front', gatePaddle, matPaddleDecal, [paddleW - 0.04, paddleH - 0.04], {
    face: '+z', surfaceOffset: 0.004, parent: gateOffset
  });
  mountSurfaceDecal('barrier_paddle_back', gatePaddle, matPaddleDecal, [paddleW - 0.04, paddleH - 0.04], {
    face: '-z', surfaceOffset: 0.004, parent: gateOffset
  });

  // 7. Structural Knob 2: Side Contraband Inspection Tray & Security Wand
  if (hasInspectionTray) {
    const trayW = 0.40;
    const trayD = 0.48;
    const trayH = 0.068;
    const trayMesh = markNamedPart(makeMesh(
      'inspection_tray_deck',
      makeRecessedPanel(trayW, trayH, trayD, 0.026, 0.036, 0.008, { upAxis: '+y' }),
      matSteel
    ));
    trayMesh.position.set(L.trayX, L.trayY, L.trayZ);
    animGroup.add(trayMesh);

    const strutL = makeStrutBetween(
      'inspection_tray_strut_l',
      [L.trayX - 0.14, L.trayY - 0.02, L.trayZ + 0.12],
      [L.trayX - 0.14, L.trayY - 0.34, L.wallD * 0.5 - 0.02],
      0.016, matTrim, { embed: 0.015, parent: animGroup }
    );
    const strutR = makeStrutBetween(
      'inspection_tray_strut_r',
      [L.trayX + 0.14, L.trayY - 0.02, L.trayZ + 0.12],
      [L.trayX + 0.14, L.trayY - 0.34, L.wallD * 0.5 - 0.02],
      0.016, matTrim, { embed: 0.015, parent: animGroup }
    );
    strutL.userData.aoOccluder = true;
    strutR.userData.aoOccluder = true;

    const binMesh = makeMesh(
      'inspection_plastic_bin',
      makeRecessedPanel(0.28, 0.088, 0.34, 0.018, 0.068, 0.008, { upAxis: '+y' }),
      matBody
    );
    binMesh.position.set(L.trayX, L.trayY + 0.040, L.trayZ);
    animGroup.add(binMesh);

    const wandClip = makeMesh(
      'security_wand_holster',
      makeRoundedBox(0.052, 0.095, 0.052, 0.008, 1, 2.5),
      matTrim
    );
    wandClip.position.set(L.pillarX + L.pillarW * 0.5 + 0.022, 1.24, 0.18);
    animGroup.add(wandClip);

    const wandBody = makeMesh(
      'security_hand_wand',
      bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.34, 0.024, 0.008, 1, 2.4)),
      matRubber
    );
    wandBody.position.set(L.pillarX + L.pillarW * 0.5 + 0.024, 1.32, 0.18);
    animGroup.add(wandBody);
  }

  // 8. Standard Sockets & Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  if (hasInspectionTray) {
    addSocket('slot_1', animGroup, [L.trayX, L.trayY + 0.048, L.trayZ], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_detector_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}