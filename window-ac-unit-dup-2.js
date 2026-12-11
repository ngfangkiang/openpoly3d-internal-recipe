// Asset: window_ac_unit | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'window_ac_unit',
  name: 'Window AC Unit',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'sliding_filter', 'customizable_colorway'],
  sceneTags: ['retro', 'appliance', 'ac', 'air_conditioner', 'window_unit', 'urban', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top casing ledge for small potted plants, remotes, or tabletop props',
    slot_1: 'Front cool-air discharge vent for airflow VFX or temperature status tags',
    slot_2: 'Rear condenser exhaust port for heat-shimmer VFX or condensate drain routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_cream',
      options: ['retro_cream', 'arctic_white', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.02
    },
    hasAccordionWings: {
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
      min: 0.75,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Cream 8000 BTU',
      values: { colorway: 'retro_cream', accentColor: '', unitWidth: 0.62, hasAccordionWings: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arctic Sleeper',
      values: { colorway: 'arctic_white', accentColor: '', unitWidth: 0.48, hasAccordionWings: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Slate Commercial',
      values: { colorway: 'industrial_slate', accentColor: '', unitWidth: 0.78, hasAccordionWings: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Cool Active',
      values: { colorway: 'retro_cream', accentColor: '#00E5FF', unitWidth: 0.64, hasAccordionWings: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Chassis Service Mode',
      values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', unitWidth: 0.72, hasAccordionWings: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_desk_fan',
    'wall_thermostat_panel',
    'vintage_space_heater',
    'apartment_breaker_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_cream', 'arctic_white', 'industrial_slate'], 'retro_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.48, 0.78, 0.62);
  const hasAccordionWings = options.hasAccordionWings !== undefined ? Boolean(options.hasAccordionWings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasAccordionWings, openAmount, nightMode, scale: scaleVal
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
    retro_cream:      { shell: '#E8DFC8', chassis: '#8B949E', dark: '#2E343D', metal: '#B8C4D0', brass: '#D4A24C', led: '#00E5FF', copper: '#C87849' },
    arctic_white:     { shell: '#EDF2F7', chassis: '#7D8894', dark: '#2A3038', metal: '#C2CDD8', brass: '#7FA6C9', led: '#3FB950', copper: '#C4764A' },
    industrial_slate: { shell: '#5A6573', chassis: '#3D4550', dark: '#22272E', metal: '#9AA6B4', brass: '#E09F3E', led: '#FF9E2C', copper: '#B86A3D' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_cream;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.024 * S;
  const bodyW = unitWidth * S;
  const bodyH = 0.38 * S;
  const rearD = 0.42 * S;
  const faceD = 0.085 * S;
  const faceW = bodyW + 0.032 * S;
  const faceH = bodyH + 0.026 * S;
  const totalD = rearD + faceD;
  const rearZCenter = -faceD * 0.5;
  const faceSplitZ = rearZCenter + rearD * 0.5;
  const faceZCenter = faceSplitZ + faceD * 0.5 - 0.014 * S;
  const faceFrontZ = faceZCenter + faceD * 0.5;
  const rearBackZ = rearZCenter - rearD * 0.5;
  const bodyCenterY = footH + bodyH * 0.5;
  const ctrlW = Math.min(0.145 * S, faceW * 0.28);
  const ventZoneW = faceW - ctrlW - 0.056 * S;
  const ventZoneX = -ctrlW * 0.5 - 0.008 * S;
  const ctrlX = faceW * 0.5 - ctrlW * 0.5 - 0.020 * S;
  const dischargeH = faceH * 0.34;
  const dischargeY = bodyCenterY + faceH * 0.24;
  const intakeH = faceH * 0.44;
  const intakeY = bodyCenterY - faceH * 0.21;
  const fanX = -bodyW * 0.10;
  const fanY = bodyCenterY;
  const rearFanZ = rearBackZ + 0.022 * S;
  const wingW = 0.135 * S;
  const wingH = bodyH - 0.020 * S;
  const wingZ = faceSplitZ - 0.036 * S;

  const L = strictLayout({
    S, footH, bodyW, bodyH, rearD, faceD, faceW, faceH, totalD,
    rearZCenter, faceSplitZ, faceZCenter, faceFrontZ, rearBackZ, bodyCenterY,
    ctrlW, ventZoneW, ventZoneX, ctrlX, dischargeH, dischargeY, intakeH, intakeY,
    fanX, fanY, rearFanZ, wingW, wingH, wingZ
  });

  const matShell = makeMat('mat_ac_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.44,
    metalness: 0.05,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matChassis = makeMat('mat_ac_chassis', 'secondary_trim', {
    color: pal.chassis,
    roughness: 0.54,
    metalness: 0.28,
    hdrMetalness: 0.62,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matDark = makeMat('mat_ac_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_ac_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matCopper = makeMat('mat_ac_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_ac_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_ac_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matLed = makeMat('mat_ac_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matControlDecal = makeCanvasDecal('mat_ac_control_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7886';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#0B1319';
    ctx2d.fillRect(22, 24, w - 44, 78);
    ctx2d.strokeStyle = '#3B4856';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 24, w - 44, 78);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('72°F', w * 0.5, 64, w - 64);

    ctx2d.fillStyle = '#C8D2DC';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('COOL · ECO', w * 0.5, 130, w - 36);

    ctx2d.strokeStyle = '#55606E';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(26, 152);
    ctx2d.lineTo(w - 26, 152);
    ctx2d.stroke();

    ctx2d.fillStyle = '#9AA6B2';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('TEMP', w * 0.5, 178, w - 36);
    ctx2d.fillText('MODE', w * 0.5, 292, w - 36);
  }, {
    width: 256,
    height: 384,
    transparent: false,
    roughness: 0.34,
    metalness: 0.12,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_ac_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262D36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COOL-MATIC', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, transparent: false, roughness: 0.30, metalness: 0.25 });

  const matSpecDecal = makeCanvasDecal('mat_ac_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6E9ED';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D99B26';
    ctx2d.fillRect(8, 8, w - 16, 28);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · 115V', w * 0.5, 22, w - 24);
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('8,000 BTU · R-32', w * 0.5, 62, w - 24);
    ctx2d.font = '12px monospace';
    ctx2d.fillText('SERIES CM-8000', w * 0.5, 92, w - 24);
  }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_cream;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ac_shell) matByName.mat_ac_shell.color.set(p.shell);
    if (matByName.mat_ac_chassis) matByName.mat_ac_chassis.color.set(p.chassis);
    if (matByName.mat_ac_dark) matByName.mat_ac_dark.color.set(p.dark);
    if (matByName.mat_ac_metal) matByName.mat_ac_metal.color.set(p.metal);
    if (matByName.mat_ac_copper) matByName.mat_ac_copper.color.set(p.copper);
    if (matByName.mat_ac_brass) matByName.mat_ac_brass.color.set(p.brass);
    if (matByName.mat_ac_led) {
      matByName.mat_ac_led.color.set(lHex);
      setDayEmissive(matByName.mat_ac_led, lHex, 0.22);
      setNightEmissive(matByName.mat_ac_led, lHex, 1.45);
    }
    if (matByName.mat_ac_control_decal) {
      setDayEmissive(matByName.mat_ac_control_decal, lHex, 0.14);
      setNightEmissive(matByName.mat_ac_control_decal, lHex, 0.85);
    }
  });

  // 1. Primary Outdoor Metal Sleeve & Indoor Front Bezel
  const sleeveGeo = makeRoundedBox(L.bodyW, L.bodyH, L.rearD, 0.020 * S, 2, 2.4);
  const sleeveMesh = markNamedPart(makeMesh('ac_metal_sleeve', sleeveGeo, matChassis));
  sleeveMesh.position.set(0, L.bodyCenterY, L.rearZCenter);
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const seamCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, L.bodyH + 0.014 * S, 0.024 * S, 0.010 * S, 1, 2.8));
  const seamCollar = makeMesh('ac_seam_collar', seamCollarGeo, matDark);
  seamCollar.position.set(0, L.bodyCenterY, L.faceSplitZ - 0.004 * S);
  animGroup.add(seamCollar);
  seamCollarGeo.dispose();

  const bezelGeo = makeRoundedBox(L.faceW, L.faceH, L.faceD, 0.024 * S, 2, 2.35, 0.98);
  const bezelMesh = markNamedPart(makeMesh('ac_front_bezel', bezelGeo, matShell));
  bezelMesh.position.set(0, L.bodyCenterY, L.faceZCenter);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // 2. Rubber Vibration Feet (4 corners resting cleanly on y = 0)
  const rFoot = 0.026 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot * 0.92, 0],
    [rFoot, L.footH * 0.35],
    [rFoot * 0.82, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`ac_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(
        sx * (L.bodyW * 0.5 - 0.065 * S),
        0,
        L.rearZCenter + sz * (L.rearD * 0.5 - 0.060 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Front Upper Discharge Bay & Articulated Louver Pivot
  const disBayD = 0.032 * S;
  const disBayGeo = makeRecessedPanel(L.ventZoneW, L.dischargeH, disBayD, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' });
  const disBay = markNamedPart(makeMesh('ac_discharge_bay', disBayGeo, matDark));
  disBay.position.set(L.ventZoneX, L.dischargeY, L.faceFrontZ - 0.004 * S);
  animGroup.add(disBay);
  disBayGeo.dispose();

  const louverPivot = markNamedPart(mountPivotAtLocal('louver_pivot', animGroup, [L.ventZoneX, L.dischargeY, L.faceFrontZ + 0.002 * S], {
    role: 'louver_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 22] },
    defaultOpenRatio: openAmount
  }));
  const louverOffset = makeOffsetGroup(louverPivot, 'louver_open_offset', { rot: [-openAmount * 0.52, 0, 0] });

  const vaneW = L.ventZoneW - 0.038 * S;
  const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(vaneW, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const vy = (-0.5 + (i + 0.5) / 4) * (L.dischargeH - 0.034 * S);
    const vane = makeMesh(`ac_louver_vane_${i + 1}`, vaneGeo, matShell);
    vane.position.set(0, vy, 0.003 * S);
    louverOffset.add(vane);
  }
  vaneGeo.dispose();

  const vaneTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.dischargeH - 0.038 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const vaneTab = makeMesh('ac_louver_thumb_tab', vaneTabGeo, matBrass);
  vaneTab.position.set(vaneW * 0.18, 0, 0.010 * S);
  louverOffset.add(vaneTab);
  vaneTabGeo.dispose();

  // 4. Front Lower Intake Grille & Prismatic Slide-Out Filter Drawer
  const intBayD = 0.030 * S;
  const intBayGeo = makeRecessedPanel(L.ventZoneW, L.intakeH, intBayD, 0.016 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' });
  const intBay = markNamedPart(makeMesh('ac_intake_bay', intBayGeo, matDark));
  intBay.position.set(L.ventZoneX, L.intakeY, L.faceFrontZ - 0.004 * S);
  animGroup.add(intBay);
  intBayGeo.dispose();

  const drawerFilterPivot = markNamedPart(mountPivotAtLocal('drawer_filter_pivot', animGroup, [L.ventZoneX, L.intakeY, L.faceFrontZ - 0.002 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.14 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerFilterOffset = makeOffsetGroup(drawerFilterPivot, 'drawer_filter_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.14 * S] });

  const filterFrameW = L.ventZoneW - 0.030 * S;
  const filterFrameH = L.intakeH - 0.028 * S;
  const filterFrameGeo = makeRecessedPanel(filterFrameW, filterFrameH, 0.018 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const filterFrame = markNamedPart(makeMesh('ac_filter_frame', filterFrameGeo, matShell));
  filterFrame.position.set(0, 0, 0.002 * S);
  drawerFilterOffset.add(filterFrame);
  filterFrameGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(filterFrameW - 0.026 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const ry = (-0.5 + (i + 0.5) / 6) * (filterFrameH - 0.028 * S);
    const rib = makeMesh(`ac_intake_rib_${i + 1}`, ribGeo, matMetal);
    rib.position.set(0, ry, 0.006 * S);
    drawerFilterOffset.add(rib);
  }
  ribGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const pullTab = makeMesh('ac_filter_pull_tab', pullTabGeo, matBrass);
  pullTab.position.set(0, filterFrameH * 0.5 - 0.006 * S, 0.012 * S);
  drawerFilterOffset.add(pullTab);
  pullTabGeo.dispose();

  // 5. Right-Side Control Console Bay, Rotary Dials, LED Display & Fresh-Air Lever
  const ctrlBayH = L.faceH - 0.048 * S;
  const ctrlBayGeo = makeRecessedPanel(L.ctrlW, ctrlBayH, 0.026 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
  const ctrlBay = markNamedPart(makeMesh('ac_control_bay', ctrlBayGeo, matDark));
  ctrlBay.position.set(L.ctrlX, L.bodyCenterY, L.faceFrontZ - 0.003 * S);
  animGroup.add(ctrlBay);
  ctrlBayGeo.dispose();

  mountSurfaceDecal('ac_control_faceplate', ctrlBay, matControlDecal, [L.ctrlW - 0.028 * S, ctrlBayH - 0.028 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const lensGeo = makeRoundedBox(L.ctrlW - 0.032 * S, ctrlBayH * 0.24, 0.006 * S, 0.002 * S, 1, 2.6);
  const lensMesh = makeMesh('ac_display_lens', lensGeo, matGlass, false);
  lensMesh.position.set(L.ctrlX, L.bodyCenterY + ctrlBayH * 0.30, L.faceFrontZ + 0.005 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const rDial = Math.min(0.024 * S, L.ctrlW * 0.21);
  const dialGeo = makeLatheProfile([
    [0, 0],
    [rDial, 0],
    [rDial * 0.96, 0.016 * S],
    [rDial * 0.80, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, rDial * 0.85, 0.006 * S, 0.0015 * S, 1, 2.6));
  const dialYs = [L.bodyCenterY - ctrlBayH * 0.04, L.bodyCenterY - ctrlBayH * 0.30];
  for (const [dIdx, dy] of dialYs.entries()) {
    const dial = markNamedPart(makeMesh(`ac_control_dial_${dIdx + 1}`, dialGeo, matMetal));
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(L.ctrlX, dy, L.faceFrontZ - 0.003 * S);
    animGroup.add(dial);

    const ptr = makeMesh(`ac_dial_pointer_${dIdx + 1}`, pointerGeo, matBrass);
    ptr.position.set(L.ctrlX, dy + rDial * 0.22, L.faceFrontZ + 0.020 * S);
    ptr.rotation.z = dIdx === 0 ? -0.45 : 0.35;
    animGroup.add(ptr);
  }
  dialGeo.dispose();
  pointerGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.007 * S, 10, 8);
  const ledMain = makeMesh('ac_power_led', ledGeo, matLed, false);
  ledMain.position.set(L.ctrlX - L.ctrlW * 0.22, L.bodyCenterY + ctrlBayH * 0.12, L.faceFrontZ + 0.003 * S);
  animGroup.add(ledMain);
  const ledEco = makeMesh('ac_eco_led', ledGeo, matLed, false);
  ledEco.position.set(L.ctrlX + L.ctrlW * 0.22, L.bodyCenterY + ctrlBayH * 0.12, L.faceFrontZ + 0.003 * S);
  animGroup.add(ledEco);
  ledGeo.dispose();

  // Fresh-Air Vent Lever Pivot
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.ctrlX, L.bodyCenterY + ctrlBayH * 0.44, L.faceFrontZ + 0.002 * S], {
    role: 'vent_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, (openAmount - 0.5) * 0.55] });
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.8));
  const leverMesh = makeMesh('ac_vent_lever_knob', leverGeo, matBrass);
  leverMesh.position.set(0, 0, 0.008 * S);
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  // Brand Nameplate Decal on Upper Front Bezel Strip
  mountSurfaceDecal('ac_brand_badge', bezelMesh, matBrandDecal, [0.14 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [L.ventZoneX, L.faceH * 0.445],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Top Window-Sash Locking Channel & Side Cooling Louvers (Top-Down & Side Polish)
  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  const topRail = markNamedPart(makeMesh('ac_top_sash_rail', topRailGeo, matMetal));
  topRail.position.set(0, L.footH + L.bodyH + 0.008 * S, L.wingZ);
  animGroup.add(topRail);
  topRailGeo.dispose();

  const topStampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.010 * S, L.rearD * 0.56, 0.004 * S, 1, 2.6));
  const topStamp = makeMesh('ac_top_stiffener_plate', topStampGeo, matChassis);
  topStamp.position.set(0, L.footH + L.bodyH + 0.002 * S, L.rearZCenter - 0.045 * S);
  animGroup.add(topStamp);
  topStampGeo.dispose();

  const sideVentL = L.rearD * 0.44;
  const sideVentH = L.bodyH * 0.54;
  const sideFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.009 * S, sideVentL - 0.030 * S, 0.0025 * S, 1, 2.8));
  const rScrew = 0.007 * S;
  const screwGeo = new THREE.CylinderGeometry(rScrew, rScrew, 0.008 * S, 6);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const sideBayGeo = makeRecessedPanel(0.020 * S, sideVentH, sideVentL, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
    const sideBay = makeMesh(`ac_side_louver_bay_${sTag}`, sideBayGeo, matDark);
    sideBay.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.bodyCenterY, L.rearZCenter - 0.055 * S);
    animGroup.add(sideBay);
    sideBayGeo.dispose();

    for (let i = 0; i < 5; i++) {
      const fy = L.bodyCenterY + (-0.5 + (i + 0.5) / 5) * (sideVentH - 0.028 * S);
      const fin = makeMesh(`ac_side_fin_${sTag}_${i + 1}`, sideFinGeo, matMetal);
      fin.position.set(sx * (L.bodyW * 0.5 + 0.007 * S), fy, L.rearZCenter - 0.055 * S);
      fin.rotation.z = sx * 0.35;
      animGroup.add(fin);
    }

    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`ac_side_screw_${sTag}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), L.bodyCenterY + sy * (L.bodyH * 0.38), L.faceSplitZ - 0.024 * S);
      animGroup.add(bolt);
    }
  }
  sideFinGeo.dispose();
  screwGeo.dispose();

  // Side Technical Spec Plate Decal (right outdoor wall)
  mountSurfaceDecal('ac_spec_plate', sleeveMesh, matSpecDecal, [0.11 * S, 0.055 * S], {
    face: '-x',
    offsetUV: [L.rearD * 0.28, L.bodyH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Outdoor Rear Condenser Bay, Copper Coils, Spinning Fan & Guard (Back-3/4 Polish)
  const rearBayW = L.bodyW - 0.044 * S;
  const rearBayH = L.bodyH - 0.044 * S;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.038 * S, 0.022 * S, 0.026 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('ac_rear_condenser_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.bodyCenterY, L.rearBackZ + 0.005 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  // Aluminum Radiator Fin Bank inside rear bay
  const finBankGeo = makeRoundedBox(rearBayW - 0.048 * S, rearBayH - 0.048 * S, 0.012 * S, 0.003 * S, 1, 2.8);
  const finBank = makeMesh('ac_radiator_fin_bank', finBankGeo, matMetal);
  finBank.position.set(0, L.bodyCenterY, L.rearBackZ + 0.018 * S);
  animGroup.add(finBank);
  finBankGeo.dispose();

  // Copper Condenser U-Bend Coils (asymmetric right side of rear bay)
  const rCoil = 0.0075 * S;
  const coilX = rearBayW * 0.32;
  for (let c = 0; c < 4; c++) {
    const cy = L.bodyCenterY + (-0.5 + (c + 0.5) / 4) * (rearBayH - 0.090 * S);
    const uPts = [
      [coilX, cy - 0.016 * S, L.rearBackZ + 0.014 * S],
      [coilX + 0.016 * S, cy - 0.012 * S, L.rearBackZ - 0.006 * S],
      [coilX + 0.016 * S, cy + 0.012 * S, L.rearBackZ - 0.006 * S],
      [coilX, cy + 0.016 * S, L.rearBackZ + 0.014 * S]
    ];
    const coilGeo = makeTaperedTube(uPts, rCoil, 10, 8);
    const coilMesh = makeMesh(`ac_copper_coil_${c + 1}`, coilGeo, matCopper);
    animGroup.add(coilMesh);
    coilGeo.dispose();
  }

  // Spinning Condenser Fan (rotor_pivot centered at rear fan axis)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.fanX, L.fanY, L.rearFanZ - 0.014 * S], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 220, spinAxis: 'z' }
  }));

  const rFan = Math.min(rearBayH * 0.38, rearBayW * 0.28);
  const hubGeo = makeLatheProfile([
    [0, -0.012 * S],
    [rFan * 0.26, -0.012 * S],
    [rFan * 0.24, 0.012 * S],
    [0, 0.012 * S]
  ], 12);
  const hubMesh = makeMesh('ac_fan_hub', hubGeo, matDark);
  hubMesh.rotation.x = Math.PI * 0.5;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const bladeLen = rFan * 0.78;
  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeLen, rFan * 0.34, 0.006 * S, 0.002 * S, 1, 2.6));
  for (let b = 0; b < 4; b++) {
    const ang = (b * Math.PI) * 0.5;
    const bladeHolder = new THREE.Group();
    bladeHolder.rotation.z = ang;
    const blade = makeMesh(`ac_fan_blade_${b + 1}`, bladeGeo, matMetal);
    blade.position.set(rFan * 0.52, 0, 0);
    blade.rotation.x = 0.38;
    bladeHolder.add(blade);
    rotorPivot.add(bladeHolder);
  }
  bladeGeo.dispose();

  // Rear Galvanized Wire Fan Guard Rings + Cross Struts
  const guardZ = L.rearBackZ - 0.016 * S;
  for (const [rIdx, rRing] of [rFan * 0.96, rFan * 0.56].entries()) {
    const ringGeo = new THREE.TorusGeometry(rRing, 0.0055 * S, 8, 22);
    const ring = makeMesh(`ac_rear_guard_ring_${rIdx + 1}`, ringGeo, matMetal);
    ring.position.set(L.fanX, L.fanY, guardZ);
    animGroup.add(ring);
    ringGeo.dispose();
  }
  for (const ang of [0, Math.PI * 0.5]) {
    const dx = Math.cos(ang) * (rFan * 1.04);
    const dy = Math.sin(ang) * (rFan * 1.04);
    makeStrutBetween(`ac_rear_guard_strut_${ang === 0 ? 'h' : 'v'}`,
      [L.fanX - dx, L.fanY - dy, guardZ],
      [L.fanX + dx, L.fanY + dy, guardZ],
      0.0055 * S, matMetal, { embed: 0.008 * S, parent: animGroup }
    );
  }

  // Asymmetric Rear-Bottom Condensate Drain Elbow & Side Power Cord
  const drainPts = [
    [-L.bodyW * 0.36, L.footH + 0.036 * S, L.rearBackZ + 0.014 * S],
    [-L.bodyW * 0.36, L.footH + 0.032 * S, L.rearBackZ - 0.034 * S],
    [-L.bodyW * 0.36, L.footH + 0.008 * S, L.rearBackZ - 0.044 * S]
  ];
  const drainGeo = makeTaperedTube(drainPts, [0.011 * S, 0.010 * S, 0.009 * S], 10, 8);
  const drainMesh = markNamedPart(makeMesh('ac_condensate_drain', drainGeo, matDark));
  animGroup.add(drainMesh);
  drainGeo.dispose();

  const rCord = 0.0065 * S;
  const cordPts = [
    [L.faceW * 0.5 - 0.008 * S, L.footH + 0.048 * S, L.faceZCenter],
    [L.faceW * 0.5 + 0.036 * S, L.footH + 0.032 * S, L.faceZCenter + 0.012 * S],
    [L.faceW * 0.5 + 0.048 * S, L.footH + 0.010 * S, L.faceZCenter - 0.045 * S],
    [L.faceW * 0.5 + 0.018 * S, L.footH + 0.008 * S, L.faceZCenter - 0.085 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, rCord, 12, 8);
  const cordMesh = makeMesh('ac_power_cord', cordGeo, matDark);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 8. Conditional Accordion Window Wings & Under-Sill Support Brackets (structure knob)
  if (hasAccordionWings) {
    const pleatPts = [];
    const pleats = 5;
    const stepW = L.wingW / pleats;
    for (let p = 0; p <= pleats; p++) {
      pleatPts.push([p * stepW, (p % 2 === 0 ? 0.010 : -0.010) * S]);
    }
    for (let p = pleats; p >= 0; p--) {
      pleatPts.push([p * stepW, (p % 2 === 0 ? 0.004 : -0.016) * S]);
    }
    const curtainGeo = makeBeveledExtrude(pleatPts, L.wingH - 0.024 * S, 0.002 * S, {
      axis: 'y', bevelSegments: 1
    });
    const wingBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW + 0.018 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.8));
    const wingStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.wingH, 0.026 * S, 0.004 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const innerX = sx * (L.bodyW * 0.5 - 0.008 * S);
      const midX = sx * (L.bodyW * 0.5 + L.wingW * 0.5 - 0.004 * S);
      const outerX = sx * (L.bodyW * 0.5 + L.wingW - 0.004 * S);

      const curtain = markNamedPart(makeMesh(`ac_accordion_curtain_${sTag}`, curtainGeo, matDark));
      curtain.position.set(sx > 0 ? innerX : outerX, L.bodyCenterY, L.wingZ);
      animGroup.add(curtain);

      const topBar = makeMesh(`ac_wing_top_bar_${sTag}`, wingBarGeo, matMetal);
      topBar.position.set(midX, L.bodyCenterY + L.wingH * 0.5 - 0.006 * S, L.wingZ);
      animGroup.add(topBar);

      const botBar = makeMesh(`ac_wing_bot_bar_${sTag}`, wingBarGeo, matMetal);
      botBar.position.set(midX, L.bodyCenterY - L.wingH * 0.5 + 0.006 * S, L.wingZ);
      animGroup.add(botBar);

      const outerStile = makeMesh(`ac_wing_outer_stile_${sTag}`, wingStileGeo, matMetal);
      outerStile.position.set(outerX, L.bodyCenterY, L.wingZ);
      animGroup.add(outerStile);

      // Angled under-sill support strut beneath outdoor sleeve
      makeStrutBetween(`ac_sill_support_strut_${sTag}`,
        [sx * (L.bodyW * 0.36), L.footH + 0.012 * S, L.rearBackZ + 0.075 * S],
        [sx * (L.bodyW * 0.36), L.footH + 0.012 * S, L.faceSplitZ - 0.020 * S],
        0.011 * S, matMetal, { embed: 0.012 * S, parent: animGroup }
      );
    }
    curtainGeo.dispose();
    wingBarGeo.dispose();
    wingStileGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH + 0.018 * S, L.rearZCenter], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.ventZoneX, L.dischargeY, L.faceFrontZ + 0.024 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.fanX, L.fanY, L.rearBackZ - 0.030 * S], [0, Math.PI, 0], {
    accepts: ['vfx_status', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_ac_body',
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