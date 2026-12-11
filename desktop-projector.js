// Asset: desktop_projector | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'desktop_projector',
  name: 'Desktop Projector',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['projector', 'retro_tech', 'cinema', 'office', 'optics', 'electronics', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of closed projector lid for stacking remotes or small props',
    interior_socket: 'Inside top optical service bay for lamp cartridges or status VFX',
    lens_fx: 'Front optical lens emitter for projection beam or lens flare VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_ivory',
      options: ['studio_ivory', 'cinema_charcoal', 'retro_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasCarryHandle: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Ivory Projector',
      values: { colorway: 'studio_ivory', accentColor: '', bodyWidth: 0.56, hasCarryHandle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Mini',
      values: { colorway: 'cinema_charcoal', accentColor: '', bodyWidth: 0.44, hasCarryHandle: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Cinema Pro Wide',
      values: { colorway: 'cinema_charcoal', accentColor: '#FF9E2C', bodyWidth: 0.72, hasCarryHandle: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Screening Night Mode',
      values: { colorway: 'retro_mint', accentColor: '#00E5FF', bodyWidth: 0.60, hasCarryHandle: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Service Bay',
      values: { colorway: 'retro_mint', accentColor: '#FF3B6B', bodyWidth: 0.64, hasCarryHandle: false, openAmount: 0.7, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retractable_projection_screen',
    'wireless_presenter_remote',
    'vintage_slide_carousel',
    'rolling_av_projector_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_ivory', 'cinema_charcoal', 'retro_mint'], 'studio_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.44, 0.72, 0.56);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCarryHandle, openAmount, nightMode, scale: scaleVal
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
    studio_ivory: {
      body: '#EAE4D7', trim: '#3B424C', metal: '#BDC8D4', copper: '#C87D4B',
      cavity: '#272C34', accent: '#FF6B35', lensGlow: '#00E5FF'
    },
    cinema_charcoal: {
      body: '#3C424D', trim: '#23272F', metal: '#D4A24C', copper: '#B87344',
      cavity: '#1B1E24', accent: '#FF9E2C', lensGlow: '#FFCA58'
    },
    retro_mint: {
      body: '#88BEA9', trim: '#34423E', metal: '#CFD8DC', copper: '#C9824E',
      cavity: '#232C2A', accent: '#FF3B6B', lensGlow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_ivory;
  const accentHex = resolveHex(accentColor, pal.accent);
  const lensHex = resolveHex(accentColor, pal.lensGlow);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.21 * S;
  const bodyD = 0.44 * S;
  const footH = 0.036 * S;
  const chassisY = footH + bodyH * 0.5;
  const lidH = 0.042 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5 + 0.014 * S;
  const lensOffsetX = -bodyW * 0.21;
  const lensY = footH + bodyH * 0.54;
  const lensFrontZ = bodyD * 0.5;
  const rLensOuter = Math.min(bodyH * 0.36, bodyW * 0.155);
  const rFoot = 0.036 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, chassisY, lidH, lidHingeY, lidHingeZ,
    lensOffsetX, lensY, lensFrontZ, rLensOuter, rFoot, smooth
  });

  const matBody = makeMat('mat_proj_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_proj_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_proj_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_proj_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCavity = makeMat('mat_proj_cavity', 'secondary_trim', {
    color: pal.cavity, roughness: 0.88, metalness: 0.02
  });
  const matGlass = makeMat('mat_proj_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLensCore = makeMat('mat_proj_lens_core', 'emissive_core', {
    color: lensHex, roughness: 0.12, metalness: 0.12,
    emissive: lensHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: lensHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lensHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_proj_status_led', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matTopBadge = makeCanvasDecal('mat_proj_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#BDC8D4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(22, 24, 18, h - 48);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUMINA 4K', 56, h * 0.42, w - 76);
    ctx2d.fillStyle = '#A8B5C4';
    ctx2d.font = '600 22px monospace';
    ctx2d.fillText('OPTICAL PROJECTION UNIT', 56, h * 0.74, w - 76);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.20 });

  const matRearIoLabel = makeCanvasDecal('mat_proj_rear_io', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7684';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E0E6ED';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = ['HDMI 1', 'HDMI 2', 'USB-C', 'AUDIO', 'AC IN'];
    for (let i = 0; i < labels.length; i++) {
      const cx = (w / labels.length) * (i + 0.5);
      ctx2d.fillText(labels[i], cx, h * 0.52, (w / labels.length) - 14);
    }
  }, { width: 512, height: 96, roughness: 0.42, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_ivory;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.lensGlow);
    if (matByName.mat_proj_body) matByName.mat_proj_body.color.set(p.body);
    if (matByName.mat_proj_trim) matByName.mat_proj_trim.color.set(p.trim);
    if (matByName.mat_proj_metal) matByName.mat_proj_metal.color.set(p.metal);
    if (matByName.mat_proj_copper) matByName.mat_proj_copper.color.set(p.copper);
    if (matByName.mat_proj_cavity) matByName.mat_proj_cavity.color.set(p.cavity);
    if (matByName.mat_proj_lens_core) {
      matByName.mat_proj_lens_core.color.set(lHex);
      setDayEmissive(matByName.mat_proj_lens_core, lHex, 0.22);
      setNightEmissive(matByName.mat_proj_lens_core, lHex, 1.55);
    }
    if (matByName.mat_proj_status_led) {
      matByName.mat_proj_status_led.color.set(aHex);
      setDayEmissive(matByName.mat_proj_status_led, aHex, 0.28);
      setNightEmissive(matByName.mat_proj_status_led, aHex, 1.35);
    }
  });

  // --- Primary Chassis (Hollow Top Service Bay via makeRecessedPanel +y) ---
  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.040 * S, L.bodyH * 0.66, 0.015 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('projector_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.chassisY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.020 * S, 0.034 * S, L.bodyD - 0.020 * S, 0.010 * S, 2, L.smooth));
  const skirtMesh = markNamedPart(makeMesh('projector_lower_skirt', skirtGeo, matTrim));
  skirtMesh.position.set(0, L.footH + 0.010 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // --- 4 Corner Rubber Feet + Center Front Tilt Foot ---
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot, 0.008 * S],
    [L.rFoot * 0.92, L.footH * 0.72],
    [L.rFoot * 0.76, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`projector_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), 0, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const tiltFootGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.010 * S],
    [0.024 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  const tiltFoot = markNamedPart(makeMesh('projector_tilt_foot', tiltFootGeo, matMetal));
  tiltFoot.position.set(0, 0, L.bodyD * 0.5 - 0.056 * S);
  animGroup.add(tiltFoot);
  tiltFootGeo.dispose();

  // --- Front Optical Lens Assembly & Prismatic Focus Ring ---
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLensOuter * 1.12, 0],
    [L.rLensOuter * 1.12, 0.016 * S],
    [L.rLensOuter * 1.02, 0.032 * S],
    [L.rLensOuter * 0.86, 0.032 * S],
    [0, 0.026 * S]
  ], 22));
  const lensBezel = markNamedPart(makeMesh('lens_mount_bezel', bezelGeo, matMetal));
  lensBezel.rotation.x = Math.PI * 0.5;
  lensBezel.position.set(L.lensOffsetX, L.lensY, L.lensFrontZ - 0.010 * S);
  animGroup.add(lensBezel);
  bezelGeo.dispose();

  const lensFocusPivot = markNamedPart(mountPivotAtLocal('lens_focus_pivot', animGroup, [L.lensOffsetX, L.lensY, L.lensFrontZ + 0.014 * S], {
    role: 'focus_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.032 * S] },
    defaultOpenRatio: openAmount
  }));
  const lensFocusOffset = makeOffsetGroup(lensFocusPivot, 'lens_focus_offset', { pos: [0, 0, openAmount * 0.022 * S] });

  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rLensOuter * 0.90, -0.012 * S],
    [L.rLensOuter * 0.90, 0.052 * S],
    [L.rLensOuter * 0.96, 0.058 * S],
    [L.rLensOuter * 0.96, 0.072 * S],
    [L.rLensOuter * 0.84, 0.078 * S],
    [L.rLensOuter * 0.72, 0.068 * S],
    [0, 0.064 * S]
  ], 24));
  const lensBarrel = markNamedPart(makeMesh('lens_barrel', barrelGeo, matMetal));
  lensBarrel.rotation.x = Math.PI * 0.5;
  lensFocusOffset.add(lensBarrel);
  barrelGeo.dispose();

  const focusRingGeo = makeLatheProfile([
    [0, 0.016 * S],
    [L.rLensOuter * 0.97, 0.016 * S],
    [L.rLensOuter * 0.99, 0.022 * S],
    [L.rLensOuter * 0.99, 0.044 * S],
    [L.rLensOuter * 0.97, 0.048 * S],
    [0, 0.048 * S]
  ], 22);
  const focusRing = markNamedPart(makeMesh('lens_focus_ring', focusRingGeo, matTrim));
  focusRing.rotation.x = Math.PI * 0.5;
  lensFocusOffset.add(focusRing);
  focusRingGeo.dispose();

  const gripRibGeo = makeRoundedBox(0.008 * S, 0.010 * S, 0.024 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 10; i++) {
    const ang = (i / 10) * Math.PI * 2;
    const rib = makeMesh(`lens_grip_rib_${i + 1}`, gripRibGeo, matTrim);
    rib.position.set(Math.cos(ang) * L.rLensOuter * 0.99, Math.sin(ang) * L.rLensOuter * 0.99, 0.033 * S);
    rib.rotation.z = ang;
    lensFocusOffset.add(rib);
  }
  gripRibGeo.dispose();

  const coreOpticGeo = makeLatheProfile([
    [0, 0.052 * S],
    [L.rLensOuter * 0.66, 0.052 * S],
    [L.rLensOuter * 0.60, 0.066 * S],
    [0, 0.072 * S]
  ], 18);
  const lensCore = markNamedPart(makeMesh('lens_lamp_core', coreOpticGeo, matLensCore, false));
  lensCore.rotation.x = Math.PI * 0.5;
  lensFocusOffset.add(lensCore);
  coreOpticGeo.dispose();

  const glassDomeGeo = makeLatheProfile([
    [0, 0.068 * S],
    [L.rLensOuter * 0.72, 0.068 * S],
    [L.rLensOuter * 0.64, 0.080 * S],
    [L.rLensOuter * 0.38, 0.090 * S],
    [0, 0.094 * S]
  ], 22);
  const lensGlass = markNamedPart(makeMesh('lens_front_glass', glassDomeGeo, matGlass, false));
  lensGlass.rotation.x = Math.PI * 0.5;
  lensFocusOffset.add(lensGlass);
  glassDomeGeo.dispose();

  // --- Front Exhaust Grille, IR Receiver & Status LED (+X Front Face) ---
  const frontVentW = L.bodyW * 0.36;
  const frontVentH = L.bodyH * 0.54;
  const frontVentX = L.bodyW * 0.23;
  const frontVentGeo = makeRecessedPanel(frontVentW, frontVentH, 0.026 * S, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const frontVent = markNamedPart(makeMesh('front_exhaust_grille', frontVentGeo, matTrim));
  frontVent.position.set(frontVentX, L.lensY, L.lensFrontZ + 0.008 * S);
  animGroup.add(frontVent);
  frontVentGeo.dispose();

  const fLouverGeo = makeRoundedBox(frontVentW - 0.032 * S, 0.009 * S, 0.014 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const fy = L.lensY + (i - 1.5) * (frontVentH * 0.19);
    const louver = makeMesh(`front_louver_${i + 1}`, fLouverGeo, matCavity);
    louver.position.set(frontVentX, fy, L.lensFrontZ + 0.014 * S);
    louver.rotation.x = 0.22;
    animGroup.add(louver);
  }
  fLouverGeo.dispose();

  const irDomeGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const irSensor = makeMesh('front_ir_sensor', irDomeGeo, matCavity);
  irSensor.position.set(L.bodyW * 0.03, L.footH + L.bodyH * 0.78, L.lensFrontZ + 0.004 * S);
  animGroup.add(irSensor);
  irDomeGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.028 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const frontLed = markNamedPart(makeMesh('front_status_led', statusLedGeo, matStatusLed, false));
  frontLed.position.set(L.bodyW * 0.03, L.footH + L.bodyH * 0.26, L.lensFrontZ + 0.005 * S);
  animGroup.add(frontLed);
  statusLedGeo.dispose();

  // --- Left & Right Recessed Cooling Intake Bays ---
  const sideBayH = L.bodyH * 0.54;
  const sideBayD = L.bodyD * 0.56;
  const sideLouverGeo = makeRoundedBox(0.014 * S, sideBayH - 0.030 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideBayGeo = makeRecessedPanel(0.026 * S, sideBayH, sideBayD, 0.012 * S, 0.014 * S, 0.004 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const sideBay = markNamedPart(makeMesh(`side_intake_bay_${tag}`, sideBayGeo, matTrim));
    sideBay.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.chassisY, -0.010 * S);
    animGroup.add(sideBay);
    sideBayGeo.dispose();

    for (let i = 0; i < 5; i++) {
      const lz = -0.010 * S + (i - 2) * (sideBayD * 0.16);
      const slat = makeMesh(`side_louver_${tag}_${i + 1}`, sideLouverGeo, matCavity);
      slat.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), L.chassisY, lz);
      animGroup.add(slat);
    }
  }
  sideLouverGeo.dispose();

  // --- Conditional Structure Knob: Side Carry Handle (+X Flank, Zero Lid-Sweep Clip) ---
  if (hasCarryHandle) {
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.6));
    const hx = L.bodyW * 0.5 + 0.006 * S;
    for (const [idx, hz] of [[1, -0.145 * S], [2, 0.125 * S]]) {
      const lug = makeMesh(`carry_handle_lug_${idx}`, lugGeo, matMetal);
      lug.position.set(hx, L.chassisY, hz);
      animGroup.add(lug);
    }
    lugGeo.dispose();

    const handlePts = [
      [hx, L.chassisY, -0.145 * S],
      [hx + 0.048 * S, L.chassisY, -0.125 * S],
      [hx + 0.056 * S, L.chassisY, -0.010 * S],
      [hx + 0.048 * S, L.chassisY, 0.105 * S],
      [hx, L.chassisY, 0.125 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.010 * S, 18, 10, { profile: 'round' });
    const carryHandle = markNamedPart(makeMesh('projector_carry_handle', handleGeo, matMetal));
    animGroup.add(carryHandle);
    handleGeo.dispose();

    const gripPts = [
      [hx + 0.055 * S, L.chassisY, -0.075 * S],
      [hx + 0.056 * S, L.chassisY, -0.010 * S],
      [hx + 0.055 * S, L.chassisY, 0.055 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, 0.015 * S, 10, 10, { profile: 'round' });
    const carryGrip = makeMesh('projector_handle_grip', gripGeo, matTrim);
    animGroup.add(carryGrip);
    gripGeo.dispose();
  }

  // --- Rear I/O Panel (-Z Face) for Back-3/4 Polish ---
  const rearW = L.bodyW * 0.74;
  const rearH = L.bodyH * 0.56;
  const rearBayGeo = makeRecessedPanel(rearW, rearH, 0.026 * S, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_io_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.footH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const portY = L.footH + L.bodyH * 0.39;
  const portZ = -L.bodyD * 0.5 - 0.012 * S;
  const hdmiGeo = makeRoundedBox(0.034 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 2; i++) {
    const px = -rearW * 0.34 + i * (rearW * 0.18);
    const hdmi = makeMesh(`rear_hdmi_port_${i + 1}`, hdmiGeo, matMetal);
    hdmi.position.set(px, portY, portZ);
    animGroup.add(hdmi);
  }
  hdmiGeo.dispose();

  const usbcGeo = makeRoundedBox(0.024 * S, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const usbcPort = makeMesh('rear_usbc_port', usbcGeo, matMetal);
  usbcPort.position.set(0.01 * S, portY, portZ);
  animGroup.add(usbcPort);
  usbcGeo.dispose();

  const audioGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.010 * S],
    [0.007 * S, 0.010 * S],
    [0, 0.008 * S]
  ], 12);
  const audioJack = makeMesh('rear_audio_jack', audioGeo, matCopper);
  audioJack.rotation.x = -Math.PI * 0.5;
  audioJack.position.set(rearW * 0.16, portY, portZ + 0.004 * S);
  animGroup.add(audioJack);
  audioGeo.dispose();

  const acGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const acInlet = makeMesh('rear_ac_inlet', acGeo, matCavity);
  acInlet.position.set(rearW * 0.33, portY, portZ);
  animGroup.add(acInlet);
  acGeo.dispose();

  const rockerGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const powerSwitch = makeMesh('rear_power_switch', rockerGeo, matStatusLed, false);
  powerSwitch.position.set(rearW * 0.33, portY + 0.028 * S, portZ - 0.002 * S);
  animGroup.add(powerSwitch);
  rockerGeo.dispose();

  mountSurfaceDecal('rear_io_label_decal', chassisMesh, matRearIoLabel, [rearW * 0.88, 0.030 * S], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.33],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Interior Optical & Lamp Service Cavity (Visible when lid_pivot opens) ---
  const innerFloorY = L.footH + L.bodyH * 0.36;
  const floorGeo = makeRoundedBox(L.bodyW - 0.095 * S, 0.014 * S, L.bodyD - 0.095 * S, 0.004 * S, 1, 2.6);
  const innerFloor = makeMesh('interior_chassis_floor', floorGeo, matCavity);
  innerFloor.position.set(0, innerFloorY, 0);
  animGroup.add(innerFloor);
  floorGeo.dispose();

  const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.11 * S, 0.012 * S, 1, 2.6));
  const lampHousing = markNamedPart(makeMesh('interior_lamp_housing', lampHousingGeo, matMetal));
  lampHousing.position.set(L.lensOffsetX, innerFloorY + 0.036 * S, -0.055 * S);
  animGroup.add(lampHousing);
  lampHousingGeo.dispose();

  const lampBulbGeo = new THREE.SphereGeometry(0.028 * S, 12, 10);
  const lampBulb = makeMesh('interior_lamp_bulb', lampBulbGeo, matLensCore, false);
  lampBulb.position.set(L.lensOffsetX, innerFloorY + 0.072 * S, -0.055 * S);
  animGroup.add(lampBulb);
  lampBulbGeo.dispose();

  const prismGeo = makeBeveledExtrude(
    [[-0.034 * S, -0.026 * S], [0.034 * S, -0.026 * S], [0, 0.032 * S]],
    0.056 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const prismMesh = makeMesh('interior_optical_prism', prismGeo, matGlass, false);
  prismMesh.position.set(L.lensOffsetX, innerFloorY + 0.034 * S, 0.070 * S);
  animGroup.add(prismMesh);
  prismGeo.dispose();

  const finGeo = makeRoundedBox(0.007 * S, 0.054 * S, 0.14 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 6; i++) {
    const fx = 0.015 * S + i * 0.017 * S;
    const fin = makeMesh(`interior_heatsink_fin_${i + 1}`, finGeo, matCopper);
    fin.position.set(fx, innerFloorY + 0.032 * S, -0.020 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const fanShroudGeo = new THREE.TorusGeometry(0.048 * S, 0.009 * S, 8, 18);
  const fanShroud = makeMesh('interior_fan_shroud', fanShroudGeo, matTrim);
  fanShroud.rotation.x = Math.PI * 0.5;
  fanShroud.position.set(L.bodyW * 0.24, innerFloorY + 0.026 * S, 0.050 * S);
  animGroup.add(fanShroud);
  fanShroudGeo.dispose();

  const fanHubGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.022 * S],
    [0, 0.026 * S]
  ], 12);
  const fanHub = makeMesh('interior_fan_hub', fanHubGeo, matMetal);
  fanHub.position.set(L.bodyW * 0.24, innerFloorY + 0.012 * S, 0.050 * S);
  animGroup.add(fanHub);
  fanHubGeo.dispose();

  // --- Hinged Top Service Lid (lid_pivot at Upper-Rear Rim Z <= 0) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidCenterZ = L.bodyD * 0.5 - 0.014 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.010 * S, L.lidH, L.bodyD - 0.010 * S, 0.014 * S, 2, L.smooth));
  const lidMesh = markNamedPart(makeMesh('projector_top_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.014 * S, -0.026 * S],
    [0.014 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.bodyW * 0.30), 0.002 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const lidLatch = makeMesh('lid_front_latch', latchGeo, matMetal);
  lidLatch.position.set(0, L.lidH * 0.42, L.bodyD - 0.014 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // --- Top Control Keypad & Badge (Top-Down View Polish) ---
  const keypadX = L.bodyW * 0.22;
  const keypadZ = lidCenterZ - 0.025 * S;
  const keypadY = L.lidH;

  const keypadBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.012 * S, 0.145 * S, 0.014 * S, 1, 2.4));
  const keypadBase = markNamedPart(makeMesh('top_keypad_bezel', keypadBaseGeo, matTrim));
  keypadBase.position.set(keypadX, keypadY + 0.002 * S, keypadZ);
  lidOffset.add(keypadBase);
  keypadBaseGeo.dispose();

  const dpadGeo = new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 20);
  const dpadRing = makeMesh('top_dpad_ring', dpadGeo, matMetal);
  dpadRing.rotation.x = Math.PI * 0.5;
  dpadRing.position.set(keypadX, keypadY + 0.011 * S, keypadZ + 0.014 * S);
  lidOffset.add(dpadRing);
  dpadGeo.dispose();

  const okBtnGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.017 * S, 0.012 * S],
    [0, 0.014 * S]
  ], 14);
  const okBtn = makeMesh('top_ok_button', okBtnGeo, matBody);
  okBtn.position.set(keypadX, keypadY + 0.006 * S, keypadZ + 0.014 * S);
  lidOffset.add(okBtn);
  okBtnGeo.dispose();

  const pwrBtnGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.013 * S, 0.011 * S],
    [0, 0.012 * S]
  ], 12);
  const pwrBtn = makeMesh('top_power_button', pwrBtnGeo, matStatusLed, false);
  pwrBtn.position.set(keypadX - 0.042 * S, keypadY + 0.006 * S, keypadZ - 0.044 * S);
  lidOffset.add(pwrBtn);
  pwrBtnGeo.dispose();

  const subBtnGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 2; i++) {
    const btn = makeMesh(`top_func_button_${i + 1}`, subBtnGeo, matMetal);
    btn.position.set(keypadX + (0.005 + i * 0.034) * S, keypadY + 0.009 * S, keypadZ - 0.044 * S);
    lidOffset.add(btn);
  }
  subBtnGeo.dispose();

  const lidTrimBar = makeStrutBetween(
    'lid_accent_strip',
    [-L.bodyW * 0.40, keypadY + 0.003 * S, lidCenterZ + L.bodyD * 0.34],
    [L.bodyW * 0.40, keypadY + 0.003 * S, lidCenterZ + L.bodyD * 0.34],
    0.005 * S, matMetal, { embed: 0.004 * S, radialSeg: 8, parent: lidOffset }
  );
  lidTrimBar.receiveShadow = true;

  mountSurfaceDecal('top_brand_badge_decal', lidMesh, matTopBadge, [L.bodyW * 0.42, 0.064 * S], {
    face: '+y',
    offsetUV: [-L.bodyW * 0.21, 0.040 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // --- Sockets & Analytical Physics Collider ---
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.64, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('lens_fx', lensFocusOffset, [0, 0, 0.098 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_projector_body',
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