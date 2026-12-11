// Asset: prison_walk_detector | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Walk-through prison security metal detector with zone LEDs, LCD panel, strobe beacon & swinging barrier arm.
export const meta = {
  id: 'prison_walk_detector',
  name: 'Prison Walk-Through Metal Detector',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'security_scanner', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['prison', 'security', 'metal_detector', 'checkpoint', 'trigger', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the walk-through scan tunnel for pass-through trigger VFX or status markers',
    slot_1: 'Side contraband inspection tray mount for keys, tools, or confiscated small props',
    top_stack: 'Top control housing mount for auxiliary surveillance camera or status signifier'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'penitentiary_slate',
      options: ['penitentiary_slate', 'highsec_hazard', 'federal_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.86,
      max: 1.18,
      step: 0.04
    },
    hasInspectionTray: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Penitentiary Gate',
      values: { colorway: 'penitentiary_slate', accentColor: '', archWidth: 0.98, hasInspectionTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Corridor Scanner',
      values: { colorway: 'federal_steel', accentColor: '', archWidth: 0.86, hasInspectionTray: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'High-Sec Wide Checkpoint',
      values: { colorway: 'highsec_hazard', accentColor: '', archWidth: 1.18, hasInspectionTray: true, openAmount: 0.8, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lockdown Alert Mode',
      values: { colorway: 'highsec_hazard', accentColor: '#FF3B4E', archWidth: 1.02, hasInspectionTray: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Federal Open Clearance',
      values: { colorway: 'federal_steel', accentColor: '#00E5FF', archWidth: 1.10, hasInspectionTray: false, openAmount: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'prison_handheld_wand',
    'prison_contraband_tray',
    'prison_security_turnstile',
    'prison_guard_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['penitentiary_slate', 'highsec_hazard', 'federal_steel'], 'penitentiary_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archWidth = clamp(options.archWidth, 0.86, 1.18, 0.98);
  const hasInspectionTray = options.hasInspectionTray !== undefined ? Boolean(options.hasInspectionTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, archWidth, hasInspectionTray, openAmount, nightMode, scale: scaleVal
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
    penitentiary_slate: {
      body: '#5A6472',
      trim: '#2B3038',
      metal: '#B4C0CC',
      hazard: '#E5A93B',
      ready: '#3FB950',
      alarm: '#FF4B3E'
    },
    highsec_hazard: {
      body: '#434A54',
      trim: '#23272E',
      metal: '#A6B2BE',
      hazard: '#F2B830',
      ready: '#2ECC71',
      alarm: '#FF3B4E'
    },
    federal_steel: {
      body: '#7A8694',
      trim: '#313740',
      metal: '#C8D2DC',
      hazard: '#3E7CB1',
      ready: '#00E5FF',
      alarm: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.penitentiary_slate;
  const alarmHex = resolveHex(accentColor, pal.alarm);
  const readyHex = pal.ready;

  const S = scaleVal;
  const archW = archWidth * S;
  const pillarW = 0.115 * S;
  const pillarD = 0.62 * S;
  const pillarH = 2.02 * S;
  const footH = 0.044 * S;
  const headerW = archW + 0.06 * S;
  const headerH = 0.24 * S;
  const headerD = pillarD + 0.05 * S;
  const innerHalfX = archW * 0.5 - pillarW;
  const pillarCenterX = archW * 0.5 - pillarW * 0.5;
  const headerCenterY = footH + pillarH + headerH * 0.5 - 0.012 * S;
  const beaconBaseY = footH + pillarH + headerH - 0.012 * S;
  const barrierY = 0.96 * S;
  const barrierHingeZ = pillarD * 0.36;
  const trayY = 0.92 * S;
  const trayW = 0.30 * S;
  const trayD = 0.44 * S;
  const trayH = 0.056 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, archW, pillarW, pillarD, pillarH, footH,
    headerW, headerH, headerD, innerHalfX, pillarCenterX,
    headerCenterY, beaconBaseY, barrierY, barrierHingeZ,
    trayY, trayW, trayD, trayH, smooth
  });

  const matBody = makeMat('mat_detector_body', 'primary_surface', {
    color: pal.body, roughness: 0.68, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_detector_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_detector_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHazard = makeMat('mat_detector_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.46, metalness: 0.08
  });
  const matGlass = makeMat('mat_detector_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matReady = makeMat('mat_detector_led_ok', 'emissive_core', {
    color: readyHex, roughness: 0.16, metalness: 0.10,
    emissive: readyHex, emissiveIntensity: nightMode ? 0.35 : 0.45,
    dayEmissive: readyHex, dayEmissiveIntensity: 0.45,
    nightEmissive: readyHex, nightEmissiveIntensity: 0.35
  });
  const matAlarm = makeMat('mat_detector_led_alarm', 'emissive_core', {
    color: alarmHex, roughness: 0.14, metalness: 0.12,
    emissive: alarmHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: alarmHex, dayEmissiveIntensity: 0.28,
    nightEmissive: alarmHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.penitentiary_slate;
    const aHex = rHex(applied.accentColor, p.alarm);
    if (matByName.mat_detector_body) matByName.mat_detector_body.color.set(p.body);
    if (matByName.mat_detector_trim) matByName.mat_detector_trim.color.set(p.trim);
    if (matByName.mat_detector_metal) matByName.mat_detector_metal.color.set(p.metal);
    if (matByName.mat_detector_hazard) matByName.mat_detector_hazard.color.set(p.hazard);
    if (matByName.mat_detector_led_ok) {
      matByName.mat_detector_led_ok.color.set(p.ready);
      setDayEmissive(matByName.mat_detector_led_ok, p.ready, 0.45);
      setNightEmissive(matByName.mat_detector_led_ok, p.ready, 0.35);
    }
    if (matByName.mat_detector_led_alarm) {
      matByName.mat_detector_led_alarm.color.set(aHex);
      setDayEmissive(matByName.mat_detector_led_alarm, aHex, 0.28);
      setNightEmissive(matByName.mat_detector_led_alarm, aHex, 1.65);
    }
  });

  // Floor threshold mat + twin bolted base plates
  const matPlateGeo = makeRoundedBox(L.innerHalfX * 2 + 0.04 * S, 0.016 * S, L.pillarD * 0.86, 0.006 * S, 1, L.smooth);
  const floorMat = markNamedPart(makeMesh('detector_floor_mat', matPlateGeo, matTrim));
  floorMat.position.set(0, 0.008 * S, 0);
  animGroup.add(floorMat);
  matPlateGeo.dispose();

  const treadGeo = makeRoundedBox(L.innerHalfX * 1.72, 0.008 * S, 0.028 * S, 0.003 * S, 1, 2.4);
  for (const [ti, tz] of [[1, -0.16 * S], [2, 0], [3, 0.16 * S]]) {
    const tread = makeMesh(`detector_floor_tread_${ti}`, treadGeo, ti === 2 ? matHazard : matBody);
    tread.position.set(0, 0.017 * S, tz);
    animGroup.add(tread);
  }
  treadGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.06 * S, L.footH, L.pillarD + 0.06 * S, 0.010 * S, 1, L.smooth));
  const rBolt = 0.012 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.018 * S, 6);
  const pillarGeo = makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.014 * S, 2, L.smooth);
  const rubRailGeo = makeRoundedBox(0.016 * S, L.pillarH * 0.86, 0.036 * S, 0.006 * S, 1, 2.4);
  const ledBezelGeo = makeRoundedBox(0.032 * S, L.pillarH * 0.72, 0.018 * S, 0.004 * S, 1, 2.5);
  const ledSegGeo = makeRoundedBox(0.018 * S, L.pillarH * 0.13, 0.012 * S, 0.003 * S, 1, 2.2);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095 * S, 0], [0, -0.095 * S]],
    L.pillarD * 0.74, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));

  const pillarMeshes = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.pillarCenterX;

    const foot = markNamedPart(makeMesh(`detector_foot_${tag}`, footGeo, matTrim));
    foot.position.set(px, L.footH * 0.5, 0);
    animGroup.add(foot);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`detector_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matMetal);
        bolt.position.set(px + bx * (L.pillarW * 0.5 + 0.008 * S), L.footH + 0.005 * S, bz * (L.pillarD * 0.5 + 0.008 * S));
        animGroup.add(bolt);
      }
    }

    const pillar = markNamedPart(makeMesh(`detector_pillar_${tag}`, pillarGeo, matBody));
    pillar.position.set(px, L.footH + L.pillarH * 0.5 - 0.008 * S, 0);
    animGroup.add(pillar);
    pillarMeshes[tag] = pillar;

    // Outer recessed service bay for side & 3/4 silhouette depth
    const sideRecessGeo = makeRecessedPanel(0.032 * S, L.pillarH * 0.56, L.pillarD * 0.58, 0.028 * S, 0.018 * S, 0.006 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const sideRecess = makeMesh(`detector_side_bay_${tag}`, sideRecessGeo, matTrim);
    sideRecess.position.set(px + sgn * (L.pillarW * 0.5 + 0.002 * S), L.footH + L.pillarH * 0.48, 0);
    animGroup.add(sideRecess);
    sideRecessGeo.dispose();

    // Inner walk-through protective rubber rub-rails
    for (const rz of [-1, 1]) {
      const rub = makeMesh(`detector_rub_rail_${tag}_${rz > 0 ? 'f' : 'b'}`, rubRailGeo, matTrim);
      rub.position.set(px - sgn * (L.pillarW * 0.5 + 0.004 * S), L.footH + L.pillarH * 0.48, rz * (L.pillarD * 0.34));
      animGroup.add(rub);
    }

    // Front (+Z) and Rear (-Z) segmented zone-locator LED columns
    for (const fz of [-1, 1]) {
      const fTag = fz > 0 ? 'f' : 'b';
      const bezel = makeMesh(`detector_led_bezel_${tag}_${fTag}`, ledBezelGeo, matTrim);
      bezel.position.set(px, L.footH + L.pillarH * 0.50, fz * (L.pillarD * 0.5 + 0.004 * S));
      animGroup.add(bezel);

      for (let zi = 0; zi < 4; zi++) {
        const zy = L.footH + L.pillarH * (0.23 + zi * 0.18);
        const useAlarm = nightMode ? true : (zi === 3);
        const ledSeg = makeMesh(`detector_zone_led_${tag}_${fTag}_${zi + 1}`, ledSegGeo, useAlarm ? matAlarm : matReady, false);
        ledSeg.position.set(px, zy, fz * (L.pillarD * 0.5 + 0.012 * S));
        animGroup.add(ledSeg);
      }
    }

    // Upper corner structural gusset linking pillar to header
    const gusset = makeMesh(`detector_gusset_${tag}`, gussetGeo, matMetal);
    gusset.position.set(px - sgn * (L.pillarW * 0.5 - 0.006 * S), L.footH + L.pillarH - 0.010 * S, 0);
    if (sgn > 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  footGeo.dispose(); boltGeo.dispose(); pillarGeo.dispose(); rubRailGeo.dispose();
  ledBezelGeo.dispose(); ledSegGeo.dispose(); gussetGeo.dispose();

  // Overhead control head housing
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.018 * S, 2, L.smooth));
  const headerMesh = markNamedPart(makeMesh('detector_header', headerGeo, matBody));
  headerMesh.position.set(0, L.headerCenterY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  // Hazard trim collar wrapping lower edge of header
  const collarGeo = makeRoundedBox(L.headerW + 0.016 * S, 0.032 * S, L.headerD + 0.016 * S, 0.008 * S, 1, L.smooth);
  const collar = makeMesh('detector_header_collar', collarGeo, matHazard);
  collar.position.set(0, L.headerCenterY - L.headerH * 0.5 + 0.024 * S, 0);
  animGroup.add(collar);
  collarGeo.dispose();

  // Front recessed control LCD bay (+Z)
  const frontBayW = L.headerW * 0.62;
  const frontBayH = L.headerH * 0.64;
  const frontBayGeo = makeRecessedPanel(frontBayW, frontBayH, 0.036 * S, 0.018 * S, 0.020 * S, 0.005 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('detector_front_bay', frontBayGeo, matTrim));
  frontBay.position.set(0, L.headerCenterY + 0.012 * S, L.headerD * 0.5 + 0.004 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const matLcdDecal = makeCanvasDecal('mat_detector_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#384B5C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1B2D3D';
    ctx2d.fillRect(22, 22, w - 44, 56);
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BLOCK-C SCANNER', w * 0.5, 60, w - 64);
    const barColors = ['#3FB950', '#3FB950', '#3FB950', '#E5A93B', '#E5A93B', '#FF4B3E', '#FF4B3E'];
    for (let bi = 0; bi < barColors.length; bi++) {
      ctx2d.fillStyle = barColors[bi];
      ctx2d.fillRect(36 + bi * 64, 102, 48, 42);
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('ZONE 01-04 · ACTIVE', w * 0.5, 198, w - 64);
    ctx2d.fillStyle = '#8FA6B8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('EMPTY POCKETS BEFORE ENTRY', w * 0.5, 232, w - 64);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.06, transparent: false,
    dayEmissive: '#38A8C8', dayEmissiveIntensity: 0.25,
    nightEmissive: '#4CC9F0', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('detector_lcd_screen', frontBay, matLcdDecal, [frontBayW - 0.044 * S, frontBayH - 0.040 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.014 * S,
    parent: animGroup
  });

  // Front GO / STOP flanking status lamps
  const lampGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.018 * S, 12);
  lampGeo.rotateX(Math.PI * 0.5);
  const lampReady = makeMesh('detector_lamp_ready', lampGeo, matReady, false);
  lampReady.position.set(L.headerW * 0.39, L.headerCenterY + 0.012 * S, L.headerD * 0.5 + 0.006 * S);
  const lampAlarm = makeMesh('detector_lamp_alarm', lampGeo, matAlarm, false);
  lampAlarm.position.set(-L.headerW * 0.39, L.headerCenterY + 0.012 * S, L.headerD * 0.5 + 0.006 * S);
  animGroup.add(lampReady, lampAlarm);
  lampGeo.dispose();

  // Rear service hatch, cooling vents & armored power conduit (back_34 detail)
  const rearBayGeo = makeRecessedPanel(L.headerW * 0.52, L.headerH * 0.62, 0.030 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('detector_rear_hatch', rearBayGeo, matTrim));
  rearBay.position.set(0, L.headerCenterY + 0.010 * S, -L.headerD * 0.5 - 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const ventGeo = makeRoundedBox(0.11 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`detector_rear_vent_${vi + 1}`, ventGeo, matMetal);
    vent.position.set(L.headerW * 0.36, L.headerCenterY - 0.036 * S + vi * 0.026 * S, -L.headerD * 0.5 - 0.004 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // Armored power cable running from rear-right header down to floor junction box
  const rCable = 0.014 * S;
  const cablePts = [
    [-L.pillarCenterX, L.headerCenterY - 0.02 * S, -L.headerD * 0.5 + 0.01 * S],
    [-L.pillarCenterX, L.headerCenterY - 0.08 * S, -L.headerD * 0.5 - 0.045 * S],
    [-L.pillarCenterX, L.footH + L.pillarH * 0.55, -L.pillarD * 0.5 - 0.038 * S],
    [-L.pillarCenterX, L.footH + 0.14 * S, -L.pillarD * 0.5 - 0.036 * S],
    [-L.pillarCenterX, L.footH + 0.06 * S, -L.pillarD * 0.5 + 0.01 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, rCable, 18, 8, { profile: 'round' });
  const cableMesh = makeMesh('detector_power_conduit', cableGeo, matTrim);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const jBoxGeo = makeRoundedBox(0.082 * S, 0.11 * S, 0.056 * S, 0.008 * S, 1, 2.5);
  const jBox = makeMesh('detector_junction_box', jBoxGeo, matMetal);
  jBox.position.set(-L.pillarCenterX, L.footH + 0.085 * S, -L.pillarD * 0.5 - 0.022 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  // Top deck reinforcement ribs & central strobe alarm beacon (top_down detail)
  const ribGeo = makeRoundedBox(L.headerW * 0.88, 0.022 * S, 0.034 * S, 0.005 * S, 1, 2.5);
  for (const [ri, rz] of [[1, -L.headerD * 0.30], [2, L.headerD * 0.30]]) {
    const rib = makeMesh(`detector_top_rib_${ri}`, ribGeo, matTrim);
    rib.position.set(0, L.beaconBaseY + 0.006 * S, rz);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rBeacon = 0.068 * S;
  const beaconPedGeo = makeLatheProfile([
    [0, 0],
    [rBeacon * 1.15, 0],
    [rBeacon * 1.05, 0.024 * S],
    [rBeacon * 0.88, 0.038 * S],
    [rBeacon * 0.88, 0.058 * S],
    [0, 0.058 * S]
  ], 16);
  const beaconPed = markNamedPart(makeMesh('detector_beacon_base', beaconPedGeo, matMetal));
  beaconPed.position.set(0, L.beaconBaseY - 0.006 * S, 0);
  animGroup.add(beaconPed);
  beaconPedGeo.dispose();

  const beaconCoreGeo = makeFaceted(new THREE.OctahedronGeometry(rBeacon * 0.46, 1));
  const beaconCore = markNamedPart(makeMesh('detector_beacon_core', beaconCoreGeo, matAlarm, false));
  beaconCore.position.set(0, L.beaconBaseY + 0.095 * S, 0);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [rBeacon * 0.82, 0],
    [rBeacon * 0.80, 0.062 * S],
    [rBeacon * 0.64, 0.102 * S],
    [rBeacon * 0.34, 0.122 * S],
    [0, 0.128 * S]
  ], 18);
  const beaconDome = makeMesh('detector_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, L.beaconBaseY + 0.048 * S, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // Articulated Swinging Security Barrier Arm (door_l_pivot)
  const rHinge = 0.024 * S;
  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.12 * S, 0.068 * S, 0.008 * S, 1, 2.5));
  const hingeBracket = makeMesh('barrier_hinge_mount', hingeBracketGeo, matMetal);
  hingeBracket.position.set(L.innerHalfX - 0.012 * S, L.barrierY, L.barrierHingeZ);
  animGroup.add(hingeBracket);
  hingeBracketGeo.dispose();

  const stopCatchGeo = makeRoundedBox(0.036 * S, 0.088 * S, 0.056 * S, 0.006 * S, 1, 2.4);
  const stopCatch = makeMesh('barrier_stop_catch', stopCatchGeo, matTrim);
  stopCatch.position.set(-L.innerHalfX + 0.010 * S, L.barrierY, L.barrierHingeZ);
  animGroup.add(stopCatch);
  stopCatchGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.innerHalfX - 0.022 * S, L.barrierY, L.barrierHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 95] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.48, 0] });

  const knuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.105 * S, 12);
  const knuckle = makeMesh('barrier_hinge_knuckle', knuckleGeo, matMetal);
  doorOff.add(knuckle);
  knuckleGeo.dispose();

  const armLen = L.innerHalfX * 2 - 0.058 * S;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.056 * S, 0.034 * S, 0.008 * S, 1, 2.4));
  const armMesh = markNamedPart(makeMesh('barrier_arm_bar', armGeo, matHazard));
  armMesh.position.set(-armLen * 0.5 - 0.010 * S, 0, 0);
  doorOff.add(armMesh);
  armGeo.dispose();

  const stripeGeo = makeRoundedBox(0.052 * S, 0.060 * S, 0.038 * S, 0.004 * S, 1, 2.4);
  for (let si = 0; si < 3; si++) {
    const stripe = makeMesh(`barrier_arm_stripe_${si + 1}`, stripeGeo, matTrim);
    stripe.position.set(-armLen * (0.24 + si * 0.26) - 0.010 * S, 0, 0);
    doorOff.add(stripe);
  }
  stripeGeo.dispose();

  const matStopDecal = makeCanvasDecal('mat_barrier_stop_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STOP', w * 0.5, 76, w - 40);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('WAIT FOR CLEAR', w * 0.5, 112, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.10 });
  const stopPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.018 * S, 0.006 * S, 1, 2.4));
  const stopPlate = makeMesh('barrier_stop_plate', stopPlateGeo, matMetal);
  stopPlate.position.set(-armLen * 0.5 - 0.010 * S, 0, 0.020 * S);
  doorOff.add(stopPlate);
  stopPlateGeo.dispose();
  mountSurfaceDecal('barrier_stop_sign', stopPlate, matStopDecal, [0.21 * S, 0.105 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOff
  });

  // Guard manual-override lever on outer +X pillar (lever_pivot)
  const overrideBoxGeo = makeRoundedBox(0.056 * S, 0.15 * S, 0.11 * S, 0.008 * S, 1, 2.5);
  const overrideBox = makeMesh('guard_override_box', overrideBoxGeo, matTrim);
  overrideBox.position.set(L.archW * 0.5 + 0.018 * S, 1.24 * S, L.pillarD * 0.18);
  animGroup.add(overrideBox);
  overrideBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.archW * 0.5 + 0.044 * S, 1.24 * S, L.pillarD * 0.18], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [(openAmount - 0.5) * 1.1, 0, 0] });
  const leverShaft = makeStrutBetween('override_lever_shaft', [0, 0, 0], [0.022 * S, 0.088 * S, 0], 0.009 * S, matMetal, {
    embed: 0.008 * S, radialSeg: 8, parent: leverOff
  });
  leverShaft.castShadow = true;
  const leverKnobGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
  const leverKnob = makeMesh('override_lever_knob', leverKnobGeo, matAlarm, false);
  leverKnob.position.set(0.022 * S, 0.094 * S, 0);
  leverOff.add(leverKnob);
  leverKnobGeo.dispose();

  // Optional asymmetric stainless-steel contraband inspection tray on outer -X side
  if (hasInspectionTray) {
    const trayCenterX = -L.archW * 0.5 - L.trayW * 0.5 - 0.012 * S;
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, L.trayH * 0.65, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('contraband_drop_tray', trayGeo, matMetal));
    trayMesh.position.set(trayCenterX, L.trayY, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const linerGeo = makeRoundedBox(L.trayW - 0.056 * S, 0.008 * S, L.trayD - 0.056 * S, 0.003 * S, 1, 2.4);
    const liner = makeMesh('contraband_tray_liner', linerGeo, matTrim);
    liner.position.set(trayCenterX, L.trayY - L.trayH * 0.14, 0);
    animGroup.add(liner);
    linerGeo.dispose();

    for (const [bi, bz] of [[1, -L.trayD * 0.30], [2, L.trayD * 0.30]]) {
      makeStrutBetween(
        `tray_support_brace_${bi}`,
        [-L.archW * 0.5 + 0.010 * S, L.trayY - 0.17 * S, bz],
        [trayCenterX - L.trayW * 0.24, L.trayY - L.trayH * 0.42, bz],
        0.014 * S, matMetal, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `tray_top_rail_${bi}`,
        [-L.archW * 0.5 + 0.010 * S, L.trayY - L.trayH * 0.38, bz],
        [trayCenterX - L.trayW * 0.36, L.trayY - L.trayH * 0.38, bz],
        0.012 * S, matTrim, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [
    hasInspectionTray ? (-L.archW * 0.5 - L.trayW * 0.5 - 0.012 * S) : (-L.archW * 0.5 - 0.02 * S),
    L.trayY + 0.01 * S,
    0
  ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.beaconBaseY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pillarMeshes.l, { name: 'col_pillar_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(pillarMeshes.r, { name: 'col_pillar_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(headerMesh, { name: 'col_header_top', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(armMesh, { name: 'col_barrier_arm', type: 'box', parentNode: doorOff, layer: 'mechanism' });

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