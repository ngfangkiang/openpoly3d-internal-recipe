// Asset: illuminated_exit_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'illuminated_exit_sign',
  name: 'Illuminated Exit Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'illuminated_signage', 'emergency_lighting', 'customizable_colorway'],
  sceneTags: ['sign', 'exit', 'emergency', 'luminaire', 'safety', 'building', 'corridor', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of sign cabinet for mounting small sensors, status beacons, or stickers',
    conduit_port: 'Top electrical conduit entry collar for ceiling or wall power pipe runs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_iso',
      options: ['emerald_iso', 'crimson_classic', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.78,
      step: 0.04
    },
    hasEmergencyLamps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'ISO Emerald Exit Sign',
      values: {
        colorway: 'emerald_iso',
        accentColor: '',
        signWidth: 0.58,
        hasEmergencyLamps: true,
        hasProtectiveCage: false,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Corridor Sign',
      values: {
        colorway: 'crimson_classic',
        accentColor: '',
        signWidth: 0.44,
        hasEmergencyLamps: false,
        hasProtectiveCage: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Heavy Caged Emergency Unit',
      values: {
        colorway: 'industrial_amber',
        accentColor: '',
        signWidth: 0.78,
        hasEmergencyLamps: true,
        hasProtectiveCage: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Blackout Emergency Glow',
      values: {
        colorway: 'emerald_iso',
        accentColor: '#00FF88',
        signWidth: 0.62,
        hasEmergencyLamps: true,
        hasProtectiveCage: false,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Caged Minimalist Exit',
      values: {
        colorway: 'crimson_classic',
        accentColor: '#FF3B4E',
        signWidth: 0.54,
        hasEmergencyLamps: false,
        hasProtectiveCage: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'fire_alarm_pull_station',
    'wall_emergency_fire_extinguisher',
    'corridor_bulkhead_lamp',
    'cctv_dome_camera'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_iso', 'crimson_classic', 'industrial_amber'], 'emerald_iso');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 0.44, 0.78, 0.58);
  const hasEmergencyLamps = options.hasEmergencyLamps !== undefined ? Boolean(options.hasEmergencyLamps) : true;
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasEmergencyLamps, hasProtectiveCage, nightMode, scale: scaleVal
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
    emerald_iso: {
      housing: '#E6ECF2',
      trim: '#353D47',
      metal: '#B2BECB',
      signBg: '#0E7A46',
      signFg: '#F4FFF8',
      glow: '#24E67A',
      lampGlow: '#FFF2CC',
      led: '#3FB950',
      testBtn: '#D9383A'
    },
    crimson_classic: {
      housing: '#ECEEF0',
      trim: '#2D323A',
      metal: '#A6B0BC',
      signBg: '#9E1B24',
      signFg: '#FFF5F5',
      glow: '#FF3B4E',
      lampGlow: '#FFECC2',
      led: '#3FB950',
      testBtn: '#E69A28'
    },
    industrial_amber: {
      housing: '#4A525D',
      trim: '#262B32',
      metal: '#C2CCD6',
      signBg: '#126E40',
      signFg: '#F7FFE8',
      glow: '#38E878',
      lampGlow: '#FFB84D',
      led: '#FF9E2C',
      testBtn: '#D9383A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_iso;
  const glowHex = resolveHex(accentColor, pal.glow);
  const lampGlowHex = resolveHex(accentColor, pal.lampGlow);

  const S = scaleVal;
  const bodyW = signWidth * S;
  const bodyH = 0.28 * S;
  const bodyD = 0.088 * S;
  const bezelW = 0.028 * S;
  const recessD = 0.028 * S;
  const bevel = 0.010 * S;
  const backPlateW = Math.min(bodyW * 0.72, 0.36 * S);
  const backPlateH = bodyH * 0.74;
  const backPlateD = 0.016 * S;
  const jboxW = backPlateW * 0.78;
  const jboxH = backPlateH * 0.76;
  const jboxD = 0.044 * S;
  const cabinetZ = backPlateD + jboxD - 0.014 * S;
  const cabinetCenterZ = cabinetZ + bodyD * 0.5;
  const cabinetFrontZ = cabinetZ + bodyD;
  const rConduit = 0.014 * S;
  const rLamp = 0.044 * S;
  const lampDepth = 0.072 * S;
  const rBolt = 0.009 * S;
  const rBtn = 0.010 * S;
  const rLed = 0.007 * S;
  const rWire = 0.0055 * S;
  const cageStandZ = cabinetFrontZ + 0.044 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, bezelW, recessD, bevel,
    backPlateW, backPlateH, backPlateD,
    jboxW, jboxH, jboxD,
    cabinetZ, cabinetCenterZ, cabinetFrontZ,
    rConduit, rLamp, lampDepth, rBolt, rBtn, rLed, rWire, cageStandZ,
    hasEmergencyLamps, hasProtectiveCage
  });

  const smooth = roleProfile.smoothness || 2.4;

  const matHousing = makeMat('mat_exit_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.56,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_exit_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_exit_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_exit_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLampCore = makeMat('mat_exit_lamp_core', 'emissive_core', {
    color: lampGlowHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: lampGlowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampGlowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: lampGlowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_exit_status_led', 'emissive_core', {
    color: pal.led,
    roughness: 0.18,
    metalness: 0.05,
    emissive: pal.led,
    emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: pal.led,
    dayEmissiveIntensity: 0.35,
    nightEmissive: pal.led,
    nightEmissiveIntensity: 1.25
  });
  const matTestBtn = makeMat('mat_exit_test_btn', 'cloth_accent', {
    color: pal.testBtn,
    roughness: 0.42,
    metalness: 0.05
  });

  const matSignDecal = makeCanvasDecal('mat_exit_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.signFg;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    // Subtle internal horizontal LED diffuser ribs
    ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
    for (let y = 26; y < h - 26; y += 16) {
      ctx2d.fillRect(20, y, w - 40, 4);
    }

    // Left directional chevron
    ctx2d.fillStyle = pal.signFg;
    ctx2d.beginPath();
    ctx2d.moveTo(42, h * 0.5);
    ctx2d.lineTo(86, h * 0.26);
    ctx2d.lineTo(86, h * 0.40);
    ctx2d.lineTo(118, h * 0.40);
    ctx2d.lineTo(118, h * 0.60);
    ctx2d.lineTo(86, h * 0.60);
    ctx2d.lineTo(86, h * 0.74);
    ctx2d.closePath();
    ctx2d.fill();

    // Right ISO running-man doorway pictogram
    const doorX = w - 122;
    const doorY = 38;
    const doorW = 80;
    const doorH = h - 76;
    ctx2d.fillStyle = pal.signFg;
    ctx2d.fillRect(doorX, doorY, doorW, doorH);
    ctx2d.fillStyle = pal.signBg;
    ctx2d.beginPath();
    ctx2d.arc(doorX + 44, doorY + 30, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.signBg;
    ctx2d.lineWidth = 11;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(doorX + 40, doorY + 46);
    ctx2d.lineTo(doorX + 34, doorY + 96);
    ctx2d.lineTo(doorX + 16, doorY + 136);
    ctx2d.moveTo(doorX + 36, doorY + 94);
    ctx2d.lineTo(doorX + 60, doorY + 114);
    ctx2d.lineTo(doorX + 64, doorY + 148);
    ctx2d.moveTo(doorX + 38, doorY + 58);
    ctx2d.lineTo(doorX + 14, doorY + 78);
    ctx2d.moveTo(doorX + 39, doorY + 58);
    ctx2d.lineTo(doorX + 66, doorY + 72);
    ctx2d.stroke();

    // Crisp centered EXIT typography
    ctx2d.fillStyle = pal.signFg;
    ctx2d.font = '900 108px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXIT', w * 0.48, h * 0.53, w * 0.46);
  }, {
    width: 512,
    height: 256,
    roughness: 0.24,
    metalness: 0.04,
    transparent: false,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_exit_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFB84D';
    ctx2d.fillRect(18, 18, w - 36, 26);
    ctx2d.fillStyle = '#181C20';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERGENCY EXIT 240V', w * 0.5, 31, w - 44);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('BACKUP: 3HR NI-CD', w * 0.5, 72, w - 40);
    ctx2d.fillText('IP65  TEST MONTHLY', w * 0.5, 102, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.30, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_iso;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.lampGlow);
    if (matByName.mat_exit_housing) matByName.mat_exit_housing.color.set(p.housing);
    if (matByName.mat_exit_trim) matByName.mat_exit_trim.color.set(p.trim);
    if (matByName.mat_exit_metal) matByName.mat_exit_metal.color.set(p.metal);
    if (matByName.mat_exit_test_btn) matByName.mat_exit_test_btn.color.set(p.testBtn);
    if (matByName.mat_exit_lamp_core) {
      matByName.mat_exit_lamp_core.color.set(lHex);
      setDayEmissive(matByName.mat_exit_lamp_core, lHex, 0.16);
      setNightEmissive(matByName.mat_exit_lamp_core, lHex, 1.45);
    }
    if (matByName.mat_exit_status_led) {
      matByName.mat_exit_status_led.color.set(p.led);
      setDayEmissive(matByName.mat_exit_status_led, p.led, 0.35);
      setNightEmissive(matByName.mat_exit_status_led, p.led, 1.25);
    }
    if (matByName.mat_exit_face_decal) {
      setDayEmissive(matByName.mat_exit_face_decal, p.glow, 0.24);
      setNightEmissive(matByName.mat_exit_face_decal, gHex, 1.15);
    }
  });

  // ---- 1. Rear Wall Mounting Plate, Junction Box & Electrical Conduit ----
  const backPlateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.backPlateW, L.backPlateH, L.backPlateD, 0.006 * S, 2, smooth)
  );
  const backPlate = markNamedPart(makeMesh('wall_mount_plate', backPlateGeo, matMetal));
  backPlate.position.set(0, 0, L.backPlateD * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(
        sx * (L.backPlateW * 0.5 - 0.022 * S),
        sy * (L.backPlateH * 0.5 - 0.022 * S),
        L.backPlateD + 0.002 * S
      );
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const jboxGeo = makeRoundedBox(L.jboxW, L.jboxH, L.jboxD, 0.010 * S, 2, smooth, 0.96);
  const jbox = markNamedPart(makeMesh('rear_junction_box', jboxGeo, matTrim));
  jbox.position.set(0, 0, L.backPlateD + L.jboxD * 0.5 - 0.006 * S);
  animGroup.add(jbox);
  jboxGeo.dispose();

  // Top electrical conduit gland + elbow stub
  const glandGeo = makeLatheProfile([
    [0, 0],
    [L.rConduit * 1.48, 0],
    [L.rConduit * 1.48, 0.012 * S],
    [L.rConduit * 1.22, 0.016 * S],
    [L.rConduit * 1.22, 0.028 * S],
    [0, 0.028 * S]
  ], 10);
  const conduitGland = markNamedPart(makeMesh('top_conduit_gland', glandGeo, matMetal));
  conduitGland.position.set(0, L.bodyH * 0.5 - 0.006 * S, L.cabinetCenterZ - 0.012 * S);
  animGroup.add(conduitGland);
  glandGeo.dispose();

  const conduitTubeGeo = makeTaperedTube([
    [0, L.bodyH * 0.5 + 0.012 * S, L.cabinetCenterZ - 0.012 * S],
    [0, L.bodyH * 0.5 + 0.068 * S, L.cabinetCenterZ - 0.012 * S],
    [0, L.bodyH * 0.5 + 0.088 * S, L.cabinetCenterZ - 0.032 * S],
    [0, L.bodyH * 0.5 + 0.088 * S, 0.008 * S]
  ], L.rConduit * 0.88, 12, 8, { profile: 'round' });
  const conduitPipe = markNamedPart(makeMesh('top_conduit_pipe', conduitTubeGeo, matMetal));
  animGroup.add(conduitPipe);
  conduitTubeGeo.dispose();

  // ---- 2. Main Sign Cabinet & Recessed Illuminated Face ----
  const cabinetGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.bezelW, L.recessD, L.bevel, { upAxis: '+z' });
  const cabinet = markNamedPart(makeMesh('sign_cabinet', cabinetGeo, matHousing));
  cabinet.position.set(0, 0, L.cabinetCenterZ);
  animGroup.add(cabinet);
  cabinetGeo.dispose();

  // Top & bottom contrast trim strips (stepped cleanly outside cabinet top/bottom to avoid Z-fighting)
  const capStripGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW - 0.056 * S, 0.014 * S, L.bodyD - 0.016 * S, 0.005 * S, 2, smooth)
  );
  for (const sy of [-1, 1]) {
    const strip = makeMesh(`cabinet_trim_${sy > 0 ? 'top' : 'bot'}`, capStripGeo, matTrim);
    strip.position.set(0, sy * (L.bodyH * 0.5 + 0.003 * S), L.cabinetCenterZ);
    animGroup.add(strip);
  }
  capStripGeo.dispose();

  // Four chunky vinyl corner bumpers
  const cornerGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.036 * S, 0.036 * S, L.bodyD + 0.008 * S, 0.009 * S, 2, smooth)
  );
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`corner_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matTrim);
      bumper.position.set(
        sx * (L.bodyW * 0.5 - 0.012 * S),
        sy * (L.bodyH * 0.5 - 0.012 * S),
        L.cabinetCenterZ
      );
      animGroup.add(bumper);
    }
  }
  cornerGeo.dispose();

  // Side ventilation louver ribs (adds crisp side & 3/4 industrial detailing)
  const louverGeo = makeRoundedBox(0.014 * S, 0.010 * S, L.bodyD * 0.56, 0.003 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (const [li, ly] of [[-1, -0.042], [0, 0], [1, 0.042]]) {
      const louver = makeMesh(`side_louver_${sx > 0 ? 'l' : 'r'}_${li + 2}`, louverGeo, matTrim);
      louver.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), ly * S, L.cabinetCenterZ - 0.004 * S);
      louver.rotation.z = sx * 0.24;
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  // Rear technical spec plate on cabinet back (visible in back_34 view)
  const specPlateGeo = makeRoundedBox(0.11 * S, 0.056 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const specPlate = markNamedPart(makeMesh('rear_spec_plate', specPlateGeo, matMetal));
  specPlate.position.set(L.bodyW * 0.5 - 0.088 * S, 0.038 * S, L.cabinetZ - 0.002 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', specPlate, matSpecDecal, [0.102 * S, 0.048 * S], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Recessed backlit sign panel + 512x256 EXIT decal + clear acrylic front glass
  const panelW = L.bodyW - L.bezelW * 2 - 0.008 * S;
  const panelH = L.bodyH - L.bezelW * 2 - 0.008 * S;
  const panelGeo = makeRoundedBox(panelW, panelH, 0.012 * S, 0.003 * S, 1, 2.2);
  const signPanel = markNamedPart(makeMesh('sign_backlit_panel', panelGeo, matTrim));
  signPanel.position.set(0, 0, L.cabinetFrontZ - L.recessD + 0.008 * S);
  animGroup.add(signPanel);
  panelGeo.dispose();

  mountSurfaceDecal('sign_exit_graphic', signPanel, matSignDecal, [panelW * 0.985, panelH * 0.985], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(panelW + 0.004 * S, panelH + 0.004 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const frontGlass = markNamedPart(makeMesh('sign_front_glass', glassGeo, matGlass, false));
  frontGlass.position.set(0, 0, L.cabinetFrontZ - 0.007 * S);
  animGroup.add(frontGlass);
  glassGeo.dispose();

  // ---- 3. Bottom Maintenance Controls (TEST Button & Charge Status LED) ----
  const btnCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn * 1.45, 0],
    [L.rBtn * 1.45, 0.010 * S],
    [L.rBtn * 1.15, 0.014 * S],
    [0, 0.014 * S]
  ], 10);
  const testCollar = makeMesh('test_btn_collar', btnCollarGeo, matMetal);
  testCollar.rotation.x = Math.PI;
  testCollar.position.set(-0.048 * S, -L.bodyH * 0.5 - 0.004 * S, L.cabinetCenterZ + 0.012 * S);
  animGroup.add(testCollar);
  btnCollarGeo.dispose();

  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn, 0],
    [L.rBtn, 0.014 * S],
    [L.rBtn * 0.80, 0.018 * S],
    [0, 0.018 * S]
  ], 10);
  const testButton = markNamedPart(makeMesh('battery_test_button', btnCapGeo, matTestBtn));
  testButton.rotation.x = Math.PI;
  testButton.position.set(-0.048 * S, -L.bodyH * 0.5 - 0.010 * S, L.cabinetCenterZ + 0.012 * S);
  animGroup.add(testButton);
  btnCapGeo.dispose();

  const ledDomeGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const statusLed = markNamedPart(makeMesh('charge_status_led', ledDomeGeo, matStatusLed, false));
  statusLed.position.set(0.048 * S, -L.bodyH * 0.5 - 0.008 * S, L.cabinetCenterZ + 0.014 * S);
  animGroup.add(statusLed);
  ledDomeGeo.dispose();

  // ---- 4. Structural Knob: Twin Side-Mounted Emergency Floodlight Heads ----
  if (hasEmergencyLamps) {
    const lampCupGeo = makeLatheProfile([
      [0, 0],
      [L.rLamp * 0.58, 0],
      [L.rLamp * 0.86, L.lampDepth * 0.35],
      [L.rLamp * 1.04, L.lampDepth * 0.78],
      [L.rLamp * 1.08, L.lampDepth],
      [0, L.lampDepth]
    ], 14);
    lampCupGeo.rotateX(Math.PI * 0.5);

    const lampReflectorGeo = new THREE.CylinderGeometry(L.rLamp * 0.90, L.rLamp * 0.86, 0.008 * S, 14);
    lampReflectorGeo.rotateX(Math.PI * 0.5);

    const lampLensGeo = new THREE.SphereGeometry(L.rLamp * 0.94, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42);
    lampLensGeo.rotateX(Math.PI * 0.5);

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.4));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const mountX = sx * (L.bodyW * 0.5 - 0.008 * S);
      const lampX = sx * (L.bodyW * 0.5 + 0.058 * S);
      const lampY = L.bodyH * 0.24;
      const lampZ = L.cabinetCenterZ + 0.006 * S;

      makeStrutBetween(
        `lamp_arm_${side}`,
        [mountX, lampY, lampZ],
        [lampX, lampY, lampZ],
        0.011 * S,
        matMetal,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );

      const yoke = makeMesh(`lamp_yoke_${side}`, yokeGeo, matTrim);
      yoke.position.set(lampX, lampY, lampZ);
      animGroup.add(yoke);

      const lampHead = markNamedPart(makeMesh(`emergency_lamp_${side}`, lampCupGeo, matHousing));
      lampHead.position.set(lampX, lampY + 0.014 * S, lampZ - 0.014 * S);
      lampHead.rotation.set(0.22, sx * 0.28, 0);
      animGroup.add(lampHead);

      const reflector = makeMesh(`lamp_reflector_${side}`, lampReflectorGeo, matLampCore, false);
      reflector.position.set(0, 0, L.lampDepth + 0.002 * S);
      lampHead.add(reflector);

      const lens = makeMesh(`lamp_lens_${side}`, lampLensGeo, matGlass, false);
      lens.position.set(0, 0, L.lampDepth - 0.010 * S);
      lampHead.add(lens);
    }

    lampCupGeo.dispose();
    lampReflectorGeo.dispose();
    lampLensGeo.dispose();
    yokeGeo.dispose();
  }

  // ---- 5. Structural Knob: Heavy-Duty Protective Wire Guard Cage ----
  if (hasProtectiveCage) {
    const cw = L.bodyW * 0.5 + 0.022 * S;
    const ch = L.bodyH * 0.5 + 0.022 * S;
    const cz = L.cageStandZ;

    const perimeterGeo = makeTaperedTube([
      [-cw, -ch, cz],
      [cw, -ch, cz],
      [cw, ch, cz],
      [-cw, ch, cz]
    ], L.rWire * 1.25, 20, 8, { closed: true, profile: 'round' });
    const cageFrame = markNamedPart(makeMesh('wire_cage_frame', perimeterGeo, matMetal));
    animGroup.add(cageFrame);
    perimeterGeo.dispose();

    // Horizontal guard wires (slightly forward of vertical wires to eliminate coplanar overlap)
    for (const [hi, fracY] of [[1, -0.45], [2, 0.0], [3, 0.45]]) {
      makeStrutBetween(
        `cage_wire_h_${hi}`,
        [-cw, ch * fracY, cz + 0.006 * S],
        [cw, ch * fracY, cz + 0.006 * S],
        L.rWire,
        matMetal,
        { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Vertical guard wires
    const vCount = Math.max(3, Math.round(signWidth / 0.14));
    for (let vi = 1; vi < vCount; vi++) {
      const fx = -1 + (2 * vi) / vCount;
      makeStrutBetween(
        `cage_wire_v_${vi}`,
        [cw * fx, -ch, cz - 0.006 * S],
        [cw * fx, ch, cz - 0.006 * S],
        L.rWire,
        matMetal,
        { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Four angled stand-off struts anchoring the cage to cabinet corners
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        makeStrutBetween(
          `cage_standoff_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
          [sx * (L.bodyW * 0.5 - 0.016 * S), sy * (L.bodyH * 0.5 - 0.016 * S), L.cabinetFrontZ - 0.008 * S],
          [sx * cw, sy * ch, cz],
          L.rWire * 1.3,
          matMetal,
          { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.bodyH * 0.5 + 0.010 * S, L.cabinetCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('conduit_port', animGroup, [0, L.bodyH * 0.5 + 0.088 * S, 0.008 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_exit_sign_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}