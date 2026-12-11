// Asset: hospital_scale | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical Physician Beam & Digital Column Scale with Telescoping Stadiometer
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'hospital_scale',
  name: 'Clinical Physician Scale',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'clinical_diagnostic', 'articulated_stadiometer', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'scale', 'stadiometer', 'diagnostic', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Weighing platform surface center for standing patient feet or medical calibration weights',
    top_stack: 'Top flat crown of the clinical readout console for clipboards or small diagnostic props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'mint_pediatric', 'slate_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    columnHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.42,
      min: 1.22,
      max: 1.62,
      step: 0.05
    },
    hasHeightRod: {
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
      label: 'Clinical Column Scale',
      values: { colorway: 'clinical_white', accentColor: '', columnHeight: 1.42, hasHeightRod: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pediatric Scale',
      values: { colorway: 'mint_pediatric', accentColor: '', columnHeight: 1.22, hasHeightRod: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Extended Stadiometer',
      values: { colorway: 'slate_pro', accentColor: '', columnHeight: 1.62, hasHeightRod: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ward Telemetry',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', columnHeight: 1.45, hasHeightRod: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Floor Scale',
      values: { colorway: 'slate_pro', accentColor: '#3FB950', columnHeight: 1.32, hasHeightRod: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_iv_stand',
    'hospital_exam_table',
    'hospital_vital_monitor_cart',
    'hospital_medicine_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'mint_pediatric', 'slate_pro'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const columnHeight = clamp(options.columnHeight, 1.22, 1.62, 1.42);
  const hasHeightRod = options.hasHeightRod !== undefined ? Boolean(options.hasHeightRod) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, columnHeight, hasHeightRod, openAmount, nightMode, scale: S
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
    clinical_white: { shell: '#EEF3F8', trim: '#2F6FD6', rubber: '#2C323B', steel: '#C2CDD8', brass: '#D4A24C', glow: '#00E5FF', lever: '#C93B4B' },
    mint_pediatric: { shell: '#D8EFE7', trim: '#2A9D8F', rubber: '#333C45', steel: '#C8D3DC', brass: '#E2B456', glow: '#4CE8B0', lever: '#F28F3B' },
    slate_pro:      { shell: '#47515E', trim: '#3B8C5A', rubber: '#232830', steel: '#B8C4D0', brass: '#D4A24C', glow: '#3FB950', lever: '#E05348' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.026 * S;
  const baseW = 0.44 * S;
  const baseH = 0.068 * S;
  const baseD = 0.56 * S;
  const platW = 0.37 * S;
  const platH = 0.018 * S;
  const platD = 0.38 * S;
  const platCenterZ = 0.065 * S;
  const platTopY = footH + baseH + platH;

  const colW = 0.115 * S;
  const colD = 0.088 * S;
  const colZ = -baseD * 0.5 + 0.095 * S;
  const colTopY = columnHeight * S;
  const colH = colTopY - (footH + baseH);

  const headW = 0.34 * S;
  const headH = 0.175 * S;
  const headD = 0.105 * S;
  const headY = colTopY + 0.065 * S;
  const headZ = colZ + 0.032 * S;
  const headTopY = headY + headH * 0.5;

  const beamW = 0.36 * S;
  const beamY = colTopY - 0.055 * S;
  const beamZ = colZ + colD * 0.5 + 0.038 * S;
  const beamHalfSpan = 0.125 * S;

  const rodZ = colZ - colD * 0.5 - 0.026 * S;
  const rodBaseY = footH + baseH + 0.14 * S;
  const rodOuterH = (headTopY + 0.04 * S) - rodBaseY;
  const rodStroke = 0.36 * S;
  const paddleLen = 0.22 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD,
    platW, platH, platD, platCenterZ, platTopY,
    colW, colD, colZ, colTopY, colH,
    headW, headH, headD, headY, headZ, headTopY,
    beamW, beamY, beamZ, beamHalfSpan,
    rodZ, rodBaseY, rodOuterH, rodStroke, paddleLen,
    smooth: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45)
  });

  const matShell = makeMat('mat_scale_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.05, surfaceFinish: 'satin'
  });
  const matTrim = makeMat('mat_scale_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.08
  });
  const matRubber = makeMat('mat_scale_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_scale_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLever = makeMat('mat_scale_lever', 'secondary_trim', {
    color: pal.lever, roughness: 0.36, metalness: 0.10
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_scale_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_scale_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1926';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4663';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#0F2A3F';
    ctx2d.fillRect(22, 22, w - 44, 34);
    ctx2d.fillStyle = '#6CE5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CLINICAL PRO-250  |  AUTO-ZERO', 34, 46, w - 160);
    ctx2d.textAlign = 'right';
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillText('READY', w - 34, 46, 110);

    ctx2d.fillStyle = '#E6FAFF';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('68.4', 36, 152, 290);
    ctx2d.fillStyle = '#6CE5FF';
    ctx2d.font = 'bold 38px monospace';
    ctx2d.fillText('kg', 332, 148, 80);

    ctx2d.fillStyle = '#13324A';
    ctx2d.fillRect(26, 182, 215, 48);
    ctx2d.fillRect(256, 182, 230, 48);
    ctx2d.fillStyle = '#9AD6EC';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('BMI: 22.1', 42, 214, 185);
    ctx2d.fillText('HT: 172.0 cm', 272, 214, 200);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.05, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matFootprintDecal = makeCanvasDecal('mat_scale_footprint_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4452';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    for (let y = 44; y < h - 90; y += 28) {
      ctx2d.fillStyle = '#313844';
      ctx2d.fillRect(38, y, w - 76, 8);
    }

    ctx2d.strokeStyle = '#64768C';
    ctx2d.lineWidth = 6;
    for (const sx of [-1, 1]) {
      const cx = w * 0.5 + sx * 92;
      ctx2d.beginPath();
      ctx2d.ellipse(cx, h * 0.42, 46, 88, sx * 0.08, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.ellipse(cx - sx * 6, h * 0.68, 34, 42, 0, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAX 250 KG / 550 LB', w * 0.5, h - 42, w - 80);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02 });

  const matBadgeDecal = makeCanvasDecal('mat_scale_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2A38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CDD8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(20, 22, 22, 22);
    ctx2d.fillStyle = '#EEF3F8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MED-CAL III', 52, 41, w - 70);
    ctx2d.fillStyle = '#9AB0C4';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('CERTIFIED +/- 50g', 22, 74, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scale_shell) matByName.mat_scale_shell.color.set(p.shell);
    if (matByName.mat_scale_trim) matByName.mat_scale_trim.color.set(p.trim);
    if (matByName.mat_scale_rubber) matByName.mat_scale_rubber.color.set(p.rubber);
    if (matByName.mat_scale_steel) matByName.mat_scale_steel.color.set(p.steel);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_lever) matByName.mat_scale_lever.color.set(p.lever);
    if (matByName.mat_scale_led) {
      matByName.mat_scale_led.color.set(gHex);
      setDayEmissive(matByName.mat_scale_led, gHex, 0.22);
      setNightEmissive(matByName.mat_scale_led, gHex, 1.45);
    }
    if (matByName.mat_scale_lcd_decal) {
      setDayEmissive(matByName.mat_scale_lcd_decal, '#38B6FF', 0.22);
      setNightEmissive(matByName.mat_scale_lcd_decal, gHex, 0.95);
    }
  });

  // 1. Primary Base: 4 Rubber Leveling Feet + Cast Plinth + Recessed Weighing Platform + Rear Casters
  const rFoot = 0.028 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.55], [rFoot * 0.72, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`scale_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), 0, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, 2, L.smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('scale_base_plinth', plinthGeo, matShell));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.014 * S, 0.022 * S, L.baseD + 0.014 * S, 0.010 * S, 2, L.smooth));
  const rimMesh = makeMesh('scale_base_bumper_rim', rimGeo, matTrim);
  rimMesh.position.set(0, L.footH + 0.020 * S, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const platMesh = markNamedPart(makeMesh('scale_platform_tray', makeRoundedBox(L.platW, L.platH, L.platD, 0.008 * S, 2, L.smooth), matRubber));
  platMesh.position.set(0, L.footH + L.baseH + L.platH * 0.5 - 0.004 * S, L.platCenterZ);
  animGroup.add(platMesh);

  mountSurfaceDecal('scale_platform_footprint_decal', platMesh, matFootprintDecal, [L.platW * 0.90, L.platD * 0.90], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Transport Caster Wheels (-Z edge)
  const rCaster = 0.024 * S;
  const casterGeo = makeLatheProfile([
    [0, -0.012 * S], [rCaster, -0.012 * S], [rCaster, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const casterBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.038 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * (L.baseW * 0.34);
    const cz = -L.baseD * 0.5 - 0.010 * S;
    const bracket = makeMesh(`scale_caster_bracket_${tag}`, casterBracketGeo, matSteel);
    bracket.position.set(cx, L.footH + 0.022 * S, -L.baseD * 0.5 + 0.004 * S);
    const wheel = makeMesh(`scale_caster_wheel_${tag}`, casterGeo, matRubber);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(cx, rCaster + 0.005 * S, cz);
    animGroup.add(bracket, wheel);
  }
  casterGeo.dispose();
  casterBracketGeo.dispose();

  // 2. Sculpted Vertical Column, Cast Boot, Rear Service Spine & Ergonomic Side Grips
  const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.068 * S, 0.115 * S, L.colD + 0.056 * S, 0.018 * S, 2, L.smooth, 0.80));
  const bootMesh = markNamedPart(makeMesh('scale_column_boot', bootGeo, matShell));
  bootMesh.position.set(0, L.footH + L.baseH + 0.042 * S, L.colZ);
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH + 0.04 * S, L.colD, 0.018 * S, 2, L.smooth, 0.90));
  const colMesh = markNamedPart(makeMesh('scale_column_pillar', colGeo, matShell));
  colMesh.position.set(0, L.footH + L.baseH + L.colH * 0.5, L.colZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  const frontStripMesh = makeMesh('scale_column_front_strip', makeRoundedBox(L.colW * 0.44, L.colH * 0.78, 0.016 * S, 0.005 * S, 1, 2.5), matSteel);
  frontStripMesh.position.set(0, L.footH + L.baseH + L.colH * 0.50, L.colZ + L.colD * 0.5 + 0.002 * S);
  animGroup.add(frontStripMesh);

  mountSurfaceDecal('scale_column_badge_decal', colMesh, matBadgeDecal, [L.colW * 0.78, 0.042 * S], {
    face: '+z',
    offsetUV: [0, L.colH * 0.24],
    surfaceOffset: 0.012 * S,
    parent: animGroup
  });

  // Rear Service Panel & Ventilation Detail (-Z back_34 polish)
  const rearHatchGeo = makeRecessedPanel(L.colW * 0.72, 0.16 * S, 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S);
  const rearHatch = markNamedPart(makeMesh('scale_rear_service_panel', rearHatchGeo, matSteel));
  rearHatch.rotation.y = Math.PI;
  rearHatch.position.set(0, L.footH + L.baseH + 0.22 * S, L.colZ - L.colD * 0.5 - 0.002 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const cableChannel = makeMesh('scale_rear_cable_duct', makeRoundedBox(0.024 * S, L.colH * 0.62, 0.018 * S, 0.006 * S, 1, 2.5), matRubber);
  cableChannel.position.set(L.colW * 0.24, L.footH + L.baseH + L.colH * 0.58, L.colZ - L.colD * 0.5 - 0.003 * S);
  animGroup.add(cableChannel);

  // Twin Sculpted Patient Side Handgrips on Upper Column
  const rGrip = 0.013 * S;
  const gripMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  const gripTopY = L.colTopY - 0.16 * S;
  const gripBotY = L.colTopY - 0.44 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xInner = sx * (L.colW * 0.5 - 0.004 * S);
    const xOuter = sx * (L.colW * 0.5 + 0.072 * S);
    const gripCurve = makeTaperedTube([
      [xInner, gripTopY, L.colZ],
      [xOuter, gripTopY - 0.015 * S, L.colZ + 0.012 * S],
      [xOuter, gripBotY + 0.015 * S, L.colZ + 0.012 * S],
      [xInner, gripBotY, L.colZ]
    ], rGrip, 16, 10);
    const gripMesh = markNamedPart(makeMesh(`scale_side_grip_${tag}`, gripCurve, matSteel));
    const mountTop = makeMesh(`scale_grip_mount_top_${tag}`, gripMountGeo, matTrim);
    mountTop.position.set(sx * (L.colW * 0.5 + 0.004 * S), gripTopY, L.colZ);
    const mountBot = makeMesh(`scale_grip_mount_bot_${tag}`, gripMountGeo, matTrim);
    mountBot.position.set(sx * (L.colW * 0.5 + 0.004 * S), gripBotY, L.colZ);
    animGroup.add(gripMesh, mountTop, mountBot);
    gripCurve.dispose();
  }
  gripMountGeo.dispose();

  // 3. Tilted Clinical Readout Console Head, LCD Display, Glass Lens & Tactile Keypad
  const headYoke = makeMesh('scale_head_yoke', bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 1.18, 0.075 * S, L.colD * 1.15, 0.014 * S, 2, L.smooth)), matSteel);
  headYoke.position.set(0, L.colTopY - 0.010 * S, L.colZ + 0.008 * S);
  animGroup.add(headYoke);

  const headGroup = makeOffsetGroup(animGroup, 'scale_head_tilt_offset', { rot: [-0.20, 0, 0], pos: [0, L.headY, L.headZ] });

  const headHousingGeo = makeRecessedPanel(L.headW, L.headH, L.headD, 0.022 * S, 0.024 * S, 0.014 * S, { upAxis: '+z' });
  const headHousing = markNamedPart(makeMesh('scale_head_housing', headHousingGeo, matShell));
  headGroup.add(headHousing);
  headHousingGeo.dispose();

  const headAccentCap = makeMesh('scale_head_accent_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.008 * S, 0.024 * S, L.headD + 0.006 * S, 0.008 * S, 2, L.smooth)), matTrim);
  headAccentCap.position.set(0, L.headH * 0.5 - 0.006 * S, 0);
  headGroup.add(headAccentCap);

  const lcdPlateW = L.headW - 0.068 * S;
  const lcdPlateH = L.headH * 0.54;
  const lcdBacking = makeMesh('scale_lcd_backing', makeRoundedBox(lcdPlateW, lcdPlateH, 0.010 * S, 0.003 * S, 1, 2.5), matRubber, false);
  lcdBacking.position.set(0, 0.018 * S, L.headD * 0.5 - 0.021 * S);
  headGroup.add(lcdBacking);

  mountSurfaceDecal('scale_lcd_screen', lcdBacking, matLcdDecal, [lcdPlateW * 0.96, lcdPlateH * 0.94], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: headGroup
  });

  const lcdGlass = makeMesh('scale_lcd_glass', makeRoundedBox(lcdPlateW + 0.006 * S, lcdPlateH + 0.006 * S, 0.006 * S, 0.003 * S, 1, 2.5), matGlass, false);
  lcdGlass.position.set(0, 0.018 * S, L.headD * 0.5 - 0.005 * S);
  headGroup.add(lcdGlass);

  const statusLed = makeMesh('scale_status_led', makeRoundedBox(0.056 * S, 0.009 * S, 0.010 * S, 0.004 * S, 1, 2.4), matLed, false);
  statusLed.position.set(L.headW * 0.30, L.headH * 0.36, L.headD * 0.5 - 0.004 * S);
  headGroup.add(statusLed);

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const btnXList = [-0.095 * S, -0.032 * S, 0.032 * S, 0.095 * S];
  for (const [bi, bx] of btnXList.entries()) {
    const btnMat = bi === 0 ? matLever : matTrim;
    const btn = makeMesh(`scale_keypad_btn_${bi + 1}`, btnGeo, btnMat);
    btn.position.set(bx, -L.headH * 0.31, L.headD * 0.5 - 0.008 * S);
    headGroup.add(btn);
  }
  btnGeo.dispose();

  // Rear Console Vents (-Z back_34 polish)
  const ventGeo = makeRoundedBox(L.headW * 0.52, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const [vi, vy] of [[-0.028 * S], [0], [0.028 * S]].map((v, i) => [i, v[0]])) {
    const vent = makeMesh(`scale_head_rear_vent_${vi + 1}`, ventGeo, matRubber);
    vent.position.set(0, vy, -L.headD * 0.5 - 0.002 * S);
    headGroup.add(vent);
  }
  ventGeo.dispose();

  // 4. Classic Graduated Balance Beam, Sliding Poise Weight & Beam Lock Lever
  const beamBar = markNamedPart(makeMesh('scale_balance_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matSteel));
  beamBar.position.set(0, L.beamY, L.beamZ);
  animGroup.add(beamBar);

  makeStrutBetween('scale_beam_mount_l', [-L.colW * 0.36, L.beamY, L.colZ + L.colD * 0.42], [-L.colW * 0.36, L.beamY, L.beamZ], 0.011 * S, matSteel, { parent: animGroup });
  makeStrutBetween('scale_beam_mount_r', [L.colW * 0.36, L.beamY, L.colZ + L.colD * 0.42], [L.colW * 0.36, L.beamY, L.beamZ], 0.011 * S, matSteel, { parent: animGroup });

  const endLoopGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14);
  const beamEndLoop = makeMesh('scale_beam_end_loop', endLoopGeo, matBrass);
  beamEndLoop.position.set(L.beamW * 0.5 + 0.012 * S, L.beamY, L.beamZ);
  animGroup.add(beamEndLoop);
  endLoopGeo.dispose();

  const poiseSlidePivot = markNamedPart(mountPivotAtLocal('poise_slide_pivot', animGroup, [0, L.beamY, L.beamZ], {
    role: 'poise_weight_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.beamHalfSpan, L.beamHalfSpan] },
    defaultOpenRatio: openAmount
  }));
  const poiseOffsetX = -L.beamHalfSpan * 0.65 + openAmount * (L.beamHalfSpan * 1.35);
  const poiseOffset = makeOffsetGroup(poiseSlidePivot, 'poise_slide_offset', { pos: [poiseOffsetX, 0, 0] });

  const poisePts = [
    [-0.026 * S, 0.024 * S], [0.026 * S, 0.024 * S], [0.032 * S, -0.018 * S],
    [0, -0.030 * S], [-0.032 * S, -0.018 * S]
  ];
  const poiseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(poisePts, 0.030 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const poiseMesh = markNamedPart(makeMesh('scale_poise_weight', poiseGeo, matBrass));
  poiseMesh.position.set(0, -0.006 * S, 0);
  poiseOffset.add(poiseMesh);
  poiseGeo.dispose();

  // Beam Lock Lever (Rigid Hinge Pivot — Always Present)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.colW * 0.5 - 0.014 * S, L.colTopY - 0.025 * S, L.colZ + 0.008 * S], {
    role: 'beam_lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.72, 0, 0] });
  const leverShaft = makeMesh('scale_lock_lever_shaft', makeRoundedBox(0.016 * S, 0.016 * S, 0.088 * S, 0.005 * S, 1, 2.5), matSteel);
  leverShaft.position.set(-0.006 * S, 0, 0.036 * S);
  const leverKnob = makeMesh('scale_lock_lever_knob', makeLatheProfile([[0, 0], [0.018 * S, 0.006 * S], [0.018 * S, 0.030 * S], [0, 0.036 * S]], 10), matLever);
  leverKnob.rotation.x = Math.PI * 0.5;
  leverKnob.position.set(-0.006 * S, 0, 0.072 * S);
  leverOff.add(leverShaft, leverKnob);

  // 5. Optional Telescoping Stadiometer Height Rod & Hinged Flip-Out Measurement Arm
  if (hasHeightRod) {
    const matRulerDecal = makeCanvasDecal('mat_scale_ruler_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E6ECF2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#222831';
      for (let i = 0; i < 40; i++) {
        const y = 16 + i * 12;
        const isMajor = i % 5 === 0;
        ctx2d.fillRect(0, y, isMajor ? 46 : 24, isMajor ? 4 : 2);
        if (isMajor) {
          ctx2d.font = 'bold 18px monospace';
          ctx2d.textAlign = 'right';
          ctx2d.fillText(`${200 - i * 2}`, w - 10, y + 6, w - 58);
        }
      }
    }, { width: 128, height: 512, roughness: 0.34, metalness: 0.30 });

    const outerRail = markNamedPart(makeMesh('scale_stadio_outer_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.rodOuterH, 0.022 * S, 0.005 * S, 1, 2.6)), matSteel));
    outerRail.position.set(0, L.rodBaseY + L.rodOuterH * 0.5, L.rodZ);
    animGroup.add(outerRail);

    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.034 * S, 0.044 * S, 0.006 * S, 1, 2.5));
    for (const [bi, by] of [[1, L.rodBaseY + 0.14 * S], [2, L.colTopY - 0.12 * S]]) {
      const brk = makeMesh(`scale_stadio_bracket_${bi}`, brkGeo, matTrim);
      brk.position.set(0, by, L.colZ - L.colD * 0.5 - 0.012 * S);
      animGroup.add(brk);
    }
    brkGeo.dispose();

    const stadioSlidePivot = markNamedPart(mountPivotAtLocal('stadiometer_slide_pivot', animGroup, [0, L.headTopY + 0.055 * S, L.rodZ], {
      role: 'stadiometer_extension',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [0, L.rodStroke] },
      defaultOpenRatio: openAmount
    }));
    const stadioSlideOff = makeOffsetGroup(stadioSlidePivot, 'stadiometer_slide_offset', { pos: [0, openAmount * L.rodStroke, 0] });

    const innerRodLen = 0.52 * S;
    const innerRod = markNamedPart(makeMesh('scale_stadio_inner_rod', makeRoundedBox(0.022 * S, innerRodLen, 0.016 * S, 0.004 * S, 1, 2.6), matSteel));
    innerRod.position.set(0, -innerRodLen * 0.5 + 0.022 * S, 0);
    stadioSlideOff.add(innerRod);

    mountSurfaceDecal('scale_stadio_ruler_decal', innerRod, matRulerDecal, [0.018 * S, innerRodLen * 0.88], {
      face: '-z',
      surfaceOffset: 0.003 * S,
      parent: stadioSlideOff
    });

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', stadioSlideOff, [0, 0.022 * S, 0], {
      role: 'stadiometer_arm_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 90] },
      defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [openAmount * (Math.PI * 0.5), 0, 0] });

    const paddleCollar = makeMesh('scale_stadio_hinge_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5)), matTrim);
    const paddleArm = markNamedPart(makeMesh('scale_stadio_paddle', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.paddleLen, 0.016 * S, 0.006 * S, 2, L.smooth, 0.86)), matTrim));
    paddleArm.position.set(0, L.paddleLen * 0.5, 0);
    const paddleTipPad = makeMesh('scale_stadio_tip_pad', makeRoundedBox(0.056 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.5), matRubber);
    paddleTipPad.position.set(0, L.paddleLen, 0);
    lidOff.add(paddleCollar, paddleArm, paddleTipPad);
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.platTopY, L.platCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_foot_ik']
  });
  addSocket('top_stack', animGroup, [0, L.headTopY + 0.012 * S, L.headZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, platMesh], {
    name: 'col_scale_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([colMesh, headHousing], {
    name: 'col_scale_column',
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