// Asset: hospital_xray_board | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ergonomic mobile hospital X-ray illuminator stand with dual radiograph display, sliding archive drawer & hinged glare hood.
// Archetype: #10 ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)

export const meta = {
  id: 'hospital_xray_board',
  name: 'Hospital X-Ray Board',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['medical_workstation', 'xray_illuminator', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'xray', 'lightbox', 'radiology', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the integrated ergonomic film tray shelf for charts, markers, or diagnostic tools',
    interior_socket: 'Inside the sliding radiology film-archive drawer for X-ray folders or medical pickups',
    slot_1: 'Left illuminated radiograph bay mount for diagnostic overlays or status markers',
    slot_2: 'Right illuminated radiograph bay mount for diagnostic overlays or status markers'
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
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.36,
      step: 0.08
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
      step: 0.2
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
      label: 'Clinical White Radiology Stand',
      values: { colorway: 'clinical_white', accentColor: '', boardWidth: 1.12, hasMagnifierArm: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Illuminator',
      values: { colorway: 'surgical_teal', accentColor: '', boardWidth: 0.88, hasMagnifierArm: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Radiology Suite',
      values: { colorway: 'radiology_slate', accentColor: '', boardWidth: 1.36, hasMagnifierArm: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Darkroom Illuminated Mode',
      values: { colorway: 'radiology_slate', accentColor: '#00E5FF', boardWidth: 1.20, hasMagnifierArm: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Surgical Viewer',
      values: { colorway: 'surgical_teal', accentColor: '#38D9A9', boardWidth: 1.04, hasMagnifierArm: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_iv_stand',
    'clinic_examination_bed',
    'medical_crash_cart',
    'radiology_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_teal', 'radiology_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.88, 1.36, 1.12);
  const hasMagnifierArm = options.hasMagnifierArm !== undefined ? Boolean(options.hasMagnifierArm) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasMagnifierArm, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });
  const smooth = roleProfile.smoothness || 2.45;
  const weather = roleProfile.weatheringPreset || 'none';

  const PALETTES = {
    clinical_white:  { shell: '#EDF2F6', frame: '#485461', steel: '#C2CDD8', accent: '#2A8F9D', rubber: '#2C3138', folder: '#E2C285', led: '#00E5FF', screen: '#D8F5FF' },
    surgical_teal:   { shell: '#DCECEB', frame: '#364A52', steel: '#BAC7D2', accent: '#1F7A8C', rubber: '#282E34', folder: '#D9B67A', led: '#38D9A9', screen: '#D2F7F0' },
    radiology_slate: { shell: '#56606E', frame: '#2E343E', steel: '#B4C0CC', accent: '#3A7BD5', rubber: '#22262C', folder: '#C9A86A', led: '#4CC9F0', screen: '#CEEFFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const boardW = boardWidth * S;
  const boardH = 0.68 * S;
  const boardD = 0.135 * S;
  const bezelW = 0.052 * S;
  const recessD = 0.036 * S;
  const rCaster = 0.038 * S;
  const baseBeamY = rCaster * 2 + 0.022 * S;
  const baseRunnerD = 0.54 * S;
  const colX = boardW * 0.36;
  const colZ = -0.055 * S;
  const shelfY = 0.78 * S;
  const shelfW = boardW * 0.86;
  const shelfD = 0.36 * S;
  const shelfThick = 0.034 * S;
  const drawerW = Math.min(boardW * 0.56, 0.58 * S);
  const drawerH = 0.095 * S;
  const drawerD = 0.27 * S;
  const drawerStroke = 0.22 * S;
  const drawerY = shelfY - shelfThick - drawerH * 0.5 - 0.008 * S;
  const boardCenterY = 1.32 * S;
  const boardTopY = boardCenterY + boardH * 0.5;
  const boardFrontZ = boardD * 0.5;
  const boardBackZ = -boardD * 0.5;

  const L = strictLayout({
    S, boardW, boardH, boardD, bezelW, recessD, rCaster, baseBeamY, baseRunnerD,
    colX, colZ, shelfY, shelfW, shelfD, shelfThick,
    drawerW, drawerH, drawerD, drawerStroke, drawerY,
    boardCenterY, boardTopY, boardFrontZ, boardBackZ,
    hasMagnifierArm
  });

  const matShell = makeMat('mat_xray_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, weathering: weather
  });
  const matFrame = makeMat('mat_xray_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.74, weathering: weather
  });
  const matSteel = makeMat('mat_xray_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_xray_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.38, metalness: 0.08
  });
  const matRubber = makeMat('mat_xray_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matFolder = makeMat('mat_xray_folder', 'cloth_accent', {
    color: pal.folder, roughness: 0.78, metalness: 0.02
  });
  const matGlass = makeMat('mat_xray_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLed = makeMat('mat_xray_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matXrayScreen = makeCanvasDecal('mat_xray_screen_decal', (ctx2d, w, h) => {
    const bgGrad = ctx2d.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#EBF9FF');
    bgGrad.addColorStop(0.5, '#D7F3FF');
    bgGrad.addColorStop(1, '#E6F7FF');
    ctx2d.fillStyle = bgGrad;
    ctx2d.fillRect(0, 0, w, h);

    const drawFilmFrame = (fx, fy, fw, fh, title, sideTag) => {
      ctx2d.fillStyle = '#0D1720';
      ctx2d.fillRect(fx, fy, fw, fh);
      ctx2d.strokeStyle = '#2B4254';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(fx + 2, fy + 2, fw - 4, fh - 4);
      ctx2d.fillStyle = '#9BE5FF';
      ctx2d.font = 'bold 12px monospace';
      ctx2d.fillText(title, fx + 10, fy + 18, fw - 44);
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText(sideTag, fx + fw - 24, fy + 20, 18);
      ctx2d.strokeStyle = 'rgba(155, 229, 255, 0.45)';
      ctx2d.lineWidth = 1.5;
      for (let t = 0; t < 8; t++) {
        const ty = fy + 44 + t * 18;
        ctx2d.beginPath();
        ctx2d.moveTo(fx + fw - 12, ty);
        ctx2d.lineTo(fx + fw - (t % 2 === 0 ? 4 : 7), ty);
        ctx2d.stroke();
      }
    };

    const margin = 16;
    const gap = 20;
    const fw = (w - margin * 2 - gap) * 0.5;
    const fh = h - margin * 2;

    // Left Film: Thoracic Chest Radiograph
    const lx = margin;
    const ly = margin;
    drawFilmFrame(lx, ly, fw, fh, 'PA CHEST · 120kV', 'R');
    const cx = lx + fw * 0.5;
    const cy = ly + fh * 0.55;

    ctx2d.fillStyle = 'rgba(120, 195, 225, 0.20)';
    ctx2d.beginPath();
    ctx2d.ellipse(cx - fw * 0.17, cy, fw * 0.18, fh * 0.30, -0.1, 0, Math.PI * 2);
    ctx2d.ellipse(cx + fw * 0.17, cy, fw * 0.18, fh * 0.30, 0.1, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = 'rgba(215, 245, 255, 0.72)';
    for (let v = 0; v < 9; v++) {
      ctx2d.fillRect(cx - 7, ly + 36 + v * 17, 14, 11);
    }

    ctx2d.strokeStyle = 'rgba(220, 248, 255, 0.78)';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 8, ly + 44);
    ctx2d.quadraticCurveTo(cx - fw * 0.24, ly + 34, cx - fw * 0.38, ly + 52);
    ctx2d.moveTo(cx + 8, ly + 44);
    ctx2d.quadraticCurveTo(cx + fw * 0.24, ly + 34, cx + fw * 0.38, ly + 52);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    for (let r = 0; r < 7; r++) {
      const ry = ly + 58 + r * 17;
      const span = fw * (0.28 + Math.sin((r + 1) * 0.42) * 0.11);
      ctx2d.strokeStyle = `rgba(205, 242, 255, ${0.72 - r * 0.04})`;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 6, ry);
      ctx2d.quadraticCurveTo(cx - span * 0.65, ry - 6, cx - span, ry + 10);
      ctx2d.moveTo(cx + 6, ry);
      ctx2d.quadraticCurveTo(cx + span * 0.65, ry - 6, cx + span, ry + 10);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = 'rgba(185, 232, 250, 0.42)';
    ctx2d.beginPath();
    ctx2d.ellipse(cx + 12, cy + 16, fw * 0.11, fh * 0.14, 0.25, 0, Math.PI * 2);
    ctx2d.fill();

    // Right Film: Hand AP Diagnostic Radiograph
    const rx = margin + fw + gap;
    const ry = margin;
    drawFilmFrame(rx, ry, fw, fh, 'HAND AP · 55kV', 'L');
    const hx = rx + fw * 0.48;
    const hy = ry + fh * 0.76;

    ctx2d.strokeStyle = 'rgba(220, 248, 255, 0.80)';
    ctx2d.lineCap = 'round';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(hx - 14, ry + fh - 10);
    ctx2d.lineTo(hx - 10, hy + 8);
    ctx2d.moveTo(hx + 12, ry + fh - 10);
    ctx2d.lineTo(hx + 9, hy + 8);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(215, 245, 255, 0.75)';
    for (let c = -2; c <= 2; c++) {
      ctx2d.beginPath();
      ctx2d.arc(hx + c * 9, hy - 2 + Math.abs(c) * 2, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }

    const fingers = [
      { dx: -44, len: 54, w: 6.5 },
      { dx: -22, len: 88, w: 6.0 },
      { dx: -2,  len: 102, w: 6.2 },
      { dx: 18,  len: 92, w: 5.8 },
      { dx: 36,  len: 72, w: 5.2 }
    ];
    for (const f of fingers) {
      ctx2d.lineWidth = f.w;
      ctx2d.strokeStyle = 'rgba(222, 249, 255, 0.84)';
      ctx2d.beginPath();
      ctx2d.moveTo(hx + f.dx * 0.35, hy - 8);
      ctx2d.lineTo(hx + f.dx * 0.72, hy - f.len * 0.52);
      ctx2d.stroke();
      ctx2d.lineWidth = f.w * 0.78;
      ctx2d.beginPath();
      ctx2d.moveTo(hx + f.dx * 0.76, hy - f.len * 0.58);
      ctx2d.lineTo(hx + f.dx, hy - f.len);
      ctx2d.stroke();
    }
  }, {
    width: 512,
    height: 256,
    roughness: 0.16,
    metalness: 0.04,
    transparent: false,
    emissive: pal.screen,
    emissiveIntensity: nightMode ? 1.25 : 0.38,
    dayEmissive: pal.screen,
    dayEmissiveIntensity: 0.38,
    nightEmissive: pal.screen,
    nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_xray_shell) matByName.mat_xray_shell.color.set(p.shell);
    if (matByName.mat_xray_frame) matByName.mat_xray_frame.color.set(p.frame);
    if (matByName.mat_xray_steel) matByName.mat_xray_steel.color.set(p.steel);
    if (matByName.mat_xray_accent) matByName.mat_xray_accent.color.set(p.accent);
    if (matByName.mat_xray_folder) matByName.mat_xray_folder.color.set(p.folder);
    if (matByName.mat_xray_led) {
      matByName.mat_xray_led.color.set(lHex);
      setDayEmissive(matByName.mat_xray_led, lHex, 0.28);
      setNightEmissive(matByName.mat_xray_led, lHex, 1.45);
    }
    if (matByName.mat_xray_screen_decal) {
      setDayEmissive(matByName.mat_xray_screen_decal, p.screen, 0.38);
      setNightEmissive(matByName.mat_xray_screen_decal, p.screen, 1.25);
    }
  });

  // 1. Mobile H-Frame Base & Locking Medical Casters
  const baseCollidersGroup = makeGroup('xray_stand_base_group');
  animGroup.add(baseCollidersGroup);

  const runnerGeo = makeRoundedBox(0.068 * S, 0.048 * S, L.baseRunnerD, 0.012 * S, 2, smooth);
  const wheelGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rCaster * 0.88, -0.018 * S],
    [L.rCaster, -0.011 * S],
    [L.rCaster, 0.011 * S],
    [L.rCaster * 0.88, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const hubGeo = makeLatheProfile([
    [0, -0.021 * S],
    [L.rCaster * 0.42, -0.021 * S],
    [L.rCaster * 0.42, 0.021 * S],
    [0, 0.021 * S]
  ], 10);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.048 * S, 0.008 * S, 1, smooth));
  const pedalGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, smooth);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rx = sx * L.colX;
    const runner = markNamedPart(makeMesh(`stand_runner_${tag}`, runnerGeo, matFrame));
    runner.position.set(rx, L.baseBeamY, 0);
    baseCollidersGroup.add(runner);

    for (const sz of [-1, 1]) {
      const cTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
      const cz = sz * (L.baseRunnerD * 0.5 - 0.055 * S);
      const wheel = makeMesh(`caster_wheel_${cTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(rx, L.rCaster, cz);
      const hub = makeMesh(`caster_hub_${cTag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(rx, L.rCaster, cz);
      const fork = makeMesh(`caster_fork_${cTag}`, forkGeo, matSteel);
      fork.position.set(rx, L.rCaster + 0.036 * S, cz);
      const pedal = makeMesh(`caster_lock_${cTag}`, pedalGeo, matAccent);
      pedal.position.set(rx, L.rCaster + 0.030 * S, cz + sz * 0.032 * S);
      pedal.rotation.x = sz * 0.22;
      baseCollidersGroup.add(wheel, hub, fork, pedal);
    }

    // Upright steel column + upper stainless telescoping sleeve
    const lowCol = markNamedPart(makeMesh(`stand_column_low_${tag}`, makeRoundedBox(0.056 * S, 0.78 * S, 0.056 * S, 0.012 * S, 2, smooth), matFrame));
    lowCol.position.set(rx, L.baseBeamY + 0.39 * S, L.colZ);
    const colCollar = makeMesh(`stand_collar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.072 * S, 0.008 * S, 1, smooth)), matAccent);
    colCollar.position.set(rx, L.baseBeamY + 0.77 * S, L.colZ);
    const upCol = markNamedPart(makeMesh(`stand_column_up_${tag}`, makeRoundedBox(0.042 * S, 0.74 * S, 0.042 * S, 0.010 * S, 2, smooth), matSteel));
    upCol.position.set(rx, L.baseBeamY + 1.12 * S, L.colZ);
    baseCollidersGroup.add(lowCol, colCollar, upCol);
  }
  runnerGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose(); forkGeo.dispose(); pedalGeo.dispose();

  const crossBase = markNamedPart(makeMesh('stand_base_crossbar', makeRoundedBox(L.colX * 2 + 0.02 * S, 0.042 * S, 0.064 * S, 0.010 * S, 2, smooth), matFrame));
  crossBase.position.set(0, L.baseBeamY, L.colZ);
  baseCollidersGroup.add(crossBase);

  makeStrutBetween('stand_mid_brace', [-L.colX, 0.42 * S, L.colZ], [L.colX, 0.42 * S, L.colZ], 0.016 * S, matSteel, { parent: baseCollidersGroup, embed: 0.016 * S });
  makeStrutBetween('stand_upper_brace', [-L.colX, 1.06 * S, L.colZ], [L.colX, 1.06 * S, L.colZ], 0.016 * S, matSteel, { parent: baseCollidersGroup, embed: 0.016 * S });

  // 2. Ergonomic Chart Shelf & Sliding Film-Archive Drawer
  const shelfTop = markNamedPart(makeMesh('xray_chart_shelf', makeRoundedBox(L.shelfW, L.shelfThick, L.shelfD, 0.012 * S, 2, smooth), matShell));
  shelfTop.position.set(0, L.shelfY - L.shelfThick * 0.5, 0.045 * S);
  const shelfLip = makeMesh('xray_shelf_front_lip', makeRoundedBox(L.shelfW - 0.04 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, smooth), matAccent);
  shelfLip.position.set(0, L.shelfY + 0.006 * S, 0.045 * S + L.shelfD * 0.5 - 0.016 * S);
  baseCollidersGroup.add(shelfTop, shelfLip);

  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`shelf_bracket_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.095 * S, 0.24 * S, 0.006 * S, 1, smooth), matFrame);
    gusset.position.set(sx * L.colX, L.shelfY - L.shelfThick - 0.044 * S, 0.025 * S);
    baseCollidersGroup.add(gusset);
  }

  const drawerHousing = makeMesh('drawer_housing_shell', makeRecessedPanel(L.drawerW + 0.044 * S, L.drawerH + 0.032 * S, L.drawerD + 0.02 * S, 0.018 * S, L.drawerD * 0.85, 0.008 * S, { upAxis: '+z' }), matFrame);
  drawerHousing.position.set(0, L.drawerY, 0.035 * S);
  baseCollidersGroup.add(drawerHousing);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, L.drawerY, 0.035 * S + L.drawerD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('xray_archive_drawer', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matShell));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh('xray_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.020 * S, 0.007 * S, 2, smooth)), matShell);
  drawerFace.position.set(0, 0, 0.006 * S);
  const drawerPull = makeMesh('xray_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, smooth)), matSteel);
  drawerPull.position.set(0, 0.006 * S, 0.024 * S);
  const drawerTag = makeMesh('xray_drawer_index_tag', makeRoundedBox(0.068 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, smooth), matAccent);
  drawerTag.position.set(-L.drawerW * 0.30, 0.006 * S, 0.018 * S);

  const folderA = makeMesh('xray_film_folder_1', makeRoundedBox(L.drawerW * 0.74, 0.014 * S, L.drawerD * 0.72, 0.004 * S, 1, smooth), matFolder);
  folderA.position.set(-0.012 * S, -L.drawerH * 0.24, -L.drawerD * 0.48);
  folderA.rotation.y = 0.03;
  const folderB = makeMesh('xray_film_folder_2', makeRoundedBox(L.drawerW * 0.70, 0.014 * S, L.drawerD * 0.68, 0.004 * S, 1, smooth), matAccent);
  folderB.position.set(0.014 * S, -L.drawerH * 0.08, -L.drawerD * 0.50);
  folderB.rotation.y = -0.04;
  drawerOff.add(drawerBox, drawerFace, drawerPull, drawerTag, folderA, folderB);

  // 3. Hero Illuminated X-Ray Lightbox Chassis
  const boardGroup = makeGroup('xray_lightbox_group');
  animGroup.add(boardGroup);

  const boardChassis = markNamedPart(makeMesh(
    'xray_lightbox_chassis',
    makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.bezelW, L.recessD, 0.016 * S, { upAxis: '+z' }),
    matShell
  ));
  boardChassis.position.set(0, L.boardCenterY, 0);
  boardGroup.add(boardChassis);

  const innerW = L.boardW - L.bezelW * 2 - 0.016 * S;
  const innerH = L.boardH - L.bezelW * 2 - 0.042 * S;
  mountSurfaceDecal('xray_radiograph_display', boardChassis, matXrayScreen, [innerW, innerH], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.recessD,
    surfaceOffset: 0.005 * S,
    offsetUV: [0, 0.014 * S],
    parent: boardGroup
  });

  // Center Bay Mullion & Top Film-Retention Roller Clip Bar
  const mullion = makeMesh('xray_bay_mullion', makeRoundedBox(0.018 * S, innerH + 0.010 * S, 0.014 * S, 0.004 * S, 1, smooth), matFrame);
  mullion.position.set(0, L.boardCenterY + 0.014 * S, L.boardFrontZ - L.recessD + 0.012 * S);
  const clipRail = markNamedPart(makeMesh('xray_film_clip_rail', bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.012 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, smooth)), matSteel));
  clipRail.position.set(0, L.boardTopY - L.bezelW - 0.010 * S, L.boardFrontZ - L.recessD + 0.016 * S);
  boardGroup.add(mullion, clipRail);

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, smooth));
  for (const [ci, cxFrac] of [-0.36, -0.14, 0.14, 0.36].entries()) {
    const clip = makeMesh(`xray_film_clip_${ci + 1}`, clipGeo, matFrame);
    clip.position.set(innerW * cxFrac, L.boardTopY - L.bezelW - 0.018 * S, L.boardFrontZ - L.recessD + 0.024 * S);
    boardGroup.add(clip);
  }
  clipGeo.dispose();

  // Lower Front Control Strip (Dimmer Dials, Power Switch & Status LED)
  const ctrlY = L.boardCenterY - L.boardH * 0.5 + 0.032 * S;
  const ctrlStrip = makeMesh('xray_control_strip', makeRoundedBox(L.boardW - 0.08 * S, 0.044 * S, 0.016 * S, 0.006 * S, 1, smooth), matFrame);
  ctrlStrip.position.set(0, ctrlY, L.boardFrontZ + 0.004 * S);
  boardGroup.add(ctrlStrip);

  const rKnob = 0.015 * S;
  const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob * 0.88, 0.016 * S], [0, 0.016 * S]], 12);
  for (const [ki, kx] of [-L.boardW * 0.30, L.boardW * 0.30].entries()) {
    const knob = makeMesh(`xray_dimmer_knob_${ki + 1}`, knobGeo, matSteel);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, ctrlY, L.boardFrontZ + 0.010 * S);
    boardGroup.add(knob);
  }
  knobGeo.dispose();

  const pwrSwitch = makeMesh('xray_power_switch', makeRoundedBox(0.034 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, smooth), matAccent);
  pwrSwitch.position.set(-L.boardW * 0.12, ctrlY, L.boardFrontZ + 0.014 * S);
  const statusLed = markNamedPart(makeMesh('xray_status_led', makeRoundedBox(0.095 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, smooth), matLed, false));
  statusLed.position.set(0, ctrlY, L.boardFrontZ + 0.013 * S);
  const crossH = makeMesh('xray_medical_cross_h', makeRoundedBox(0.026 * S, 0.009 * S, 0.008 * S, 0.002 * S, 1, smooth), matAccent);
  crossH.position.set(L.boardW * 0.14, ctrlY, L.boardFrontZ + 0.013 * S);
  const crossV = makeMesh('xray_medical_cross_v', makeRoundedBox(0.009 * S, 0.026 * S, 0.008 * S, 0.002 * S, 1, smooth), matAccent);
  crossV.position.set(L.boardW * 0.14, ctrlY, L.boardFrontZ + 0.013 * S);
  boardGroup.add(pwrSwitch, statusLed, crossH, crossV);

  // Hinged Top Anti-Glare Canopy Hood (`lid_pivot` at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.boardTopY, L.boardBackZ], {
    role: 'glare_hood_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.42, 0, 0] });

  const hoodTop = markNamedPart(makeMesh('xray_glare_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.02 * S, 0.022 * S, L.boardD + 0.075 * S, 0.008 * S, 2, smooth)), matFrame));
  hoodTop.position.set(0, 0.011 * S, (L.boardD + 0.075 * S) * 0.5);
  const hoodRim = makeMesh('xray_glare_hood_accent', makeRoundedBox(L.boardW - 0.06 * S, 0.010 * S, 0.018 * S, 0.004 * S, 1, smooth), matAccent);
  hoodRim.position.set(0, 0.006 * S, L.boardD + 0.068 * S);
  lidOff.add(hoodTop, hoodRim);

  // 4. Back 3/4 Engineering Detail (Service Hatch, Cooling Louvers, Brackets & Coiled Cord)
  const rearHatch = markNamedPart(makeMesh(
    'xray_rear_service_hatch',
    makeRecessedPanel(L.boardW * 0.42, L.boardH * 0.46, 0.022 * S, 0.022 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
    matFrame
  ));
  rearHatch.rotation.y = Math.PI;
  rearHatch.position.set(0, L.boardCenterY, L.boardBackZ - 0.008 * S);
  boardGroup.add(rearHatch);

  const louverGeo = makeRoundedBox(L.boardW * 0.16, 0.012 * S, 0.014 * S, 0.003 * S, 1, smooth);
  for (const sx of [-1, 1]) {
    const lx = sx * (L.boardW * 0.34);
    for (let li = 0; li < 5; li++) {
      const slat = makeMesh(`xray_rear_louver_${sx > 0 ? 'l' : 'r'}_${li + 1}`, louverGeo, matFrame);
      slat.position.set(lx, L.boardCenterY + (li - 2) * 0.044 * S, L.boardBackZ - 0.006 * S);
      slat.rotation.x = 0.25;
      boardGroup.add(slat);
    }
    const mountPlate = makeMesh(`xray_rear_mount_plate_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.18 * S, 0.028 * S, 0.006 * S, 1, smooth)), matSteel);
    mountPlate.position.set(sx * L.colX, L.boardCenterY - 0.06 * S, L.boardBackZ - 0.012 * S);
    boardGroup.add(mountPlate);
  }
  louverGeo.dispose();

  const junctionBox = makeMesh('xray_power_junction', makeRoundedBox(0.068 * S, 0.056 * S, 0.028 * S, 0.006 * S, 1, smooth), matRubber);
  junctionBox.position.set(-L.colX * 0.48, L.boardCenterY - L.boardH * 0.34, L.boardBackZ - 0.012 * S);
  const powerCord = makeMesh('xray_power_cord', makeTaperedTube([
    [-L.colX * 0.48, L.boardCenterY - L.boardH * 0.36, L.boardBackZ - 0.022 * S],
    [-L.colX * 0.65, L.boardCenterY - L.boardH * 0.56, L.colZ - 0.045 * S],
    [-L.colX * 0.96, L.shelfY + 0.06 * S, L.colZ - 0.036 * S],
    [-L.colX, L.shelfY - 0.16 * S, L.colZ - 0.028 * S]
  ], 0.0085 * S, 14, 8), matRubber);
  const cordCleat = makeMesh('xray_cord_cleat', makeRoundedBox(0.024 * S, 0.056 * S, 0.034 * S, 0.005 * S, 1, smooth), matAccent);
  cordCleat.position.set(-L.colX, L.shelfY - 0.16 * S, L.colZ - 0.032 * S);
  boardGroup.add(junctionBox, powerCord, cordCleat);

  // 5. Optional Side Diagnostic Magnifier Arm & Patient Chart Pocket
  if (L.hasMagnifierArm) {
    const clampY = 1.12 * S;
    const armClamp = makeMesh('xray_mag_clamp', makeRoundedBox(0.068 * S, 0.052 * S, 0.068 * S, 0.008 * S, 1, smooth), matFrame);
    armClamp.position.set(-L.colX, clampY, L.colZ);
    const pA = [-L.colX - 0.02 * S, clampY, L.colZ];
    const pB = [-L.boardW * 0.5 - 0.13 * S, clampY + 0.14 * S, 0.06 * S];
    const pC = [-L.boardW * 0.5 - 0.08 * S, clampY + 0.24 * S, 0.19 * S];
    makeStrutBetween('xray_mag_arm_lower', pA, pB, 0.009 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('xray_mag_arm_upper', pB, pC, 0.008 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
    const elbowJoint = makeMesh('xray_mag_elbow', new THREE.SphereGeometry(0.018 * S, 10, 8), matAccent);
    elbowJoint.position.set(pB[0], pB[1], pB[2]);

    const rLens = 0.068 * S;
    const magRing = markNamedPart(makeMesh('xray_mag_ring', new THREE.TorusGeometry(rLens, 0.011 * S, 10, 20), matFrame));
    magRing.position.set(pC[0], pC[1], pC[2]);
    magRing.rotation.set(0.20, 0.32, 0);
    const magLens = makeMesh('xray_mag_lens', new THREE.CylinderGeometry(rLens - 0.006 * S, rLens - 0.006 * S, 0.008 * S, 18), matGlass, false);
    magLens.rotation.set(Math.PI * 0.5 + 0.20, 0, -0.32);
    magLens.position.set(pC[0], pC[1], pC[2]);
    animGroup.add(armClamp, elbowJoint, magRing, magLens);

    // Patient Chart Side Pocket on +X upright
    const pocket = markNamedPart(makeMesh('xray_chart_pocket', makeRecessedPanel(0.048 * S, 0.22 * S, 0.18 * S, 0.010 * S, 0.19 * S, 0.005 * S, { upAxis: '+y' }), matAccent));
    pocket.position.set(L.colX + 0.048 * S, 0.94 * S, L.colZ + 0.02 * S);
    const clipboard = makeMesh('xray_side_clipboard', makeRoundedBox(0.014 * S, 0.24 * S, 0.15 * S, 0.004 * S, 1, smooth), matFolder);
    clipboard.position.set(L.colX + 0.048 * S, 0.99 * S, L.colZ + 0.02 * S);
    clipboard.rotation.z = -0.05;
    animGroup.add(pocket, clipboard);
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.shelfY, 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.25, L.boardCenterY + 0.014 * S, L.boardFrontZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [innerW * 0.25, L.boardCenterY + 0.014 * S, L.boardFrontZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseCollidersGroup, {
    name: 'col_xray_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boardGroup, {
    name: 'col_xray_lightbox',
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