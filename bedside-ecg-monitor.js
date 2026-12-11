// Asset: bedside_ecg_monitor | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical rolling bedside ECG vitals monitor with articulated tilt display, sliding utility drawer, and optional coiled patient leads.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'bedside_ecg_monitor',
  name: 'Bedside ECG Monitor',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['medical_monitor', 'rolling_cart', 'articulated_display', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'ecg', 'monitor', 'vitals', 'cart', 'workstation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top surface of the mid-column utility deck for holding clipboards, stethoscopes, or small medical pickups',
    interior_socket: 'Inside the sliding clinical utility drawer for ECG electrode packs, gel bottles, or sensors',
    monitor_slot: 'Top bezel rail on the articulated monitor head for telemetry beacons or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'icu_cobalt', 'trauma_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.10,
      max: 1.48,
      step: 0.04
    },
    hasCableBasketAndLeads: {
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
      label: 'Clinical White ECG Cart',
      values: { colorway: 'clinical_white', accentColor: '', standHeight: 1.28, hasCableBasketAndLeads: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ward Stand',
      values: { colorway: 'icu_cobalt', accentColor: '', standHeight: 1.12, hasCableBasketAndLeads: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Tall Trauma Cart Open',
      values: { colorway: 'trauma_slate', accentColor: '', standHeight: 1.46, hasCableBasketAndLeads: true, openAmount: 0.7, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'ICU Night Shift',
      values: { colorway: 'icu_cobalt', accentColor: '#00E5FF', standHeight: 1.32, hasCableBasketAndLeads: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Clinic Unit',
      values: { colorway: 'clinical_white', accentColor: '#3FB950', standHeight: 1.24, hasCableBasketAndLeads: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_iv_stand',
    'medical_crash_cart',
    'clinic_examination_bed',
    'bedside_vital_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'icu_cobalt', 'trauma_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.10, 1.48, 1.28);
  const hasCableBasketAndLeads = options.hasCableBasketAndLeads !== undefined ? Boolean(options.hasCableBasketAndLeads) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasCableBasketAndLeads, openAmount, nightMode, scale: S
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
    clinical_white: { shell: '#EAEFF5', bezel: '#2C3440', steel: '#BCC7D4', rubber: '#262B33', accent: '#1F8A70', glow: '#39FF88' },
    icu_cobalt:     { shell: '#DCE6F2', bezel: '#1E2A3A', steel: '#B2C0D0', rubber: '#232830', accent: '#2563EB', glow: '#00E5FF' },
    trauma_slate:   { shell: '#545F6E', bezel: '#1D222B', steel: '#A8B4C2', rubber: '#1C2026', accent: '#D94848', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = roleProfile ? roleProfile.smoothness : 2.45;
  const rWheel = 0.032 * S;
  const baseRadius = 0.29 * S;
  const hubY = 0.088 * S;
  const deckTopY = 0.78 * S;
  const deckW = 0.34 * S;
  const deckD = 0.28 * S;
  const deckThick = 0.026 * S;
  const drawerW = 0.27 * S;
  const drawerH = 0.088 * S;
  const drawerD = 0.22 * S;
  const drawerStroke = 0.16 * S;
  const monW = 0.40 * S;
  const monH = 0.32 * S;
  const monD = 0.145 * S;
  const columnTopY = standHeight * S - monH * 0.56;
  const monPivotY = columnTopY + 0.035 * S;

  const L = strictLayout({
    S, smooth, rWheel, baseRadius, hubY,
    deckTopY, deckW, deckD, deckThick,
    drawerW, drawerH, drawerD, drawerStroke,
    monW, monH, monD, columnTopY, monPivotY,
    hasCableBasketAndLeads
  });

  const matShell = makeMat('mat_ecg_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.40, metalness: 0.04, microKind: 'panel_lines'
  });
  const matBezel = makeMat('mat_ecg_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.54, metalness: 0.06
  });
  const matSteel = makeMat('mat_ecg_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_ecg_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_ecg_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_ecg_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matEcgScreen = makeCanvasDecal('mat_ecg_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#08131B';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(40, 95, 118, 0.28)';
    ctx2d.lineWidth = 1;
    for (let gx = 24; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 36); ctx2d.lineTo(gx, h - 22); ctx2d.stroke();
    }
    for (let gy = 48; gy < h - 20; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(14, gy); ctx2d.lineTo(w - 14, gy); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#112536';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#D7ECFF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('BED 04  •  ADULT ICU', 16, 23, 250);
    ctx2d.fillStyle = '#39FF88';
    ctx2d.fillText('SINUS NORMAL', w - 156, 23, 144);

    const drawWave = (yBase, color, pts) => {
      ctx2d.strokeStyle = color;
      ctx2d.lineWidth = 3.2;
      ctx2d.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const px = 16 + pts[i][0] * 320;
        const py = yBase - pts[i][1] * 42;
        if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
      }
      ctx2d.stroke();
    };

    const ecgPts = [];
    for (let c = 0; c < 3; c++) {
      const ox = c * 0.33;
      ecgPts.push(
        [ox + 0.00, 0.0], [ox + 0.06, 0.0], [ox + 0.08, 0.16], [ox + 0.10, 0.0],
        [ox + 0.13, -0.14], [ox + 0.15, 0.95], [ox + 0.17, -0.28], [ox + 0.19, 0.0],
        [ox + 0.24, 0.24], [ox + 0.28, 0.0], [ox + 0.32, 0.0]
      );
    }
    drawWave(118, '#39FF88', ecgPts);

    const spo2Pts = [];
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      const ph = (t * 3.0) % 1;
      const val = Math.sin(ph * Math.PI) * 0.65 + (ph > 0.45 && ph < 0.72 ? 0.16 : 0);
      spo2Pts.push([t, val - 0.15]);
    }
    drawWave(214, '#00E5FF', spo2Pts);

    const respPts = [];
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      respPts.push([t, Math.sin(t * Math.PI * 4.0) * 0.42]);
    }
    drawWave(306, '#FFD43B', respPts);

    ctx2d.strokeStyle = '#1E3C52';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath(); ctx2d.moveTo(350, 42); ctx2d.lineTo(350, h - 18); ctx2d.stroke();

    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillStyle = '#39FF88';
    ctx2d.fillText('HR  bpm', 364, 62, 132);
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('72', 364, 118, 132);

    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('SpO2  %', 364, 160, 132);
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.fillText('98', 364, 212, 132);

    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillStyle = '#FFD43B';
    ctx2d.fillText('RESP  rpm', 364, 254, 132);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('16', 364, 294, 132);

    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillStyle = '#FF7B72';
    ctx2d.fillText('NIBP  mmHg', 364, 326, 132);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('118/76', 364, 356, 132);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.14, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.42,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ecg_shell) matByName.mat_ecg_shell.color.set(p.shell);
    if (matByName.mat_ecg_bezel) matByName.mat_ecg_bezel.color.set(p.bezel);
    if (matByName.mat_ecg_steel) matByName.mat_ecg_steel.color.set(p.steel);
    if (matByName.mat_ecg_rubber) matByName.mat_ecg_rubber.color.set(p.rubber);
    if (matByName.mat_ecg_accent) matByName.mat_ecg_accent.color.set(p.accent);
    if (matByName.mat_ecg_glow) {
      matByName.mat_ecg_glow.color.set(g);
      setDayEmissive(matByName.mat_ecg_glow, g, 0.28);
      setNightEmissive(matByName.mat_ecg_glow, g, 1.45);
    }
    if (matByName.mat_ecg_screen_decal) {
      setDayEmissive(matByName.mat_ecg_screen_decal, '#FFFFFF', 0.42);
      setNightEmissive(matByName.mat_ecg_screen_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. 5-Star Weighted Rolling Base & Swivel Casters
  const hubGeo = makeLatheProfile([
    [0, L.hubY - 0.022 * S], [0.068 * S, L.hubY - 0.022 * S],
    [0.074 * S, L.hubY + 0.012 * S], [0.056 * S, L.hubY + 0.036 * S],
    [0.042 * S, L.hubY + 0.055 * S], [0, L.hubY + 0.055 * S]
  ], 16);
  const baseHub = markNamedPart(makeMesh('ecg_base_hub', hubGeo, matBezel));
  animGroup.add(baseHub);
  hubGeo.dispose();

  const spokeLen = L.baseRadius - 0.045 * S;
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, spokeLen, 0.010 * S, 2, L.smooth));
  const casterHoodGeo = makeRoundedBox(0.048 * S, 0.034 * S, 0.054 * S, 0.010 * S, 2, 2.5);
  const wheelGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rWheel * 0.88, -0.018 * S], [L.rWheel, -0.012 * S],
    [L.rWheel, 0.012 * S], [L.rWheel * 0.88, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const stemGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.044 * S], [0, 0.044 * S]
  ], 8);
  const brakeTabGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.028 * S, 0.003 * S, 1, 2.5);

  for (let i = 0; i < 5; i++) {
    const ang = (i * 72 + 18) * (Math.PI / 180);
    const sx = Math.sin(ang);
    const cz = Math.cos(ang);
    const midR = 0.038 * S + spokeLen * 0.5;
    const spoke = makeMesh(`ecg_base_leg_${i + 1}`, spokeGeo, matShell);
    spoke.position.set(sx * midR, L.hubY - 0.004 * S, cz * midR);
    spoke.rotation.y = ang;
    animGroup.add(spoke);

    const cx = sx * (L.baseRadius - 0.012 * S);
    const czPos = cz * (L.baseRadius - 0.012 * S);
    const stem = makeMesh(`ecg_caster_stem_${i + 1}`, stemGeo, matSteel);
    stem.position.set(cx, L.rWheel + 0.016 * S, czPos);
    const hood = makeMesh(`ecg_caster_hood_${i + 1}`, casterHoodGeo, matBezel);
    hood.position.set(cx, L.rWheel + 0.018 * S, czPos);
    hood.rotation.y = ang;
    const wheel = makeMesh(`ecg_caster_wheel_${i + 1}`, wheelGeo, matRubber);
    wheel.position.set(cx, L.rWheel, czPos);
    wheel.rotation.set(0, ang, Math.PI * 0.5);
    animGroup.add(stem, hood, wheel);

    if (cz > 0.2) {
      const brake = makeMesh(`ecg_caster_brake_${i + 1}`, brakeTabGeo, matAccent);
      brake.position.set(cx + sx * 0.026 * S, L.rWheel + 0.026 * S, czPos + cz * 0.026 * S);
      brake.rotation.set(0.24, ang, 0);
      animGroup.add(brake);
    }
  }
  spokeGeo.dispose(); casterHoodGeo.dispose(); wheelGeo.dispose(); stemGeo.dispose(); brakeTabGeo.dispose();

  // 2. Telescoping Stainless Column & Rear Cable Spine
  const lowerMastH = (L.deckTopY - 0.04 * S) - (L.hubY + 0.03 * S);
  const lowerMastGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, lowerMastH], [0.038 * S, lowerMastH + 0.015 * S],
    [0.038 * S, lowerMastH + 0.045 * S], [0, lowerMastH + 0.045 * S]
  ], 14);
  const lowerMast = markNamedPart(makeMesh('ecg_column_lower', lowerMastGeo, matShell));
  lowerMast.position.set(0, L.hubY + 0.03 * S, 0);
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const upperMastBaseY = L.deckTopY - 0.02 * S;
  const upperMastH = L.columnTopY - upperMastBaseY + 0.02 * S;
  const upperMastGeo = makeLatheProfile([
    [0, 0], [0.023 * S, 0], [0.023 * S, upperMastH], [0.030 * S, upperMastH + 0.012 * S],
    [0.030 * S, upperMastH + 0.028 * S], [0, upperMastH + 0.028 * S]
  ], 14);
  const upperMast = markNamedPart(makeMesh('ecg_column_upper', upperMastGeo, matSteel));
  upperMast.position.set(0, upperMastBaseY, 0);
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  const cableSpine = markNamedPart(makeMesh(
    'ecg_rear_cable_spine',
    makeRoundedBox(0.036 * S, (L.columnTopY - L.hubY) * 0.78, 0.028 * S, 0.008 * S, 2, 2.4),
    matBezel
  ));
  cableSpine.position.set(0, L.hubY + (L.columnTopY - L.hubY) * 0.48, -0.036 * S);
  animGroup.add(cableSpine);

  const clipGeo = makeRoundedBox(0.046 * S, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.4);
  for (let c = 0; c < 3; c++) {
    const cy = L.hubY + 0.24 * S + c * 0.28 * S;
    if (cy < L.columnTopY - 0.06 * S) {
      const clip = makeMesh(`ecg_rear_cable_clip_${c + 1}`, clipGeo, matRubber);
      clip.position.set(0, cy, -0.042 * S);
      animGroup.add(clip);
    }
  }
  clipGeo.dispose();

  // 3. Ergonomic Mid-Column Utility Deck, Push Handle & Sliding Drawer
  const deckMesh = markNamedPart(makeMesh(
    'ecg_utility_deck',
    makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.012 * S, 2, L.smooth),
    matShell
  ));
  deckMesh.position.set(0, L.deckTopY - L.deckThick * 0.5, 0.05 * S);
  animGroup.add(deckMesh);

  const deckRimMesh = makeMesh(
    'ecg_deck_trim_band',
    makeRoundedBox(L.deckW + 0.008 * S, 0.010 * S, L.deckD + 0.008 * S, 0.005 * S, 1, 2.5),
    matAccent
  );
  deckRimMesh.position.set(0, L.deckTopY - L.deckThick + 0.004 * S, 0.05 * S);
  animGroup.add(deckRimMesh);

  const handleBarGeo = makeTaperedTube([
    [-L.deckW * 0.44, L.deckTopY + 0.012 * S, 0.09 * S],
    [-L.deckW * 0.46, L.deckTopY + 0.036 * S, 0.22 * S],
    [0, L.deckTopY + 0.040 * S, 0.245 * S],
    [L.deckW * 0.46, L.deckTopY + 0.036 * S, 0.22 * S],
    [L.deckW * 0.44, L.deckTopY + 0.012 * S, 0.09 * S]
  ], 0.012 * S, 20, 8, { capEnds: true });
  const pushHandle = markNamedPart(makeMesh('ecg_push_handle', handleBarGeo, matSteel));
  animGroup.add(pushHandle);
  handleBarGeo.dispose();

  const drawerHousingH = L.drawerH + 0.026 * S;
  const drawerCenterY = L.deckTopY - L.deckThick - drawerHousingH * 0.5 + 0.004 * S;
  const drawerShell = markNamedPart(makeMesh(
    'ecg_drawer_housing',
    makeRecessedPanel(L.drawerW + 0.044 * S, drawerHousingH, L.drawerD + 0.026 * S, 0.018 * S, L.drawerD + 0.006 * S, 0.008 * S, { upAxis: '+z' }),
    matShell
  ));
  drawerShell.position.set(0, drawerCenterY, 0.055 * S);
  animGroup.add(drawerShell);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, drawerCenterY, 0.055 * S + (L.drawerD + 0.026 * S) * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'ecg_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
    matBezel
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh(
    'ecg_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.012 * S, 0.018 * S, 0.007 * S, 2, L.smooth)),
    matShell
  );
  drawerFace.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh(
    'ecg_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.6)),
    matSteel
  );
  drawerPull.position.set(0, 0.004 * S, 0.024 * S);
  const padPack = makeMesh(
    'ecg_electrode_pack',
    makeRoundedBox(0.088 * S, 0.022 * S, 0.11 * S, 0.006 * S, 1, 2.4),
    matAccent
  );
  padPack.position.set(-0.045 * S, -0.018 * S, -L.drawerD * 0.5);
  const gelBottleGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.048 * S], [0.012 * S, 0.062 * S],
    [0.012 * S, 0.078 * S], [0, 0.078 * S]
  ], 10);
  const gelBottle = makeMesh('ecg_gel_bottle', gelBottleGeo, matShell);
  gelBottle.position.set(0.055 * S, -0.026 * S, -L.drawerD * 0.52);
  gelBottle.rotation.z = Math.PI * 0.5;
  drawerOff.add(drawerBox, drawerFace, drawerPull, padPack, gelBottle);
  gelBottleGeo.dispose();

  // 4. Optional Wire Accessory Basket, Side Cable Hook & Coiled ECG Patient Leads
  if (L.hasCableBasketAndLeads) {
    const basketY = L.deckTopY - 0.25 * S;
    const basketMesh = markNamedPart(makeMesh(
      'ecg_accessory_basket',
      makeRecessedPanel(0.26 * S, 0.14 * S, 0.16 * S, 0.016 * S, 0.115 * S, 0.006 * S, { upAxis: '+y' }),
      matSteel
    ));
    basketMesh.position.set(0, basketY, 0.11 * S);
    animGroup.add(basketMesh);

    makeStrutBetween('ecg_basket_bracket_l', [-0.02 * S, basketY + 0.03 * S, 0.0], [-0.09 * S, basketY + 0.03 * S, 0.045 * S], 0.009 * S, matBezel, { parent: animGroup });
    makeStrutBetween('ecg_basket_bracket_r', [0.02 * S, basketY + 0.03 * S, 0.0], [0.09 * S, basketY + 0.03 * S, 0.045 * S], 0.009 * S, matBezel, { parent: animGroup });

    const cuffGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.046 * S, 0.03 * S], [0.046 * S, 0.08 * S],
      [0.042 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    const bpCuff = markNamedPart(makeMesh('ecg_nibp_cuff_roll', cuffGeo, matAccent));
    bpCuff.position.set(0.045 * S, basketY - 0.045 * S, 0.11 * S);
    bpCuff.rotation.set(0.18, 0.25, -0.14);
    animGroup.add(bpCuff);
    cuffGeo.dispose();

    const hookY = L.columnTopY - 0.14 * S;
    makeStrutBetween('ecg_cable_hook_arm', [0, hookY, 0], [-0.15 * S, hookY + 0.01 * S, 0.01 * S], 0.010 * S, matSteel, { parent: animGroup });
    const hookTip = makeMesh('ecg_cable_hook_tip', makeRoundedBox(0.020 * S, 0.048 * S, 0.024 * S, 0.006 * S, 1, 2.4), matRubber);
    hookTip.position.set(-0.155 * S, hookY + 0.022 * S, 0.01 * S);
    animGroup.add(hookTip);

    const leadCurves = [
      [
        [-L.monW * 0.48, L.monPivotY - 0.02 * S, 0.04 * S],
        [-0.25 * S, L.monPivotY - 0.12 * S, 0.03 * S],
        [-0.22 * S, hookY - 0.09 * S, 0.02 * S],
        [-0.15 * S, hookY + 0.015 * S, 0.015 * S],
        [-0.13 * S, basketY + 0.06 * S, 0.08 * S],
        [-0.06 * S, basketY - 0.01 * S, 0.11 * S]
      ],
      [
        [-L.monW * 0.48, L.monPivotY - 0.06 * S, 0.05 * S],
        [-0.27 * S, L.monPivotY - 0.16 * S, 0.05 * S],
        [-0.24 * S, hookY - 0.13 * S, 0.035 * S],
        [-0.15 * S, hookY + 0.01 * S, 0.005 * S],
        [-0.10 * S, basketY + 0.04 * S, 0.09 * S],
        [-0.04 * S, basketY - 0.015 * S, 0.12 * S]
      ]
    ];
    for (let li = 0; li < leadCurves.length; li++) {
      const cableGeo = makeTaperedTube(leadCurves[li], 0.0075 * S, 24, 7, { capEnds: true });
      const cable = makeMesh(`ecg_patient_lead_${li + 1}`, cableGeo, li === 0 ? matRubber : matAccent);
      animGroup.add(cable);
      cableGeo.dispose();
    }

    const sensorPod = makeMesh('ecg_spo2_sensor_pod', makeRoundedBox(0.052 * S, 0.026 * S, 0.064 * S, 0.008 * S, 2, 2.5), matBezel);
    sensorPod.position.set(-0.055 * S, basketY - 0.018 * S, 0.115 * S);
    sensorPod.rotation.set(0.15, 0.35, 0.10);
    animGroup.add(sensorPod);
  }

  // 5. Articulated Tilt/Swivel VESA Bracket & ECG Monitor Head
  const vesaCollar = makeMesh('ecg_vesa_collar', makeRoundedBox(0.088 * S, 0.068 * S, 0.076 * S, 0.012 * S, 2, 2.4), matBezel);
  vesaCollar.position.set(0, L.columnTopY + 0.025 * S, 0);
  animGroup.add(vesaCollar);

  const monitorHeadPivot = markNamedPart(mountPivotAtLocal('monitor_head_pivot', animGroup, [0, L.monPivotY, 0.035 * S], {
    role: 'monitor_tilt',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-20, 25], y: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const monitorHeadOffset = makeOffsetGroup(monitorHeadPivot, 'monitor_head_offset', {
    rot: [-0.14 - openAmount * 0.14, 0, 0]
  });

  const vesaKnuckle = makeMesh('ecg_vesa_knuckle', makeRoundedBox(0.076 * S, 0.082 * S, 0.052 * S, 0.010 * S, 2, 2.4), matSteel);
  vesaKnuckle.position.set(0, 0.015 * S, 0.015 * S);
  monitorHeadOffset.add(vesaKnuckle);

  const monCenterY = 0.065 * S;
  const monCenterZ = L.monD * 0.5 + 0.022 * S;
  const monChassis = markNamedPart(makeMesh(
    'ecg_monitor_chassis',
    makeRoundedBox(L.monW, L.monH, L.monD, 0.024 * S, 2, L.smooth),
    matShell
  ));
  monChassis.position.set(0, monCenterY, monCenterZ);
  monitorHeadOffset.add(monChassis);

  const monFrontZ = monCenterZ + L.monD * 0.5;
  const monBackZ = monCenterZ - L.monD * 0.5;

  // Recessed Front Display Bezel & Live ECG Telemetry Screen
  const bezelW = L.monW - 0.036 * S;
  const bezelH = L.monH - 0.074 * S;
  const bezelFrame = markNamedPart(makeMesh(
    'ecg_screen_bezel',
    makeRecessedPanel(bezelW, bezelH, 0.024 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
    matBezel
  ));
  bezelFrame.position.set(0, monCenterY + 0.018 * S, monFrontZ + 0.004 * S);
  monitorHeadOffset.add(bezelFrame);

  const screenPlateW = bezelW - 0.036 * S;
  const screenPlateH = bezelH - 0.036 * S;
  const screenPlate = markNamedPart(makeMesh(
    'ecg_screen_plate',
    makeRoundedBox(screenPlateW, screenPlateH, 0.008 * S, 0.002 * S, 1, 2.5),
    matBezel,
    false
  ));
  screenPlate.position.set(0, monCenterY + 0.018 * S, monFrontZ + 0.005 * S);
  monitorHeadOffset.add(screenPlate);

  mountSurfaceDecal('ecg_telemetry_screen', screenPlate, matEcgScreen, [screenPlateW * 0.98, screenPlateH * 0.98], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: monitorHeadOffset
  });

  // Top 360-Degree Alarm Light Beacon & Integrated Carry Handle
  const alarmBase = makeMesh('ecg_alarm_base', makeRoundedBox(0.16 * S, 0.016 * S, 0.042 * S, 0.006 * S, 1, 2.5), matBezel);
  alarmBase.position.set(0, monCenterY + L.monH * 0.5 + 0.006 * S, monCenterZ + 0.025 * S);
  const alarmLens = markNamedPart(makeMesh('ecg_alarm_beacon', makeRoundedBox(0.14 * S, 0.022 * S, 0.030 * S, 0.009 * S, 2, 2.2), matGlow, false));
  alarmLens.position.set(0, monCenterY + L.monH * 0.5 + 0.020 * S, monCenterZ + 0.025 * S);
  monitorHeadOffset.add(alarmBase, alarmLens);

  const carryHandleGeo = makeTaperedTube([
    [-L.monW * 0.34, monCenterY + L.monH * 0.47, monCenterZ - 0.018 * S],
    [-L.monW * 0.32, monCenterY + L.monH * 0.5 + 0.046 * S, monCenterZ - 0.022 * S],
    [0, monCenterY + L.monH * 0.5 + 0.052 * S, monCenterZ - 0.022 * S],
    [L.monW * 0.32, monCenterY + L.monH * 0.5 + 0.046 * S, monCenterZ - 0.022 * S],
    [L.monW * 0.34, monCenterY + L.monH * 0.47, monCenterZ - 0.018 * S]
  ], 0.012 * S, 18, 8, { capEnds: true });
  const carryHandle = markNamedPart(makeMesh('ecg_top_carry_handle', carryHandleGeo, matBezel));
  monitorHeadOffset.add(carryHandle);
  carryHandleGeo.dispose();

  // Tactile Front Control Strip: Soft Keys, Rotary Trim Knob & Power LED
  const ctrlY = monCenterY - L.monH * 0.5 + 0.032 * S;
  const keyGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (let k = 0; k < 5; k++) {
    const kx = -0.115 * S + k * 0.042 * S;
    const keyMesh = makeMesh(`ecg_soft_key_${k + 1}`, keyGeo, k === 0 ? matAccent : matBezel);
    keyMesh.position.set(kx, ctrlY, monFrontZ + 0.006 * S);
    monitorHeadOffset.add(keyMesh);
  }
  keyGeo.dispose();

  const rKnob = 0.020 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob, 0], [rKnob, 0.018 * S], [rKnob * 0.86, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const trimKnob = markNamedPart(makeMesh('ecg_rotary_knob', knobGeo, matRubber));
  trimKnob.position.set(0.128 * S, ctrlY, monFrontZ + 0.002 * S);
  trimKnob.rotation.x = Math.PI * 0.5;
  monitorHeadOffset.add(trimKnob);
  knobGeo.dispose();

  const powerLed = makeMesh('ecg_power_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matGlow, false);
  powerLed.position.set(-0.155 * S, ctrlY, monFrontZ + 0.005 * S);
  monitorHeadOffset.add(powerLed);

  // Side I/O Sensor Port Module (-X) & Thermal Printer Bay (+X)
  const ioBay = markNamedPart(makeMesh(
    'ecg_sensor_io_bay',
    makeRecessedPanel(0.024 * S, 0.16 * S, 0.088 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' }),
    matBezel
  ));
  ioBay.position.set(-L.monW * 0.5 - 0.004 * S, monCenterY - 0.015 * S, monCenterZ);
  monitorHeadOffset.add(ioBay);

  const portGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.016 * S], [0, 0.016 * S]], 10);
  for (let pi = 0; pi < 4; pi++) {
    const port = makeMesh(`ecg_sensor_port_${pi + 1}`, portGeo, pi % 2 === 0 ? matAccent : matSteel);
    port.position.set(-L.monW * 0.5 - 0.006 * S, monCenterY + 0.036 * S - pi * 0.034 * S, monCenterZ);
    port.rotation.z = Math.PI * 0.5;
    monitorHeadOffset.add(port);
  }
  portGeo.dispose();

  const printerDoor = markNamedPart(makeMesh(
    'ecg_thermal_printer_bay',
    makeRecessedPanel(0.020 * S, 0.12 * S, 0.086 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' }),
    matBezel
  ));
  printerDoor.position.set(L.monW * 0.5 + 0.004 * S, monCenterY - 0.02 * S, monCenterZ);
  monitorHeadOffset.add(printerDoor);

  // Back-3/4 Polish: Rear Service Panel, Cooling Louvers & Power Inlet (-Z)
  const rearPanel = markNamedPart(makeMesh(
    'ecg_rear_service_panel',
    makeRecessedPanel(L.monW * 0.72, L.monH * 0.68, 0.022 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
    matBezel
  ));
  rearPanel.position.set(0, monCenterY, monBackZ - 0.003 * S);
  monitorHeadOffset.add(rearPanel);

  const louverGeo = makeRoundedBox(L.monW * 0.56, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let lv = 0; lv < 4; lv++) {
    const slat = makeMesh(`ecg_rear_louver_${lv + 1}`, louverGeo, matShell);
    slat.position.set(0, monCenterY + 0.068 * S - lv * 0.024 * S, monBackZ - 0.008 * S);
    monitorHeadOffset.add(slat);
  }
  louverGeo.dispose();

  const acInlet = makeMesh('ecg_rear_power_inlet', makeRoundedBox(0.044 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.4), matRubber);
  acInlet.position.set(0.085 * S, monCenterY - 0.065 * S, monBackZ - 0.009 * S);
  monitorHeadOffset.add(acInlet);

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', monitorHeadOffset, [0, monCenterY + L.monH * 0.5 + 0.032 * S, monCenterZ + 0.025 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ecg_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(monitorHeadOffset, {
    name: 'col_ecg_monitor_head',
    type: 'box',
    parentNode: monitorHeadOffset,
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