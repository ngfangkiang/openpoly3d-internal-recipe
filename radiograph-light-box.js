// Asset: radiograph_light_box | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical dual/single-bay radiograph illuminator with recessed backlit X-ray panel, sliding film tray, and hinged glare hood.
export const meta = {
  id: 'radiograph_light_box',
  name: 'Radiograph Light Box',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_equipment', 'openable_drawer', 'illuminated_display', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'radiograph', 'xray', 'medical', 'lightbox', 'diagnostic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding lower radiograph film storage tray for X-ray envelopes or clipboards',
    top_stack: 'Top center of light box housing or glare hood for small diagnostic tools or cups',
    wall_mount: 'Rear French-cleat mounting anchor for flush clinical wall installation'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'surgical_mint', 'radiology_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.56,
      max: 1.16,
      step: 0.08
    },
    hasGlareHood: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Dual-Bay Clinical Viewer',
      values: { colorway: 'clinical_white', accentColor: '', widthSpan: 0.92, hasGlareHood: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Bay Viewer',
      values: { colorway: 'surgical_mint', accentColor: '', widthSpan: 0.56, hasGlareHood: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Radiology Unit',
      values: { colorway: 'radiology_slate', accentColor: '', widthSpan: 1.16, hasGlareHood: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Darkroom Reading Mode',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', widthSpan: 0.96, hasGlareHood: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hoodless Mint Illuminator',
      values: { colorway: 'surgical_mint', accentColor: '#3FB950', widthSpan: 0.84, hasGlareHood: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medical_instrument_cart',
    'hospital_examination_table',
    'clinical_chart_clipboard',
    'diagnostic_vital_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_mint', 'radiology_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.56, 1.16, 0.92);
  const hasGlareHood = options.hasGlareHood !== undefined ? Boolean(options.hasGlareHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasGlareHood, openAmount, nightMode, scale: scaleVal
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
    clinical_white:  { shell: '#EDF2F7', trim: '#B8C4D0', frame: '#323A45', rubber: '#232830', accent: '#00B4D8', screenTint: '#D8F3FF', filmEnv: '#3B6E8C' },
    surgical_mint:   { shell: '#D9EDE6', trim: '#A6BCB4', frame: '#2B3A36', rubber: '#1F2927', accent: '#22C55E', screenTint: '#D4F7EC', filmEnv: '#2E6F63' },
    radiology_slate: { shell: '#4A5565', trim: '#B0BECC', frame: '#222832', rubber: '#1A1E26', accent: '#38BDF8', screenTint: '#CBEBFF', filmEnv: '#3E5B78' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bayCount = widthSpan >= 0.76 ? 2 : 1;
  const boxW = widthSpan * S;
  const footH = 0.026 * S;
  const baseH = 0.115 * S;
  const baseD = 0.275 * S;
  const housingH = 0.52 * S;
  const housingD = 0.155 * S;
  const housingZ = -0.042 * S;
  const bezelW = 0.046 * S;
  const recessD = 0.036 * S;
  const baseTopY = footH + baseH;
  const housingBotY = baseTopY - 0.010 * S;
  const housingCenterY = housingBotY + housingH * 0.5;
  const housingTopY = housingBotY + housingH;
  const housingFrontZ = housingZ + housingD * 0.5;
  const housingBackZ = housingZ - housingD * 0.5;
  const innerW = boxW - bezelW * 2;
  const innerH = housingH - bezelW * 2;
  const drawerW = boxW * 0.58;
  const drawerH = baseH * 0.62;
  const drawerD = baseD * 0.72;
  const drawerStroke = 0.145 * S;
  const hoodDepth = 0.135 * S;
  const hoodThick = 0.018 * S;

  const L = strictLayout({
    S, bayCount, boxW, footH, baseH, baseD, housingH, housingD, housingZ,
    bezelW, recessD, baseTopY, housingBotY, housingCenterY, housingTopY,
    housingFrontZ, housingBackZ, innerW, innerH,
    drawerW, drawerH, drawerD, drawerStroke, hoodDepth, hoodThick
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matShell = makeMat('mat_lightbox_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_lightbox_steel', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFrame = makeMat('mat_lightbox_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_lightbox_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matKnurl = makeMat('mat_lightbox_knurl', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'knurled_grip'
  });
  const matFilmEnv = makeMat('mat_lightbox_envelope', 'cloth_accent', {
    color: pal.filmEnv, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lightbox_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.22, depthWrite: false
  });
  const matLed = makeMat('mat_lightbox_led', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matXrayScreen = makeCanvasDecal('mat_xray_screen_decal', (ctx2d, w, h) => {
    const bgGrad = ctx2d.createRadialGradient(w * 0.5, h * 0.48, w * 0.08, w * 0.5, h * 0.5, w * 0.62);
    bgGrad.addColorStop(0, '#1C3F54');
    bgGrad.addColorStop(0.58, '#102433');
    bgGrad.addColorStop(1, '#08121B');
    ctx2d.fillStyle = bgGrad;
    ctx2d.fillRect(0, 0, w, h);

    const drawChestXray = (cx, cy, bw, bh) => {
      ctx2d.save();
      ctx2d.fillStyle = 'rgba(195, 240, 255, 0.10)';
      ctx2d.beginPath();
      ctx2d.ellipse(cx - bw * 0.22, cy - bh * 0.02, bw * 0.19, bh * 0.31, -0.08, 0, Math.PI * 2);
      ctx2d.ellipse(cx + bw * 0.22, cy - bh * 0.02, bw * 0.19, bh * 0.31, 0.08, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = 'rgba(218, 246, 255, 0.88)';
      ctx2d.lineCap = 'round';
      for (let i = 0; i < 8; i++) {
        const t = i / 7;
        const ry = cy - bh * 0.30 + t * bh * 0.56;
        const span = bw * (0.28 + Math.sin(t * Math.PI) * 0.14);
        const drop = bh * (0.04 + t * 0.02);
        ctx2d.lineWidth = Math.max(3, bw * 0.032);
        ctx2d.beginPath();
        ctx2d.moveTo(cx - bw * 0.04, ry);
        ctx2d.quadraticCurveTo(cx - span * 0.72, ry - drop * 0.25, cx - span, ry + drop);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx + bw * 0.04, ry);
        ctx2d.quadraticCurveTo(cx + span * 0.72, ry - drop * 0.25, cx + span, ry + drop);
        ctx2d.stroke();
      }

      ctx2d.fillStyle = 'rgba(235, 250, 255, 0.92)';
      for (let v = 0; v < 9; v++) {
        const vy = cy - bh * 0.35 + v * (bh * 0.084);
        ctx2d.fillRect(cx - bw * 0.042, vy, bw * 0.084, bh * 0.052);
      }

      ctx2d.strokeStyle = 'rgba(235, 250, 255, 0.90)';
      ctx2d.lineWidth = Math.max(4, bw * 0.038);
      ctx2d.beginPath();
      ctx2d.moveTo(cx - bw * 0.06, cy - bh * 0.33);
      ctx2d.quadraticCurveTo(cx - bw * 0.24, cy - bh * 0.38, cx - bw * 0.40, cy - bh * 0.30);
      ctx2d.moveTo(cx + bw * 0.06, cy - bh * 0.33);
      ctx2d.quadraticCurveTo(cx + bw * 0.24, cy - bh * 0.38, cx + bw * 0.40, cy - bh * 0.30);
      ctx2d.stroke();

      ctx2d.fillStyle = 'rgba(180, 232, 255, 0.78)';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText('L', cx + bw * 0.34, cy - bh * 0.36, 36);
      ctx2d.font = '12px monospace';
      ctx2d.fillText('THORAX PA', cx - bw * 0.42, cy + bh * 0.42, bw * 0.60);
      ctx2d.restore();
    };

    const drawHandXray = (cx, cy, bw, bh) => {
      ctx2d.save();
      ctx2d.strokeStyle = 'rgba(222, 246, 255, 0.88)';
      ctx2d.lineCap = 'round';
      ctx2d.lineWidth = Math.max(4, bw * 0.042);
      const wristY = cy + bh * 0.26;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - bw * 0.09, cy + bh * 0.42);
      ctx2d.lineTo(cx - bw * 0.07, wristY);
      ctx2d.moveTo(cx + bw * 0.09, cy + bh * 0.42);
      ctx2d.lineTo(cx + bw * 0.07, wristY);
      ctx2d.stroke();

      ctx2d.fillStyle = 'rgba(225, 248, 255, 0.85)';
      ctx2d.beginPath();
      ctx2d.ellipse(cx, wristY - bh * 0.04, bw * 0.14, bh * 0.06, 0, 0, Math.PI * 2);
      ctx2d.fill();

      const fingers = [
        [-0.24, -0.02, -0.34, -0.18],
        [-0.12, -0.08, -0.16, -0.36],
        [0.00, -0.09, 0.00, -0.40],
        [0.11, -0.08, 0.14, -0.35],
        [0.20, -0.05, 0.26, -0.26]
      ];
      for (const [x0, y0, x1, y1] of fingers) {
        const mx = (x0 + x1) * 0.5;
        const my = (y0 + y1) * 0.5;
        ctx2d.lineWidth = Math.max(3, bw * 0.032);
        ctx2d.beginPath();
        ctx2d.moveTo(cx + bw * x0, wristY + bh * y0);
        ctx2d.lineTo(cx + bw * mx, wristY + bh * my);
        ctx2d.stroke();
        ctx2d.lineWidth = Math.max(2.5, bw * 0.026);
        ctx2d.beginPath();
        ctx2d.moveTo(cx + bw * mx, wristY + bh * my - bh * 0.015);
        ctx2d.lineTo(cx + bw * x1, wristY + bh * y1);
        ctx2d.stroke();
      }

      ctx2d.fillStyle = 'rgba(180, 232, 255, 0.78)';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText('R', cx - bw * 0.40, cy - bh * 0.36, 36);
      ctx2d.font = '12px monospace';
      ctx2d.fillText('MANUS AP', cx - bw * 0.42, cy + bh * 0.42, bw * 0.60);
      ctx2d.restore();
    };

    ctx2d.strokeStyle = 'rgba(140, 215, 245, 0.35)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    if (L.bayCount === 2) {
      drawChestXray(w * 0.26, h * 0.50, w * 0.44, h * 0.82);
      drawHandXray(w * 0.74, h * 0.50, w * 0.44, h * 0.82);
      ctx2d.strokeStyle = 'rgba(160, 225, 250, 0.45)';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 12);
      ctx2d.lineTo(w * 0.5, h - 12);
      ctx2d.stroke();
    } else {
      drawChestXray(w * 0.50, h * 0.50, w * 0.74, h * 0.82);
    }

    ctx2d.fillStyle = 'rgba(170, 230, 255, 0.55)';
    for (let t = 0; t < 12; t++) {
      const tx = 28 + t * ((w - 56) / 11);
      ctx2d.fillRect(tx, h - 22, 2, t % 3 === 0 ? 10 : 6);
    }
  }, {
    width: 512,
    height: 384,
    roughness: 0.22,
    metalness: 0.04,
    transparent: false,
    dayEmissive: pal.screenTint,
    dayEmissiveIntensity: 0.28,
    nightEmissive: pal.screenTint,
    nightEmissiveIntensity: 0.82
  });

  const matNameplate = makeCanvasDecal('mat_lightbox_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2733';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BB0C4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6F2FA';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('RAD-VIEW 4000', 18, 36, w - 36);
    ctx2d.fillStyle = '#7CC9E6';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('LED 6500K  CLINICAL', 18, 58, w - 36);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.22, transparent: false });

  const matRearSpec = makeCanvasDecal('mat_lightbox_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MEDICAL ILLUMINATOR', 16, 34, w - 32);
    ctx2d.font = '14px monospace';
    ctx2d.fillText('AC 100-240V  50/60Hz', 16, 62, w - 32);
    ctx2d.fillText('ISO 13485  CLASS I', 16, 86, w - 32);
  }, { width: 256, height: 112, roughness: 0.45, metalness: 0.08, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_lightbox_shell) matByName.mat_lightbox_shell.color.set(p.shell);
    if (matByName.mat_lightbox_steel) matByName.mat_lightbox_steel.color.set(p.trim);
    if (matByName.mat_lightbox_frame) matByName.mat_lightbox_frame.color.set(p.frame);
    if (matByName.mat_lightbox_rubber) matByName.mat_lightbox_rubber.color.set(p.rubber);
    if (matByName.mat_lightbox_envelope) matByName.mat_lightbox_envelope.color.set(p.filmEnv);
    if (matByName.mat_lightbox_led) {
      matByName.mat_lightbox_led.color.set(aHex);
      setDayEmissive(matByName.mat_lightbox_led, aHex, 0.24);
      setNightEmissive(matByName.mat_lightbox_led, aHex, 1.40);
    }
    if (matByName.mat_xray_screen_decal) {
      setDayEmissive(matByName.mat_xray_screen_decal, p.screenTint, 0.28);
      setNightEmissive(matByName.mat_xray_screen_decal, p.screenTint, 0.82);
    }
  });

  // 1. Rubberized leveling feet + base pedestal plinth
  const rFoot = 0.028 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot, 0],
    [rFoot * 0.94, L.footH * 0.65],
    [rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lightbox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.052 * S), 0, sz * (L.baseD * 0.5 - 0.046 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.boxW, L.baseH, L.baseD, 0.018 * S, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('lightbox_base_plinth', plinthGeo, matShell));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.010 * S, 0.014 * S, L.baseD + 0.010 * S, 0.005 * S, 1, 2.6));
  const trimBand = makeMesh('lightbox_base_trim_band', trimBandGeo, matSteel);
  trimBand.position.set(0, L.baseTopY - 0.014 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  // 2. Sliding radiograph film tray (prismatic_slide)
  const drawerX = -L.boxW * 0.15;
  const drawerY = L.footH + L.baseH * 0.44;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_film_pivot', animGroup, [drawerX, drawerY, L.baseD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('lightbox_film_tray', drawerBoxGeo, matFrame));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, 2.5));
  const drawerFace = makeMesh('lightbox_tray_front', drawerFaceGeo, matShell);
  drawerFace.position.set(0, 0, 0.008 * S);
  drawerFaceGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.34, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const pullBar = makeMesh('lightbox_tray_handle', pullGeo, matSteel);
  pullBar.position.set(0, 0, 0.024 * S);
  pullGeo.dispose();

  const envGeo = makeRoundedBox(L.drawerW - 0.050 * S, 0.009 * S, L.drawerD - 0.056 * S, 0.003 * S, 1, 2.6);
  const envSheet1 = makeMesh('lightbox_film_envelope_1', envGeo, matFilmEnv);
  envSheet1.position.set(0, -L.drawerH * 0.14, -L.drawerD * 0.5);
  const envSheet2 = makeMesh('lightbox_film_envelope_2', envGeo, matFilmEnv);
  envSheet2.position.set(0.008 * S, -L.drawerH * 0.14 + 0.011 * S, -L.drawerD * 0.5);
  envSheet2.rotation.y = 0.035;
  envGeo.dispose();

  drawerOff.add(drawerBox, drawerFace, pullBar, envSheet1, envSheet2);

  // 3. Lower-right clinical control panel (dimmers, power switch, LED, nameplate)
  const ctrlX = L.boxW * 0.31;
  const ctrlPanelGeo = makeRoundedBox(L.boxW * 0.30, L.baseH * 0.66, 0.022 * S, 0.006 * S, 1, 2.5);
  const ctrlPanel = markNamedPart(makeMesh('lightbox_control_panel', ctrlPanelGeo, matFrame));
  ctrlPanel.position.set(ctrlX, drawerY, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(ctrlPanel);
  ctrlPanelGeo.dispose();

  const rKnob = 0.017 * S;
  const knobGeo = makeLatheProfile([
    [0, 0],
    [rKnob * 1.08, 0],
    [rKnob * 1.04, 0.012 * S],
    [rKnob * 0.88, 0.024 * S],
    [0, 0.024 * S]
  ], 14);
  const knobOffsets = L.bayCount === 2 ? [-0.042 * S, 0.014 * S] : [-0.020 * S];
  for (const [ki, kx] of knobOffsets.entries()) {
    const knob = makeMesh(`lightbox_dimmer_knob_${ki + 1}`, knobGeo, matKnurl);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(ctrlX + kx, drawerY, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const powerSwitch = makeMesh('lightbox_power_switch', switchGeo, matSteel);
  powerSwitch.position.set(ctrlX + L.boxW * 0.10, drawerY - 0.006 * S, L.baseD * 0.5 + 0.015 * S);
  powerSwitch.rotation.x = -0.18;
  animGroup.add(powerSwitch);
  switchGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.026 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const statusLed = markNamedPart(makeMesh('lightbox_status_led', statusLedGeo, matLed, false));
  statusLed.position.set(ctrlX + L.boxW * 0.10, drawerY + 0.018 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const plaqueW = Math.min(0.15 * S, L.boxW * 0.20);
  const plaqueH = 0.036 * S;
  const plaqueFrameGeo = makeRoundedBox(plaqueW, plaqueH, 0.010 * S, 0.003 * S, 1, 2.6);
  const plaqueFrame = makeMesh('lightbox_nameplate_frame', plaqueFrameGeo, matSteel);
  plaqueFrame.position.set(-L.boxW * 0.36, L.baseTopY + 0.004 * S, L.baseD * 0.5 - 0.034 * S);
  plaqueFrame.rotation.x = -0.52;
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('lightbox_nameplate_decal', plaqueFrame, matNameplate, [plaqueW * 0.90, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 4. Main illuminated viewing housing (recessed +Z bay)
  const housingGeo = makeRecessedPanel(L.boxW, L.housingH, L.housingD, L.bezelW, L.recessD, 0.016 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('lightbox_housing', housingGeo, matShell));
  housingMesh.position.set(0, L.housingCenterY, L.housingZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const backingGeo = makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const backingMesh = markNamedPart(makeMesh('lightbox_screen_backing', backingGeo, matFrame));
  const backingZ = L.housingFrontZ - L.recessD + 0.008 * S;
  backingMesh.position.set(0, L.housingCenterY, backingZ);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  mountSurfaceDecal('lightbox_xray_decal', backingMesh, matXrayScreen, [L.innerW - 0.016 * S, L.innerH - 0.016 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const acrylicGeo = makeRoundedBox(L.innerW - 0.006 * S, L.innerH - 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  const acrylicPane = markNamedPart(makeMesh('lightbox_acrylic_diffuser', acrylicGeo, matGlass, false));
  acrylicPane.position.set(0, L.housingCenterY, backingZ + 0.016 * S);
  animGroup.add(acrylicPane);
  acrylicGeo.dispose();

  if (L.bayCount === 2) {
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.innerH + 0.008 * S, 0.016 * S, 0.004 * S, 1, 2.6));
    const mullion = markNamedPart(makeMesh('lightbox_center_mullion', mullionGeo, matSteel));
    mullion.position.set(0, L.housingCenterY, L.housingFrontZ - 0.006 * S);
    animGroup.add(mullion);
    mullionGeo.dispose();
  }

  // 5. Film retention clamp bar, spring clips & lower film ledge
  const clampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.024 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const clampBar = markNamedPart(makeMesh('lightbox_film_clamp_bar', clampBarGeo, matSteel));
  clampBar.position.set(0, L.housingTopY - L.bezelW + 0.010 * S, L.housingFrontZ + 0.006 * S);
  animGroup.add(clampBar);
  clampBarGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const clipCount = L.bayCount === 2 ? 4 : 2;
  for (let c = 0; c < clipCount; c++) {
    const cx = -L.innerW * 0.38 + (c / Math.max(1, clipCount - 1)) * (L.innerW * 0.76);
    const clip = makeMesh(`lightbox_film_clip_${c + 1}`, clipGeo, matFrame);
    clip.position.set(cx, L.housingTopY - L.bezelW + 0.006 * S, L.housingFrontZ + 0.015 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.024 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.5));
  const filmLedge = makeMesh('lightbox_film_ledge', ledgeGeo, matSteel);
  filmLedge.position.set(0, L.housingBotY + L.bezelW - 0.008 * S, L.housingFrontZ + 0.010 * S);
  animGroup.add(filmLedge);
  ledgeGeo.dispose();

  // 6. Side carry handles & top ventilation trim
  const rHandle = 0.009 * S;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * (L.boxW * 0.5);
    const handlePts = [
      [hx - sgn * 0.012 * S, L.housingCenterY + 0.09 * S, L.housingZ],
      [hx + sgn * 0.032 * S, L.housingCenterY + 0.08 * S, L.housingZ],
      [hx + sgn * 0.032 * S, L.housingCenterY - 0.08 * S, L.housingZ],
      [hx - sgn * 0.012 * S, L.housingCenterY - 0.09 * S, L.housingZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, rHandle, 12, 8);
    const handleMesh = markNamedPart(makeMesh(`lightbox_side_handle_${tag}`, handleGeo, matSteel));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  const topVentGeo = makeRecessedPanel(L.boxW * 0.62, 0.016 * S, L.housingD * 0.48, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  const topVent = makeMesh('lightbox_top_vent_bay', topVentGeo, matFrame);
  topVent.position.set(0, L.housingTopY + 0.003 * S, L.housingZ);
  animGroup.add(topVent);
  topVentGeo.dispose();

  // 7. Rear service panel, cooling louvers, wall-mount brackets & IEC power inlet (-Z)
  const rearPanelGeo = makeRecessedPanel(L.boxW * 0.66, L.housingH * 0.56, 0.018 * S, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('lightbox_rear_service_panel', rearPanelGeo, matFrame));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.housingCenterY - 0.015 * S, L.housingBackZ - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.boxW * 0.48, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (let v = 0; v < 4; v++) {
    const louver = makeMesh(`lightbox_rear_louver_${v + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.housingTopY - 0.075 * S - v * 0.026 * S, L.housingBackZ - 0.006 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const bracket = makeMesh(`lightbox_wall_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matSteel);
    bracket.position.set(sgn * (L.boxW * 0.36), L.housingCenterY + 0.10 * S, L.housingBackZ - 0.006 * S);
    animGroup.add(bracket);
  }
  bracketGeo.dispose();

  const inletGeo = makeRoundedBox(0.058 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const powerInlet = makeMesh('lightbox_power_inlet', inletGeo, matRubber);
  powerInlet.position.set(-L.boxW * 0.30, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(powerInlet);
  inletGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.boxW * 0.30, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.006 * S],
    [-L.boxW * 0.30, L.footH + L.baseH * 0.40, -L.baseD * 0.5 - 0.042 * S],
    [-L.boxW * 0.34, L.footH + 0.014 * S, -L.baseD * 0.5 - 0.058 * S]
  ], 0.008 * S, 10, 8);
  const cordStub = makeMesh('lightbox_power_cord', cordGeo, matRubber);
  animGroup.add(cordStub);
  cordGeo.dispose();

  const rearSpecPlateGeo = makeRoundedBox(0.16 * S, 0.072 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  const rearSpecPlate = makeMesh('lightbox_rear_spec_plate', rearSpecPlateGeo, matSteel);
  rearSpecPlate.position.set(0, L.housingCenterY - 0.045 * S, L.housingBackZ - 0.012 * S);
  animGroup.add(rearSpecPlate);
  rearSpecPlateGeo.dispose();

  mountSurfaceDecal('lightbox_rear_spec_decal', rearSpecPlate, matRearSpec, [0.146 * S, 0.062 * S], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 8. Optional articulated top glare-shield hood (lid_pivot at upper-rear rim Z <= baseCenter.z)
  let topSocketParent = animGroup;
  let topSocketPos = [0, L.housingTopY + 0.010 * S, L.housingZ];

  if (hasGlareHood) {
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.housingTopY, L.housingBackZ + 0.012 * S], {
      role: 'glare_hood_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-55, 0] },
      defaultOpenRatio: openAmount
    }));
    const hoodOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.85, 0, 0] });

    const totalHoodD = L.housingD + L.hoodDepth;
    const hoodTopGeo = makeRoundedBox(L.boxW + 0.016 * S, L.hoodThick, totalHoodD, 0.007 * S, 2, smoothVal);
    const hoodTop = markNamedPart(makeMesh('lightbox_glare_hood', hoodTopGeo, matShell));
    hoodTop.position.set(0, L.hoodThick * 0.5 + 0.006 * S, totalHoodD * 0.5 - 0.012 * S);
    hoodTopGeo.dispose();

    const hoodLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.022 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6));
    const hoodLip = makeMesh('lightbox_hood_front_lip', hoodLipGeo, matSteel);
    hoodLip.position.set(0, L.hoodThick * 0.5 + 0.004 * S, totalHoodD - 0.014 * S);
    hoodLipGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0],
      [L.hoodDepth, 0],
      [L.hoodDepth * 0.84, -0.105 * S],
      [0, -0.026 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
      const wing = makeMesh(`lightbox_hood_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matFrame);
      wing.position.set(sgn * (L.boxW * 0.5 + 0.002 * S), L.hoodThick * 0.5, L.housingD - 0.014 * S);
      hoodOff.add(wing);
    }
    wingGeo.dispose();

    const hingeGeo = makeRoundedBox(0.052 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
      const hinge = makeMesh(`lightbox_hood_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
      hinge.position.set(sgn * (L.boxW * 0.34), 0.004 * S, 0);
      hoodOff.add(hinge);
    }
    hingeGeo.dispose();

    hoodOff.add(hoodTop, hoodLip);
    topSocketParent = hoodOff;
    topSocketPos = [0, L.hoodThick + 0.006 * S, L.housingD * 0.5];
  }

  // 9. Sockets & Analytical Collider
  addSocket('interior_socket', drawerOff, [0, 0.010 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', topSocketParent, topSocketPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.housingCenterY, L.housingBackZ - 0.010 * S], [0, Math.PI, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_lightbox_main',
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