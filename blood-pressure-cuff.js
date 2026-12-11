// Asset: blood_pressure_cuff | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical desktop blood pressure monitor with clamshell LCD lid, rolled arm cuff, flexible rubber air tubing, and optional manual squeeze bulb + aneroid dial gauge.

export const meta = {
  id: 'blood_pressure_cuff',
  name: 'Blood Pressure Cuff',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_display_lid', 'clinical_diagnostic', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'blood_pressure', 'sphygmomanometer', 'cuff', 'monitor', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center reference anchor for placing the blood pressure kit on clinical desks or exam carts',
    interior_socket: 'Center of the rolled arm cuff channel for anatomical alignment or prop staging',
    top_stack: 'Outer top surface of the hinged monitor lid'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'icu_navy', 'pediatric_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cuffSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasManualBulbGauge: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.15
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
      label: 'Clinical Pro Cuff Kit',
      values: { colorway: 'clinical_white', accentColor: '', cuffSize: 1.0, hasManualBulbGauge: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pediatric Closed',
      values: { colorway: 'pediatric_mint', accentColor: '', cuffSize: 0.80, hasManualBulbGauge: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'ICU Heavy Duty Set',
      values: { colorway: 'icu_navy', accentColor: '', cuffSize: 1.25, hasManualBulbGauge: true, openAmount: 1.0, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Ward Telemetry',
      values: { colorway: 'icu_navy', accentColor: '#00E5FF', cuffSize: 1.05, hasManualBulbGauge: true, openAmount: 0.90, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Auto Digital Cuff Only',
      values: { colorway: 'clinical_white', accentColor: '#3FB950', cuffSize: 1.15, hasManualBulbGauge: false, openAmount: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'clinical_stethoscope',
    'iv_drip_stand',
    'hospital_exam_table',
    'medical_vital_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'icu_navy', 'pediatric_mint'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cuffSize = clamp(options.cuffSize, 0.80, 1.25, 1.0);
  const hasManualBulbGauge = options.hasManualBulbGauge !== undefined ? Boolean(options.hasManualBulbGauge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cuffSize, hasManualBulbGauge, openAmount, nightMode, scale: S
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
      shell: '#EFF4F8', trim: '#CBD6E2', cuff: '#2B5B84', cuffTrim: '#1F3F5C',
      rubber: '#2E343D', metal: '#C2CDD8', accent: '#2F6FD6', glow: '#00E5FF'
    },
    icu_navy: {
      shell: '#354458', trim: '#53667D', cuff: '#233142', cuffTrim: '#D4A24C',
      rubber: '#242930', metal: '#B8C4D0', accent: '#FF9E2C', glow: '#00E5FF'
    },
    pediatric_mint: {
      shell: '#E8F6F2', trim: '#A6D8CB', cuff: '#3B8C7A', cuffTrim: '#2A6356',
      rubber: '#37414C', metal: '#C8D3DE', accent: '#3FB950', glow: '#56E39F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = roleProfile.smoothness || 2.45;
  const footH = 0.008 * S;
  const monW = 0.148 * S;
  const monH = 0.044 * S;
  const monD = 0.136 * S;
  const lidThick = 0.018 * S;
  const rCuffOut = 0.054 * cuffSize * S;
  const cuffWall = 0.011 * S;
  const rCuffIn = Math.max(0.022 * S, rCuffOut - cuffWall);
  const cuffLen = 0.142 * (0.85 + 0.15 * cuffSize) * S;
  const monX = -(monW * 0.5 + 0.028 * S);
  const monZ = -0.012 * S;
  const cuffX = rCuffOut + 0.028 * S;
  const cuffZ = 0.004 * S;
  const lidHingeY = footH + monH - 0.004 * S;
  const lidHingeZ = monZ - monD * 0.5 + 0.012 * S;
  const rBulb = 0.026 * S;
  const bulbLen = 0.088 * S;
  const bulbX = cuffX - 0.018 * S;
  const bulbZ = cuffZ + cuffLen * 0.5 + 0.068 * S;
  const rGauge = 0.032 * S;
  const rTube = 0.0055 * S;

  const L = strictLayout({
    S, smooth, footH, monW, monH, monD, lidThick,
    rCuffOut, rCuffIn, cuffWall, cuffLen,
    monX, monZ, cuffX, cuffZ, lidHingeY, lidHingeZ,
    rBulb, bulbLen, bulbX, bulbZ, rGauge, rTube,
    hasManualBulbGauge
  });

  const matShell = makeMat('mat_bp_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, weathering: 'none'
  });
  const matTrim = makeMat('mat_bp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.06, weathering: 'none'
  });
  const matCuffCloth = makeMat('mat_bp_cuff_cloth', 'cloth_accent', {
    color: pal.cuff, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCuffTrim = makeMat('mat_bp_cuff_trim', 'cloth_accent', {
    color: pal.cuffTrim, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_bp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_bp_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccentBtn = makeMat('mat_bp_accent_btn', 'secondary_trim', {
    color: accentHex, roughness: 0.36, metalness: 0.05
  });
  const matGlass = makeMat('mat_bp_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.26, depthWrite: false
  });
  const matLed = makeMat('mat_bp_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_bp_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B5B70';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#5FD8E8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('SYS  mmHg', 32, 58, 220);
    ctx2d.fillStyle = '#E8FAFF';
    ctx2d.font = 'bold 88px monospace';
    ctx2d.fillText('120', 32, 146, 210);

    ctx2d.fillStyle = '#5FD8E8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('DIA  mmHg', 32, 206, 220);
    ctx2d.fillStyle = '#C8F4FF';
    ctx2d.font = 'bold 78px monospace';
    ctx2d.fillText('80', 32, 286, 180);

    ctx2d.fillStyle = '#FF6B7B';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('PUL /min', 310, 206, 170);
    ctx2d.fillStyle = '#FFE4E8';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.fillText('72', 310, 276, 150);

    const bars = ['#3FB950', '#7AD652', '#F2C94C', '#FF9E2C', '#E04856'];
    for (let i = 0; i < bars.length; i++) {
      ctx2d.fillStyle = bars[i];
      ctx2d.fillRect(444, 288 - i * 44, 34, 32);
    }
    ctx2d.fillStyle = '#7EE8FA';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CLINICAL BP-100  NORMAL', 32, 344, 420);
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.14,
    dayEmissive: '#38B6CC', dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matTopBadgeDecal = makeCanvasDecal('mat_bp_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#243B55';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(28, 22, 16, 44);
    ctx2d.fillRect(14, 36, 44, 16);
    ctx2d.fillStyle = '#EFF4F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MED-BP PRO', 76, 52, 164);
  }, { width: 256, height: 88, roughness: 0.36, metalness: 0.08 });

  const matRearSpecDecal = makeCanvasDecal('mat_bp_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D9E2EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#52606D';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1F2933';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MODEL: BP-100  DC 6V', 18, 36, 220);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('RANGE: 0-299 mmHg', 18, 66, 220);
    ctx2d.fillText('CE 0123  ISO-81060', 18, 92, 220);
  }, { width: 256, height: 112, roughness: 0.45, metalness: 0.05 });

  const matCuffDecal = makeCanvasDecal('mat_bp_cuff_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E3A54';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8F2FA';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ARTERY', 26, 46, 130);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(195, 24);
    ctx2d.lineTo(228, 42);
    ctx2d.lineTo(195, 60);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#C8E4F8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ADULT 22-32 cm', 26, 94, 204);
  }, { width: 256, height: 120, roughness: 0.78, metalness: 0.02 });

  const matGaugeDialDecal = makeCanvasDecal('mat_bp_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2C3E50';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    for (let i = 0; i <= 15; i++) {
      const ang = (Math.PI * 0.75) + (i / 15) * (Math.PI * 1.5);
      const inner = i % 3 === 0 ? rad * 0.72 : rad * 0.80;
      ctx2d.strokeStyle = i >= 11 ? '#C93B4B' : '#1F2933';
      ctx2d.lineWidth = i % 3 === 0 ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
      ctx2d.lineTo(cx + Math.cos(ang) * (rad * 0.90), cy + Math.sin(ang) * (rad * 0.90));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#1F2933';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('mmHg', cx - 32, cy + 54, 68);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('120', cx - 18, cy - 58, 44);

    const needleAng = -Math.PI * 0.35;
    ctx2d.strokeStyle = '#D93848';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(needleAng) * 18, cy - Math.sin(needleAng) * 18);
    ctx2d.lineTo(cx + Math.cos(needleAng) * (rad * 0.74), cy + Math.sin(needleAng) * (rad * 0.74));
    ctx2d.stroke();
    ctx2d.fillStyle = '#2C3E50';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.25, metalness: 0.05, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bp_shell) matByName.mat_bp_shell.color.set(p.shell);
    if (matByName.mat_bp_trim) matByName.mat_bp_trim.color.set(p.trim);
    if (matByName.mat_bp_cuff_cloth) matByName.mat_bp_cuff_cloth.color.set(p.cuff);
    if (matByName.mat_bp_cuff_trim) matByName.mat_bp_cuff_trim.color.set(p.cuffTrim);
    if (matByName.mat_bp_rubber) matByName.mat_bp_rubber.color.set(p.rubber);
    if (matByName.mat_bp_metal) matByName.mat_bp_metal.color.set(p.metal);
    if (matByName.mat_bp_accent_btn) matByName.mat_bp_accent_btn.color.set(aHex);
    if (matByName.mat_bp_led) {
      matByName.mat_bp_led.color.set(gHex);
      setDayEmissive(matByName.mat_bp_led, gHex, 0.24);
      setNightEmissive(matByName.mat_bp_led, gHex, 1.45);
    }
    if (matByName.mat_bp_lcd_decal) {
      setDayEmissive(matByName.mat_bp_lcd_decal, '#38B6CC', 0.14);
      setNightEmissive(matByName.mat_bp_lcd_decal, gHex, 0.65);
    }
  });

  // ---- 1. Clinical Monitor Console Base (-X Side) ----
  const monitorGroup = makeGroup('bp_monitor_group');
  animGroup.add(monitorGroup);

  const monBaseGeo = makeRecessedPanel(L.monW, L.monH, L.monD, 0.015 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' });
  const monBase = markNamedPart(makeMesh('bp_monitor_base', monBaseGeo, matShell));
  monBase.position.set(L.monX, L.footH + L.monH * 0.5 - 0.002 * S, L.monZ);
  monitorGroup.add(monBase);
  monBaseGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.013 * S, L.footH * 0.6], [0.010 * S, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bp_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(L.monX + sx * (L.monW * 0.36), 0, L.monZ + sz * (L.monD * 0.36));
      monitorGroup.add(foot);
    }
  }
  footGeo.dispose();

  const deckFloorY = L.footH + L.monH - 0.015 * S;
  const startBtn = markNamedPart(makeMesh(
    'bp_btn_start',
    bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.010 * S, 0.028 * S, 0.004 * S, 2, 2.4)),
    matAccentBtn
  ));
  startBtn.position.set(L.monX, deckFloorY + 0.004 * S, L.monZ + 0.024 * S);
  monitorGroup.add(startBtn);

  const subBtnGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5);
  for (const [bName, bx, bz] of [['mem', -0.036, -0.018], ['user', 0.0, -0.018], ['set', 0.036, -0.018]]) {
    const btn = makeMesh(`bp_btn_${bName}`, subBtnGeo, matTrim);
    btn.position.set(L.monX + bx * S, deckFloorY + 0.003 * S, L.monZ + bz * S);
    monitorGroup.add(btn);
  }
  subBtnGeo.dispose();

  const ledLens = makeMesh('bp_status_led', new THREE.SphereGeometry(0.005 * S, 8, 6), matLed, false);
  ledLens.position.set(L.monX + 0.044 * S, deckFloorY + 0.006 * S, L.monZ + 0.024 * S);
  monitorGroup.add(ledLens);

  // Rear service detail (-Z face) for Back-3/4 visual richness
  const rearHatchGeo = makeRecessedPanel(L.monW * 0.56, L.monH * 0.58, 0.010 * S, 0.006 * S, 0.005 * S, 0.003 * S, { upAxis: '-z' });
  const rearHatch = makeMesh('bp_rear_battery_hatch', rearHatchGeo, matTrim);
  rearHatch.position.set(L.monX - 0.014 * S, L.footH + L.monH * 0.48, L.monZ - L.monD * 0.5 - 0.002 * S);
  monitorGroup.add(rearHatch);
  rearHatchGeo.dispose();

  mountSurfaceDecal('bp_rear_spec_decal', rearHatch, matRearSpecDecal, [L.monW * 0.44, L.monH * 0.42], {
    face: '-z', surfaceOffset: 0.0025 * S, parent: monitorGroup
  });

  const dcJackGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.012 * S], [0.004 * S, 0.012 * S], [0, 0.009 * S]], 10);
  const dcJack = makeMesh('bp_rear_dc_jack', dcJackGeo, matMetal);
  dcJack.rotation.x = -Math.PI * 0.5;
  dcJack.position.set(L.monX + L.monW * 0.34, L.footH + L.monH * 0.48, L.monZ - L.monD * 0.5 + 0.003 * S);
  monitorGroup.add(dcJack);
  dcJackGeo.dispose();

  // Monitor +X side air-connector port
  const monPortY = L.footH + L.monH * 0.52;
  const monPortZ = L.monZ + 0.010 * S;
  const monPortX = L.monX + L.monW * 0.5;
  const portGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S],
    [0.008 * S, 0.014 * S], [0.007 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const monAirPort = markNamedPart(makeMesh('bp_monitor_air_port', portGeo, matMetal));
  monAirPort.rotation.z = -Math.PI * 0.5;
  monAirPort.position.set(monPortX - 0.004 * S, monPortY, monPortZ);
  monitorGroup.add(monAirPort);
  portGeo.dispose();

  // Hinge knuckles along rear rim
  const knuckleGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.024 * S], [0, 0.024 * S]], 10);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`bp_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(L.monX + sx * (L.monW * 0.32) + 0.012 * S, L.lidHingeY, L.lidHingeZ);
    monitorGroup.add(kn);
  }
  knuckleGeo.dispose();

  // ---- 2. Hinged Clamshell Display Lid (Zeroed Rest Pose + Offset Sink) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.monX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.92, 0, 0] });

  const lidShellGeo = makeRoundedBox(L.monW, L.lidThick, L.monD - 0.006 * S, 0.007 * S, 2, L.smooth);
  const lidShell = markNamedPart(makeMesh('bp_display_lid', lidShellGeo, matShell));
  lidShell.position.set(0, L.lidThick * 0.5 + 0.003 * S, (L.monD - 0.006 * S) * 0.5 - 0.006 * S);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  mountSurfaceDecal('bp_lid_top_badge', lidShell, matTopBadgeDecal, [L.monW * 0.64, L.monD * 0.24], {
    face: '+y', offsetUV: [0, 0], surfaceOffset: 0.003 * S, parent: lidOffset
  });

  // Inner LCD screen backing oriented so +Z faces lid-local -Y (toward viewer when opened!)
  const lcdW = L.monW * 0.80;
  const lcdH = L.monD * 0.68;
  const lcdBackingGeo = makeRoundedBox(lcdW + 0.010 * S, lcdH + 0.010 * S, 0.006 * S, 0.003 * S, 1, 2.6);
  const lcdBacking = markNamedPart(makeMesh('bp_lcd_frame', lcdBackingGeo, matRubber));
  lcdBacking.rotation.x = Math.PI * 0.5;
  lcdBacking.position.set(0, 0.0035 * S, L.monD * 0.5 - 0.006 * S);
  lidOffset.add(lcdBacking);
  lcdBackingGeo.dispose();

  mountSurfaceDecal('bp_lcd_screen_decal', lcdBacking, matLcdDecal, [lcdW, lcdH], {
    face: '+z', surfaceOffset: 0.0028 * S, parent: lidOffset
  });

  const lcdGlassGeo = makeRoundedBox(lcdW + 0.002 * S, lcdH + 0.002 * S, 0.0025 * S, 0.0015 * S, 1, 2.6);
  const lcdGlass = makeMesh('bp_lcd_glass', lcdGlassGeo, matGlass, false);
  lcdGlass.rotation.x = Math.PI * 0.5;
  lcdGlass.position.set(0, -0.0015 * S, L.monD * 0.5 - 0.006 * S);
  lidOffset.add(lcdGlass);
  lcdGlassGeo.dispose();

  // ---- 3. Rolled Upper-Arm Blood Pressure Cuff (+X Side) ----
  const cuffGroup = makeGroup('bp_cuff_group');
  cuffGroup.position.set(L.cuffX, L.rCuffOut, L.cuffZ);
  cuffGroup.rotation.y = -0.22;
  animGroup.add(cuffGroup);

  const halfCuffL = L.cuffLen * 0.5;
  const hemR = 0.005 * S;
  const cuffSleeveGeo = makeLatheProfile([
    [L.rCuffIn, -halfCuffL + hemR],
    [L.rCuffIn + hemR * 0.45, -halfCuffL],
    [L.rCuffOut - hemR * 0.45, -halfCuffL],
    [L.rCuffOut, -halfCuffL + hemR],
    [L.rCuffOut + 0.0025 * S, 0],
    [L.rCuffOut, halfCuffL - hemR],
    [L.rCuffOut - hemR * 0.45, halfCuffL],
    [L.rCuffIn + hemR * 0.45, halfCuffL],
    [L.rCuffIn, halfCuffL - hemR],
    [L.rCuffIn, -halfCuffL + hemR]
  ], 24);
  const cuffSleeve = markNamedPart(makeMesh('bp_arm_cuff', cuffSleeveGeo, matCuffCloth));
  cuffSleeve.rotation.x = Math.PI * 0.5;
  cuffGroup.add(cuffSleeve);
  cuffSleeveGeo.dispose();

  // Stitched fabric binding rims at front & rear cuff ends
  const rimGeo = new THREE.TorusGeometry(L.rCuffOut - L.cuffWall * 0.48, 0.0065 * S, 8, 22);
  for (const [rTag, rz] of [['front', halfCuffL - 0.003 * S], ['rear', -halfCuffL + 0.003 * S]]) {
    const rim = makeMesh(`bp_cuff_rim_${rTag}`, rimGeo, matCuffTrim);
    rim.position.set(0, 0, rz);
    cuffGroup.add(rim);
  }
  rimGeo.dispose();

  // Overlapping Velcro wrap flap conformed over the top-front quadrant of the cuff
  const flapGeo = makeCurvedPatch(L.cuffLen * 0.84, L.rCuffOut * 1.18, 0.006 * S, 0.0, 1.0 / (L.rCuffOut + 0.004 * S), {
    segX: 8, segY: 12
  });
  const cuffFlap = markNamedPart(makeMesh('bp_cuff_velcro_flap', flapGeo, matCuffTrim));
  cuffFlap.rotation.set(-Math.PI * 0.5, Math.PI * 0.5, 0);
  cuffFlap.position.set(0.002 * S, L.rCuffOut + 0.0035 * S, 0);
  cuffGroup.add(cuffFlap);
  flapGeo.dispose();

  // Printed Artery Indicator & Sizing Decal on top-outer cuff
  const decalPadGeo = makeRoundedBox(0.044 * S, 0.004 * S, 0.088 * S, 0.002 * S, 1, 2.5);
  const decalPad = makeMesh('bp_cuff_label_pad', decalPadGeo, matCuffTrim);
  decalPad.position.set(0.002 * S, L.rCuffOut + 0.006 * S, 0);
  cuffGroup.add(decalPad);
  decalPadGeo.dispose();

  mountSurfaceDecal('bp_cuff_artery_decal', decalPad, matCuffDecal, [0.038 * S, 0.078 * S], {
    face: '+y', surfaceOffset: 0.0025 * S, parent: cuffGroup
  });

  // Brushed stainless steel D-ring buckle on upper-left shoulder of cuff
  const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0038 * S, 8, 16);
  const dRing = markNamedPart(makeMesh('bp_cuff_d_ring', dRingGeo, matMetal));
  dRing.scale.set(0.75, 1.85, 0.9);
  dRing.position.set(-L.rCuffOut * 0.72, L.rCuffOut * 0.72, 0);
  dRing.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.25);
  cuffGroup.add(dRing);
  dRingGeo.dispose();

  const dLoopGeo = makeRoundedBox(0.014 * S, 0.012 * S, L.cuffLen * 0.54, 0.004 * S, 1, 2.4);
  const dLoop = makeMesh('bp_cuff_dring_loop', dLoopGeo, matCuffCloth);
  dLoop.position.set(-L.rCuffOut * 0.68, L.rCuffOut * 0.68, 0);
  dLoop.rotation.z = Math.PI * 0.25;
  cuffGroup.add(dLoop);
  dLoopGeo.dispose();

  // Bladder air port nipples on cuff inner-left flank
  const nippleGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.006 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const cuffPortMain = makeMesh('bp_cuff_port_main', nippleGeo, matRubber);
  cuffPortMain.rotation.z = Math.PI * 0.5;
  cuffPortMain.position.set(-L.rCuffOut + 0.004 * S, -L.rCuffOut * 0.28, 0.018 * S);
  cuffGroup.add(cuffPortMain);

  // ---- 4. Primary Rubber Air Hose (Monitor -> Arm Cuff) ----
  const cuffPortWorldX = L.cuffX - (L.rCuffOut + 0.004 * S) * Math.cos(0.22) - 0.018 * S * Math.sin(0.22);
  const cuffPortWorldY = L.rCuffOut - L.rCuffOut * 0.28;
  const cuffPortWorldZ = L.cuffZ + 0.018 * S * Math.cos(0.22) - (L.rCuffOut + 0.004 * S) * Math.sin(0.22);

  const mainTubePts = [
    [monPortX + 0.016 * S, monPortY, monPortZ],
    [monPortX + 0.032 * S, monPortY - 0.008 * S, monPortZ + 0.028 * S],
    [(monPortX + cuffPortWorldX) * 0.5, 0.014 * S, monPortZ + 0.056 * S],
    [cuffPortWorldX - 0.018 * S, cuffPortWorldY - 0.006 * S, cuffPortWorldZ + 0.022 * S],
    [cuffPortWorldX + 0.008 * S, cuffPortWorldY, cuffPortWorldZ]
  ];
  const mainTubeGeo = makeTaperedTube(mainTubePts, L.rTube, 20, 10, { capEnds: true });
  const mainTube = markNamedPart(makeMesh('bp_air_tube_main', mainTubeGeo, matRubber));
  animGroup.add(mainTube);
  mainTubeGeo.dispose();

  // ---- 5. Optional Manual Squeeze Bulb, Chrome Valve & Clip-On Aneroid Dial Gauge ----
  if (L.hasManualBulbGauge) {
    const cuffPortBulb = makeMesh('bp_cuff_port_bulb', nippleGeo, matRubber);
    cuffPortBulb.rotation.x = Math.PI * 0.5;
    cuffPortBulb.position.set(-L.rCuffOut * 0.30, -L.rCuffOut * 0.42, halfCuffL - 0.004 * S);
    cuffGroup.add(cuffPortBulb);

    // Sculpted pear-shaped rubber inflation bulb lying cleanly on y = 0
    const bulbGroup = makeGroup('bp_squeeze_bulb_group');
    bulbGroup.position.set(L.bulbX, L.rBulb, L.bulbZ);
    bulbGroup.rotation.y = -0.35;
    animGroup.add(bulbGroup);

    const bulbGeo = makeLatheProfile([
      [0, -L.bulbLen * 0.50],
      [0.008 * S, -L.bulbLen * 0.48],
      [L.rBulb * 0.72, -L.bulbLen * 0.34],
      [L.rBulb, -L.bulbLen * 0.12],
      [L.rBulb * 0.96, L.bulbLen * 0.10],
      [L.rBulb * 0.62, L.bulbLen * 0.32],
      [0.010 * S, L.bulbLen * 0.46],
      [0, L.bulbLen * 0.50]
    ], 18);
    const bulbMesh = markNamedPart(makeMesh('bp_squeeze_bulb', bulbGeo, matRubber));
    bulbMesh.rotation.x = Math.PI * 0.5;
    bulbGroup.add(bulbMesh);
    bulbGeo.dispose();

    // Rear brass/chrome check valve cap on bulb
    const endValveGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0], [0.011 * S, 0.006 * S], [0.008 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const endValve = makeMesh('bp_bulb_check_valve', endValveGeo, matMetal);
    endValve.rotation.x = Math.PI * 0.5;
    endValve.position.set(0, 0, L.bulbLen * 0.46);
    bulbGroup.add(endValve);
    endValveGeo.dispose();

    // Front air-release chrome valve body + knurled thumb screw
    const valveGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S], [0.008 * S, 0.022 * S], [0.006 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const releaseValve = markNamedPart(makeMesh('bp_air_release_valve', valveGeo, matMetal));
    releaseValve.rotation.x = -Math.PI * 0.5;
    releaseValve.position.set(0, 0, -L.bulbLen * 0.46);
    bulbGroup.add(releaseValve);
    valveGeo.dispose();

    const thumbScrewGeo = makeLatheProfile([
      [0, 0], [0.005 * S, 0], [0.005 * S, 0.010 * S], [0.010 * S, 0.012 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const thumbScrew = makeMesh('bp_valve_thumbscrew', thumbScrewGeo, matMetal);
    thumbScrew.position.set(0, 0.006 * S, -L.bulbLen * 0.58);
    bulbGroup.add(thumbScrew);
    thumbScrewGeo.dispose();

    // Secondary rubber air tube bridging squeeze bulb valve -> cuff front port
    const bulbTubePts = [
      [L.bulbX + Math.sin(0.35) * (L.bulbLen * 0.72), L.rBulb, L.bulbZ - Math.cos(0.35) * (L.bulbLen * 0.72)],
      [L.bulbX - 0.022 * S, 0.018 * S, L.bulbZ - 0.068 * S],
      [L.cuffX - 0.020 * S, L.rCuffOut * 0.56, L.cuffZ + halfCuffL + 0.016 * S],
      [L.cuffX - 0.016 * S, L.rCuffOut * 0.58, L.cuffZ + halfCuffL - 0.010 * S]
    ];
    const bulbTubeGeo = makeTaperedTube(bulbTubePts, L.rTube * 0.92, 16, 10, { capEnds: true });
    const bulbTube = makeMesh('bp_air_tube_bulb', bulbTubeGeo, matRubber);
    animGroup.add(bulbTube);
    bulbTubeGeo.dispose();

    // Clip-on Round Aneroid Pressure Dial Gauge anchored onto the cuff's outer-right shoulder
    const gaugeGroup = makeGroup('bp_aneroid_gauge_group');
    gaugeGroup.position.set(L.rCuffOut * 0.78, L.rCuffOut * 0.76, 0.016 * S);
    gaugeGroup.rotation.set(0.55, 0.25, -0.58);
    cuffGroup.add(gaugeGroup);

    // Chrome clip bracket bridging gauge into cuff
    makeStrutBetween('bp_gauge_clip_bracket', [0, -0.024 * S, 0], [0, 0.004 * S, 0], 0.007 * S, matMetal, {
      parent: gaugeGroup, embed: 0.006 * S
    });

    const gaugeBodyGeo = makeLatheProfile([
      [0, -0.010 * S],
      [L.rGauge * 0.84, -0.010 * S],
      [L.rGauge, -0.004 * S],
      [L.rGauge, 0.008 * S],
      [L.rGauge * 0.90, 0.011 * S],
      [L.rGauge * 0.86, 0.008 * S],
      [0, 0.008 * S]
    ], 22);
    const gaugeBody = markNamedPart(makeMesh('bp_aneroid_gauge', gaugeBodyGeo, matMetal));
    gaugeGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const dialDia = L.rGauge * 1.66;
    mountSurfaceDecal('bp_gauge_dial_decal', gaugeBody, matGaugeDialDecal, [dialDia, dialDia], {
      face: '+y', shape: 'circle', surfaceOffset: 0.002 * S, parent: gaugeGroup
    });

    const gaugeGlassGeo = makeLatheProfile([
      [0, 0.0105 * S], [L.rGauge * 0.85, 0.0105 * S], [L.rGauge * 0.88, 0.0125 * S], [0, 0.0135 * S]
    ], 18);
    const gaugeGlass = makeMesh('bp_gauge_glass', gaugeGlassGeo, matGlass, false);
    gaugeGroup.add(gaugeGlass);
    gaugeGlassGeo.dispose();
  }
  nippleGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', cuffGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.003 * S, L.monD * 0.5 - 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(monitorGroup, {
    name: 'col_bp_monitor',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cuffGroup, {
    name: 'col_bp_cuff',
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