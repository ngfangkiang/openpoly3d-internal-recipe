// Asset: medical_xray_viewer | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical floor-standing multi-bay X-ray radiograph illuminator with ergonomic console, film archive drawer, and articulated magnifier loupe.
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'medical_xray_viewer',
  name: 'Medical X-Ray Viewer',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'illuminated_display', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'xray', 'radiology', 'lightbox', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Ergonomic diagnostic console shelf for clipboards, tablets, or medical tools',
    interior_socket: 'Inside pull-out radiograph film archive drawer for folders or medical records',
    top_stack: 'Top housing deck of the X-ray lightbox for status beacons or small instruments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'surgical_teal', 'radiology_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasMagnifierArm: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Dual-Bay Clinical Viewer',
      values: { colorway: 'clinical_white', accentColor: '', panelCount: 2, hasMagnifierArm: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Bay Unit',
      values: { colorway: 'clinical_white', accentColor: '', panelCount: 1, hasMagnifierArm: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Triple-Bay Radiology Console',
      values: { colorway: 'radiology_slate', accentColor: '', panelCount: 3, hasMagnifierArm: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Darkroom Backlit Diagnosis',
      values: { colorway: 'radiology_slate', accentColor: '#00E5FF', panelCount: 2, hasMagnifierArm: false, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Surgical 3-Bay Array',
      values: { colorway: 'surgical_teal', accentColor: '#3FB950', panelCount: 3, hasMagnifierArm: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_examination_table',
    'medical_instrument_cart',
    'clinic_vital_monitor',
    'hospital_privacy_screen'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_teal', 'radiology_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelCount = clampInt(options.panelCount, 1, 3, 2);
  const hasMagnifierArm = options.hasMagnifierArm !== undefined ? Boolean(options.hasMagnifierArm) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelCount, hasMagnifierArm, openAmount, nightMode, scale: S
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
    clinical_white:  { shell: '#E9EFF4', trim: '#C6D2DC', dark: '#3A434E', steel: '#BCC7D2', rubber: '#2B3038', led: '#00D4FF', screenGlow: '#BEEBFF' },
    surgical_teal:   { shell: '#D9ECEA', trim: '#4F9A94', dark: '#2E4548', steel: '#C0CCD4', rubber: '#263234', led: '#3FB950', screenGlow: '#C6F4EE' },
    radiology_slate: { shell: '#545E6B', trim: '#38404B', dark: '#242931', steel: '#AEB9C6', rubber: '#1E2229', led: '#00E5FF', screenGlow: '#B8E4FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const screenGlowHex = resolveHex(accentColor, pal.screenGlow);

  const bayW = 0.36 * S;
  const bayH = 0.41 * S;
  const bayGap = 0.028 * S;
  const bezelPadX = 0.052 * S;
  const boxW = panelCount * bayW + (panelCount - 1) * bayGap + bezelPadX * 2;
  const boxH = 0.56 * S;
  const boxD = 0.115 * S;
  const shelfH = 0.78 * S;
  const shelfW = Math.max(0.64 * S, boxW * 0.86);
  const shelfD = 0.46 * S;
  const shelfThick = 0.036 * S;
  const casterH = 0.064 * S;
  const baseFrameH = 0.046 * S;
  const baseW = Math.max(0.62 * S, boxW * 0.82);
  const baseD = 0.54 * S;
  const stanchionHalfX = Math.max(0.21 * S, boxW * 0.34);
  const boxPivotY = shelfH + 0.24 * S;
  const boxPivotZ = -shelfD * 0.24;
  const drawerW = Math.min(0.46 * S, shelfW - 0.14 * S);
  const drawerH = 0.092 * S;
  const drawerD = shelfD - 0.11 * S;
  const drawerStroke = 0.25 * S;
  const drawerY = shelfH - shelfThick - drawerH * 0.5 - 0.016 * S;

  const L = strictLayout({
    S, panelCount, hasMagnifierArm, bayW, bayH, bayGap, bezelPadX,
    boxW, boxH, boxD, shelfH, shelfW, shelfD, shelfThick,
    casterH, baseFrameH, baseW, baseD, stanchionHalfX,
    boxPivotY, boxPivotZ, drawerW, drawerH, drawerD, drawerStroke, drawerY,
    rCaster: 0.024 * S, rStanchion: 0.022 * S, rKnob: 0.015 * S, rLens: 0.072 * S, rLed: 0.008 * S
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matShell = makeMat('mat_xray_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.40, metalness: 0.04, clearcoat: 0.22,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'none'
  });
  const matTrim = makeMat('mat_xray_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.06, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_xray_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matSteel = makeMat('mat_xray_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_xray_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matFolder = makeMat('mat_xray_folder', 'cloth_accent', {
    color: '#4E7EA3', roughness: 0.72, metalness: 0.02
  });
  const matGlass = makeMat('mat_xray_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_xray_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const makeRadiographMat = (name, scanKind) => makeCanvasDecal(name, (ctx2d, w, h) => {
    const bgGrad = ctx2d.createRadialGradient(w * 0.5, h * 0.48, w * 0.06, w * 0.5, h * 0.5, w * 0.62);
    bgGrad.addColorStop(0, '#1B3850');
    bgGrad.addColorStop(0.75, '#0F2233');
    bgGrad.addColorStop(1, '#08131E');
    ctx2d.fillStyle = bgGrad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(170, 224, 255, 0.38)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = 'rgba(205, 240, 255, 0.82)';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(scanKind === 'chest' ? 'PA CHEST · 120kV' : (scanKind === 'hand' ? 'EXTREMITY · 55kV' : 'CRANIAL · 85kV'), 26, 42, w - 90);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('L', w - 28, 46, 36);

    ctx2d.save();
    if (scanKind === 'chest') {
      ctx2d.fillStyle = 'rgba(220, 244, 255, 0.72)';
      for (let v = 0; v < 11; v++) {
        ctx2d.fillRect(w * 0.47, h * 0.16 + v * 28, w * 0.06, 20);
      }
      ctx2d.strokeStyle = 'rgba(210, 240, 255, 0.68)';
      ctx2d.lineWidth = 10;
      ctx2d.lineCap = 'round';
      for (const sgn of [-1, 1]) {
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 + sgn * 16, h * 0.18);
        ctx2d.quadraticCurveTo(w * 0.5 + sgn * 84, h * 0.14, w * 0.5 + sgn * 162, h * 0.22);
        ctx2d.stroke();
      }
      ctx2d.lineWidth = 11;
      for (let r = 0; r < 7; r++) {
        const ry = h * 0.24 + r * 36;
        const spread = 132 + Math.sin((r / 6) * Math.PI) * 34;
        for (const sgn of [-1, 1]) {
          ctx2d.strokeStyle = `rgba(200, 238, 255, ${0.62 - r * 0.04})`;
          ctx2d.beginPath();
          ctx2d.moveTo(w * 0.5 + sgn * 18, ry);
          ctx2d.quadraticCurveTo(w * 0.5 + sgn * spread, ry - 12, w * 0.5 + sgn * (spread * 0.84), ry + 26);
          ctx2d.stroke();
        }
      }
      ctx2d.fillStyle = 'rgba(185, 226, 248, 0.34)';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.55, h * 0.56, 56, 72, -0.18, 0, Math.PI * 2);
      ctx2d.fill();
    } else if (scanKind === 'hand') {
      ctx2d.strokeStyle = 'rgba(214, 244, 255, 0.78)';
      ctx2d.lineCap = 'round';
      ctx2d.lineWidth = 22;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.44, h * 0.88);
      ctx2d.lineTo(w * 0.45, h * 0.72);
      ctx2d.moveTo(w * 0.56, h * 0.88);
      ctx2d.lineTo(w * 0.55, h * 0.72);
      ctx2d.stroke();
      const fingers = [
        [0.34, 0.64, 0.24, 0.42, 0.20, 0.30],
        [0.42, 0.62, 0.39, 0.36, 0.38, 0.20],
        [0.50, 0.61, 0.50, 0.32, 0.50, 0.15],
        [0.58, 0.62, 0.61, 0.36, 0.62, 0.21],
        [0.65, 0.65, 0.72, 0.44, 0.76, 0.33]
      ];
      for (const [x0, y0, x1, y1, x2, y2] of fingers) {
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(w * x0, h * y0);
        ctx2d.lineTo(w * x1, h * y1);
        ctx2d.stroke();
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * x1, h * y1 - 8);
        ctx2d.lineTo(w * x2, h * y2);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = 'rgba(200, 238, 255, 0.42)';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.50, h * 0.67, 74, 34, 0, 0, Math.PI * 2);
      ctx2d.fill();
    } else {
      ctx2d.strokeStyle = 'rgba(215, 244, 255, 0.76)';
      ctx2d.lineWidth = 18;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.50, h * 0.40, 118, 128, 0, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = 'rgba(18, 42, 62, 0.85)';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.39, h * 0.44, 30, 24, 0, 0, Math.PI * 2);
      ctx2d.ellipse(w * 0.61, h * 0.44, 30, 24, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = 'rgba(205, 238, 255, 0.70)';
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.50, h * 0.60, 62, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx2d.stroke();
      for (let v = 0; v < 4; v++) {
        ctx2d.fillStyle = 'rgba(210, 240, 255, 0.64)';
        ctx2d.fillRect(w * 0.45, h * 0.72 + v * 22, w * 0.10, 14);
      }
    }
    ctx2d.restore();

    ctx2d.fillStyle = 'rgba(190, 232, 255, 0.72)';
    ctx2d.font = '16px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CLINIC-RAD // 100mm SCALE', 26, h - 24, w - 52);
  }, {
    width: 512, height: 512, roughness: 0.22, metalness: 0.04, transparent: false,
    emissive: screenGlowHex, emissiveIntensity: nightMode ? 0.88 : 0.22,
    dayEmissive: screenGlowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: screenGlowHex, nightEmissiveIntensity: 0.88,
    nightUseAccent: false
  });

  const scanKinds = panelCount === 1 ? ['chest'] : (panelCount === 2 ? ['chest', 'hand'] : ['chest', 'hand', 'skull']);
  const radiographMats = scanKinds.map((kind, idx) => makeRadiographMat(`mat_xray_film_${idx + 1}`, kind));

  const matSpecDecal = makeCanvasDecal('mat_xray_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BB2C4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8F2FA';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MED-LUX XRV-300', 18, 36, w - 36);
    ctx2d.fillStyle = '#9EC4DC';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('LED 6500K · 4500 cd/m2', 18, 66, w - 36);
    ctx2d.fillText('100-240V ~ 50/60Hz CE', 18, 92, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.screenGlow);
    if (matByName.mat_xray_shell) matByName.mat_xray_shell.color.set(p.shell);
    if (matByName.mat_xray_trim) matByName.mat_xray_trim.color.set(p.trim);
    if (matByName.mat_xray_dark) matByName.mat_xray_dark.color.set(p.dark);
    if (matByName.mat_xray_steel) matByName.mat_xray_steel.color.set(p.steel);
    if (matByName.mat_xray_rubber) matByName.mat_xray_rubber.color.set(p.rubber);
    if (matByName.mat_xray_led) {
      matByName.mat_xray_led.color.set(lHex);
      setDayEmissive(matByName.mat_xray_led, lHex, 0.28);
      setNightEmissive(matByName.mat_xray_led, lHex, 1.45);
    }
    for (let i = 1; i <= 3; i++) {
      const fMat = matByName[`mat_xray_film_${i}`];
      if (fMat) {
        setDayEmissive(fMat, sHex, 0.22);
        setNightEmissive(fMat, sHex, 0.88);
      }
    }
  });

  // 1. Mobile Medical Base Frame & Locking Casters (Floor-Grounded at y = 0)
  const baseY = L.casterH + L.baseFrameH * 0.5;
  const crossBeam = markNamedPart(makeMesh('xray_base_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.08 * S, L.baseFrameH, 0.075 * S, 0.012 * S, 2, smooth)), matShell));
  crossBeam.position.set(0, baseY, -0.02 * S);
  animGroup.add(crossBeam);

  const casterWheelGeo = makeLatheProfile([[0, -0.014 * S], [L.rCaster, -0.014 * S], [L.rCaster, 0.014 * S], [0, 0.014 * S]], 12);
  casterWheelGeo.rotateZ(Math.PI * 0.5);
  const casterStemGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.016 * S, 0.032 * S], [0, 0.032 * S]], 10);

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const runnerX = sx * (L.baseW * 0.5 - 0.042 * S);
    const runner = markNamedPart(makeMesh(`xray_base_runner_${tagX}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseFrameH, L.baseD, 0.014 * S, 2, smooth)), matShell));
    runner.position.set(runnerX, baseY, 0);
    animGroup.add(runner);

    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const cz = sz * (L.baseD * 0.5 - 0.055 * S);
      const wheel = makeMesh(`xray_caster_wheel_${tagX}_${tagZ}`, casterWheelGeo, matRubber);
      wheel.position.set(runnerX, L.rCaster, cz);
      const fork = makeMesh(`xray_caster_fork_${tagX}_${tagZ}`, makeRoundedBox(0.038 * S, 0.030 * S, 0.038 * S, 0.006 * S, 1, 2.6), matSteel);
      fork.position.set(runnerX, L.rCaster + 0.020 * S, cz);
      const stem = makeMesh(`xray_caster_stem_${tagX}_${tagZ}`, casterStemGeo, matDark);
      stem.position.set(runnerX, L.casterH - 0.014 * S, cz);
      animGroup.add(wheel, fork, stem);
    }

    const colX = sx * L.stanchionHalfX;
    const colH = L.boxPivotY - baseY + 0.04 * S;
    const colGeo = makeLatheProfile([[0, 0], [L.rStanchion * 1.25, 0], [L.rStanchion, 0.04 * S], [L.rStanchion, colH], [0, colH]], 12);
    const stanchion = markNamedPart(makeMesh(`xray_stanchion_${tagX}`, colGeo, matSteel));
    stanchion.position.set(colX, baseY + L.baseFrameH * 0.35, L.boxPivotZ);
    animGroup.add(stanchion);
    colGeo.dispose();

    makeStrutBetween(
      `xray_base_gusset_${tagX}`,
      [runnerX, baseY + 0.010 * S, 0.06 * S],
      [colX, baseY + 0.22 * S, L.boxPivotZ],
      0.014 * S, matDark, { parent: animGroup, embed: 0.016 * S }
    );

    const yokeBracket = makeMesh(`xray_yoke_bracket_${tagX}`, bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.088 * S, 0.072 * S, 0.010 * S, 2, smooth)), matDark);
    yokeBracket.position.set(colX, L.boxPivotY, L.boxPivotZ);
    animGroup.add(yokeBracket);
  }
  casterWheelGeo.dispose();
  casterStemGeo.dispose();

  const lowerRail = makeMesh('xray_lower_stretcher', makeRoundedBox(L.stanchionHalfX * 2 + 0.02 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.6), matDark);
  lowerRail.position.set(0, baseY + 0.24 * S, L.boxPivotZ);
  animGroup.add(lowerRail);

  const cableChannel = makeMesh('xray_rear_cable_channel', makeRoundedBox(0.036 * S, L.boxPivotY - baseY - 0.12 * S, 0.026 * S, 0.006 * S, 1, 2.6), matRubber);
  cableChannel.position.set(0, baseY + (L.boxPivotY - baseY) * 0.48, L.boxPivotZ - 0.024 * S);
  animGroup.add(cableChannel);

  // 2. Ergonomic Diagnostic Shelf & Pull-Out Film Archive Drawer
  const shelfMesh = markNamedPart(makeMesh('xray_console_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfThick, L.shelfD, 0.012 * S, 2, smooth)), matShell));
  shelfMesh.position.set(0, L.shelfH - L.shelfThick * 0.5, 0.04 * S);
  animGroup.add(shelfMesh);

  const shelfPad = makeMesh('xray_shelf_mat', makeRoundedBox(L.shelfW - 0.08 * S, 0.008 * S, L.shelfD * 0.62, 0.004 * S, 1, 2.6), matTrim);
  shelfPad.position.set(0, L.shelfH + 0.004 * S, 0.08 * S);
  animGroup.add(shelfPad);

  const rearHandleBar = makeMesh('xray_rear_push_handle', makeRoundedBox(L.shelfW * 0.68, 0.022 * S, 0.022 * S, 0.009 * S, 1, 2.6), matSteel);
  rearHandleBar.position.set(0, L.shelfH + 0.025 * S, -L.shelfD * 0.5 - 0.018 * S);
  animGroup.add(rearHandleBar);
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `xray_push_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.shelfW * 0.28, L.shelfH - 0.012 * S, -L.shelfD * 0.5 + 0.05 * S],
      [sx * L.shelfW * 0.28, L.shelfH + 0.025 * S, -L.shelfD * 0.5 - 0.018 * S],
      0.010 * S, matDark, { parent: animGroup, embed: 0.010 * S }
    );
  }

  const drawerHousing = makeMesh('xray_drawer_housing', makeRecessedPanel(L.drawerW + 0.044 * S, L.drawerH + 0.032 * S, L.drawerD + 0.03 * S, 0.018 * S, L.drawerD * 0.85, 0.008 * S, { upAxis: '+z' }), matTrim);
  drawerHousing.position.set(0, L.drawerY, 0.04 * S);
  animGroup.add(drawerHousing);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_film_pivot', animGroup, [0, L.drawerY, 0.04 * S + (L.drawerD + 0.03 * S) * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('xray_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matShell));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('xray_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.008 * S, 2, smooth)), matShell);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh('xray_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matSteel);
  drawerPull.position.set(0, 0, 0.026 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  for (let f = 0; f < 3; f++) {
    const folder = makeMesh(`xray_drawer_folder_${f + 1}`, makeRoundedBox(L.drawerW - 0.06 * S, 0.006 * S, L.drawerD - 0.06 * S, 0.002 * S, 1, 2.4), matFolder);
    folder.position.set((f - 1) * 0.008 * S, -L.drawerH * 0.24 + f * 0.011 * S, -L.drawerD * 0.5);
    drawerOff.add(folder);
  }

  // 3. Articulated Multi-Bay X-Ray Lightbox Housing
  const viewerTiltPivot = markNamedPart(mountPivotAtLocal('viewer_tilt_pivot', animGroup, [0, L.boxPivotY, L.boxPivotZ], {
    role: 'viewer_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 12] }
  }));
  const viewerTiltOff = makeOffsetGroup(viewerTiltPivot, 'viewer_tilt_offset', { rot: [-0.05, 0, 0] });

  const boxCenterY = L.boxH * 0.5 - 0.05 * S;
  const boxBody = markNamedPart(makeMesh('xray_lightbox_body', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.022 * S, 2, smooth)), matShell));
  boxBody.position.set(0, boxCenterY, 0);
  viewerTiltOff.add(boxBody);

  const ctrlFascia = makeMesh('xray_control_fascia', makeRoundedBox(L.boxW - 0.04 * S, 0.056 * S, 0.016 * S, 0.006 * S, 1, 2.6), matTrim);
  ctrlFascia.position.set(0, boxCenterY - L.boxH * 0.5 + 0.044 * S, L.boxD * 0.5 + 0.006 * S);
  viewerTiltOff.add(ctrlFascia);

  const clipRail = makeMesh('xray_top_clip_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.06 * S, 0.026 * S, 0.024 * S, 0.007 * S, 1, 2.6)), matSteel);
  clipRail.position.set(0, boxCenterY + L.boxH * 0.5 - 0.032 * S, L.boxD * 0.5 + 0.010 * S);
  viewerTiltOff.add(clipRail);

  const knobGeo = makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob * 0.92, 0.018 * S], [0, 0.018 * S]], 12);
  knobGeo.rotateX(Math.PI * 0.5);
  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);

  for (let i = 0; i < panelCount; i++) {
    const bx = (i - (panelCount - 1) * 0.5) * (L.bayW + L.bayGap);
    const bayY = boxCenterY + 0.016 * S;

    const bayFrame = markNamedPart(makeMesh(`xray_bay_frame_${i + 1}`, makeRecessedPanel(L.bayW, L.bayH, 0.024 * S, 0.015 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matDark));
    bayFrame.position.set(bx, bayY, L.boxD * 0.5 + 0.005 * S);
    viewerTiltOff.add(bayFrame);

    const screenPlate = makeMesh(`xray_screen_plate_${i + 1}`, makeRoundedBox(L.bayW - 0.036 * S, L.bayH - 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.6), matDark);
    screenPlate.position.set(bx, bayY, L.boxD * 0.5 + 0.002 * S);
    viewerTiltOff.add(screenPlate);

    mountSurfaceDecal(`xray_radiograph_decal_${i + 1}`, screenPlate, radiographMats[i], [L.bayW - 0.044 * S, L.bayH - 0.044 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: viewerTiltOff
    });

    const glassPane = makeMesh(`xray_diffuser_glass_${i + 1}`, makeRoundedBox(L.bayW - 0.034 * S, L.bayH - 0.034 * S, 0.004 * S, 0.002 * S, 1, 2.4), matGlass, false);
    glassPane.position.set(bx, bayY, L.boxD * 0.5 + 0.014 * S);
    viewerTiltOff.add(glassPane);

    for (const cx of [-0.09 * S, 0.09 * S]) {
      const clipTab = makeMesh(`xray_film_clip_${i + 1}_${cx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.6), matDark);
      clipTab.position.set(bx + cx, boxCenterY + L.boxH * 0.5 - 0.032 * S, L.boxD * 0.5 + 0.024 * S);
      viewerTiltOff.add(clipTab);
    }

    const dimmerKnob = makeMesh(`xray_dimmer_knob_${i + 1}`, knobGeo, matSteel);
    dimmerKnob.position.set(bx - 0.06 * S, boxCenterY - L.boxH * 0.5 + 0.044 * S, L.boxD * 0.5 + 0.014 * S);
    const powerLed = makeMesh(`xray_bay_led_${i + 1}`, ledGeo, matLed, false);
    powerLed.position.set(bx + 0.06 * S, boxCenterY - L.boxH * 0.5 + 0.044 * S, L.boxD * 0.5 + 0.017 * S);
    viewerTiltOff.add(dimmerKnob, powerLed);
  }
  knobGeo.dispose();
  ledGeo.dispose();

  // 4. Back 3/4 Service Hatch, Ventilation Louvers & Clinical Spec Plate
  const rearHatch = markNamedPart(makeMesh('xray_rear_service_hatch', makeRecessedPanel(L.boxW * 0.62, L.boxH * 0.56, 0.020 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }), matTrim));
  rearHatch.rotation.y = Math.PI;
  rearHatch.position.set(0, boxCenterY - 0.04 * S, -L.boxD * 0.5 - 0.004 * S);
  viewerTiltOff.add(rearHatch);

  for (let v = 0; v < 4; v++) {
    const ventSlat = makeMesh(`xray_rear_vent_${v + 1}`, makeRoundedBox(L.boxW * 0.58, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6), matDark);
    ventSlat.position.set(0, boxCenterY + L.boxH * 0.28 + v * 0.026 * S, -L.boxD * 0.5 - 0.006 * S);
    viewerTiltOff.add(ventSlat);
  }

  const specPlate = makeMesh('xray_rear_spec_plate', makeRoundedBox(0.16 * S, 0.08 * S, 0.008 * S, 0.002 * S, 1, 2.4), matDark);
  mountOnBounds(specPlate, boxBody, '-z', 0.002 * S, [0, -L.boxH * 0.10, 0], viewerTiltOff);
  mountSurfaceDecal('xray_rear_spec_decal', specPlate, matSpecDecal, [0.148 * S, 0.072 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: viewerTiltOff
  });

  // 5. Optional Articulated Side Magnifying Loupe Arm (Hero Asymmetry)
  if (hasMagnifierArm) {
    const loupePivot = markNamedPart(mountPivotAtLocal('loupe_arm_pivot', viewerTiltOff, [L.boxW * 0.5 + 0.010 * S, boxCenterY + 0.04 * S, 0.010 * S], {
      role: 'magnifier_arm',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-75, 45] }
    }));
    const loupeOff = makeOffsetGroup(loupePivot, 'loupe_arm_offset', { rot: [0, 0.24, 0] });

    const clampMount = makeMesh('xray_loupe_clamp', makeRoundedBox(0.032 * S, 0.064 * S, 0.048 * S, 0.008 * S, 1, 2.6), matDark);
    loupeOff.add(clampMount);

    const elbowPos = [0.11 * S, 0.04 * S, 0.14 * S];
    const lensCenter = [0.02 * S, 0.01 * S, 0.26 * S];
    makeStrutBetween('xray_loupe_arm_1', [0, 0, 0], elbowPos, 0.009 * S, matSteel, { parent: loupeOff, embed: 0.010 * S });
    makeStrutBetween('xray_loupe_arm_2', elbowPos, lensCenter, 0.008 * S, matSteel, { parent: loupeOff, embed: 0.010 * S });

    const elbowKnuckle = makeMesh('xray_loupe_knuckle', new THREE.SphereGeometry(0.016 * S, 10, 8), matDark);
    elbowKnuckle.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
    const lensRim = markNamedPart(makeMesh('xray_loupe_rim', new THREE.TorusGeometry(L.rLens, 0.011 * S, 10, 20), matDark));
    lensRim.position.set(lensCenter[0], lensCenter[1], lensCenter[2]);
    const lensDiskGeo = makeLatheProfile([[0, -0.004 * S], [L.rLens - 0.006 * S, -0.004 * S], [L.rLens - 0.006 * S, 0.004 * S], [0, 0.004 * S]], 16);
    lensDiskGeo.rotateX(Math.PI * 0.5);
    const lensDisk = makeMesh('xray_loupe_glass', lensDiskGeo, matGlass, false);
    lensDisk.position.set(lensCenter[0], lensCenter[1], lensCenter[2]);
    loupeOff.add(elbowKnuckle, lensRim, lensDisk);
    lensDiskGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.shelfH, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', viewerTiltOff, [0, boxCenterY + L.boxH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([crossBeam, shelfMesh, drawerHousing], {
    name: 'col_xray_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(viewerTiltOff, {
    name: 'col_xray_lightbox',
    type: 'box',
    parentNode: viewerTiltPivot,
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