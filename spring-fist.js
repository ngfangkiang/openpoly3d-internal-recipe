// Asset: spring_fist | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Mechanical spring-loaded boxing fist obstacle with prismatic slide, coiled chrome spring,
// vinyl-chibi padded glove, side cocking lever, optional strobe beacon, and 4-view detail.

export const meta = {
  id: 'spring_fist',
  name: 'Spring Fist',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'kinetic_trap', 'knockback_obstacle', 'customizable_colorway'],
  sceneTags: ['casual', 'minigame', 'obstacle', 'trap', 'spring', 'boxing', 'fist', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of launcher housing for stacking small props or bonus pickups',
    impact_front: 'Front knuckle striking face of the boxing glove for impact VFX bursts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'knockout_red',
      options: ['knockout_red', 'cyber_yellow', 'arcade_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    springReach: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.55,
      max: 1.15,
      step: 0.05
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Knockout Red Launcher',
      values: { colorway: 'knockout_red', accentColor: '', springReach: 0.80, hasWarningBeacon: true, extendAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cocked Bumper',
      values: { colorway: 'arcade_blue', accentColor: '', springReach: 0.55, hasWarningBeacon: false, extendAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Mega Hazard Puncher',
      values: { colorway: 'cyber_yellow', accentColor: '', springReach: 1.15, hasWarningBeacon: true, extendAmount: 0.9, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Arcade Knockout',
      values: { colorway: 'arcade_blue', accentColor: '#00E5FF', springReach: 0.85, hasWarningBeacon: true, extendAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Cyber Striker',
      values: { colorway: 'cyber_yellow', accentColor: '#FF9E2C', springReach: 1.00, hasWarningBeacon: false, extendAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bumper_pinball_post',
    'spinning_sweeper_bar',
    'launch_trampoline_pad',
    'hazard_finish_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeImplicitBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['knockout_red', 'cyber_yellow', 'arcade_blue'], 'knockout_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const springReach = clamp(options.springReach, 0.55, 1.15, 0.80);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, springReach, hasWarningBeacon, extendAmount, nightMode, scale: scaleVal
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
    knockout_red: {
      housing: '#2F6FD6',
      glove: '#D63447',
      cuff: '#FFF6E5',
      trim: '#E8B838',
      iron: '#3A414A',
      chrome: '#C8D4E0',
      rubber: '#2C313A',
      glow: '#FF9E2C',
      stripeA: '#F5C431',
      stripeB: '#232830'
    },
    cyber_yellow: {
      housing: '#E5A823',
      glove: '#D93B2B',
      cuff: '#F2F5F8',
      trim: '#353C46',
      iron: '#323842',
      chrome: '#CDD8E2',
      rubber: '#252930',
      glow: '#FF3B6B',
      stripeA: '#232830',
      stripeB: '#F4F7FA'
    },
    arcade_blue: {
      housing: '#3B4A6B',
      glove: '#FF5E3A',
      cuff: '#FFF6E5',
      trim: '#00C2E0',
      iron: '#2E3440',
      chrome: '#C6D4E4',
      rubber: '#242933',
      glow: '#00E5FF',
      stripeA: '#00C2E0',
      stripeB: '#1E2430'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.knockout_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.085 * S;
  const baseW = 0.64 * S;
  const baseH = 0.66 * S;
  const baseD = 0.54 * S;
  const housingCenterY = plinthH + baseH * 0.5;
  const barrelY = plinthH + baseH * 0.52;
  const flangeZ = baseD * 0.5 + 0.042 * S;
  const baseSpringLen = 0.22 * S;
  const maxSlide = springReach * S;
  const slideOffset = extendAmount * maxSlide;
  const cuffLen = 0.14 * S;
  const gloveCenterLocalZ = baseSpringLen + cuffLen + 0.14 * S;
  const rCoil = 0.102 * S;
  const rWire = 0.021 * S;
  const rFlangeOuter = 0.195 * S;
  const rFlangeInner = 0.132 * S;
  const rRodOuter = 0.036 * S;
  const rRodInner = 0.024 * S;
  const rBeacon = 0.082 * S;
  const rGauge = 0.072 * S;
  const topCrownY = plinthH + baseH;

  const L = strictLayout({
    S, plinthH, baseW, baseH, baseD, housingCenterY, barrelY, flangeZ,
    baseSpringLen, maxSlide, slideOffset, cuffLen, gloveCenterLocalZ,
    rCoil, rWire, rFlangeOuter, rFlangeInner, rRodOuter, rRodInner,
    rBeacon, rGauge, topCrownY, hasWarningBeacon
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matHousing = makeMat('mat_launcher_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_launcher_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.38, hdrMetalness: 0.72
  });
  const matIron = makeMat('mat_launcher_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.85
  });
  const matChrome = makeMat('mat_spring_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlove = makeMat('mat_boxing_glove', 'cloth_accent', {
    color: pal.glove, roughness: 0.34, metalness: 0.04,
    clearcoat: 0.22, clearcoatRoughness: 0.32,
    microTexture: true, microKind: 'leather'
  });
  const matCuff = makeMat('mat_glove_cuff', 'cloth_accent', {
    color: pal.cuff, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.knockout_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_launcher_housing) matByName.mat_launcher_housing.color.set(p.housing);
    if (matByName.mat_launcher_trim) matByName.mat_launcher_trim.color.set(p.trim);
    if (matByName.mat_launcher_iron) matByName.mat_launcher_iron.color.set(p.iron);
    if (matByName.mat_spring_chrome) matByName.mat_spring_chrome.color.set(p.chrome);
    if (matByName.mat_bumper_rubber) matByName.mat_bumper_rubber.color.set(p.rubber);
    if (matByName.mat_boxing_glove) matByName.mat_boxing_glove.color.set(p.glove);
    if (matByName.mat_glove_cuff) matByName.mat_glove_cuff.color.set(p.cuff);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(gHex);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.24);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.65);
    }
  });

  // 1. Floor Anchor Plinth & Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.14 * S, L.plinthH, L.baseD + 0.14 * S, 0.022 * S, 2, smoothVal, 0.94
  ));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.14 * S, 0.010 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.026 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 + 0.032 * S), 0.018 * S, sz * (L.baseD * 0.5 + 0.032 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.baseW * 0.5 + 0.032 * S), L.plinthH + 0.008 * S, sz * (L.baseD * 0.5 + 0.032 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Main Launcher Housing & Front Recessed Aperture
  const housingGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.048 * S, 2, smoothVal, 0.94);
  const housingMesh = markNamedPart(makeMesh('launcher_housing', housingGeo, matHousing));
  housingMesh.position.set(0, L.housingCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const topCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.80, 0.036 * S, L.baseD * 0.78, 0.014 * S, 2, smoothVal));
  const topCrown = markNamedPart(makeMesh('housing_top_crown', topCrownGeo, matTrim));
  topCrown.position.set(0, L.topCrownY + 0.012 * S, 0);
  animGroup.add(topCrown);
  topCrownGeo.dispose();

  const frontRecessD = 0.072 * S;
  const frontRecessGeo = makeRecessedPanel(L.baseW * 0.76, L.baseH * 0.72, frontRecessD, 0.048 * S, 0.042 * S, 0.012 * S, { upAxis: '+z' });
  const frontRecess = markNamedPart(makeMesh('front_barrel_bay', frontRecessGeo, matIron));
  frontRecess.position.set(0, L.barrelY, L.baseD * 0.5 + frontRecessD * 0.5 - 0.018 * S);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  // Heavy Bolted Launch Flange Collar (+Z)
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlangeOuter, 0],
    [L.rFlangeOuter, 0.034 * S],
    [L.rFlangeOuter * 0.88, 0.046 * S],
    [L.rFlangeInner + 0.022 * S, 0.046 * S],
    [L.rFlangeInner + 0.022 * S, 0.078 * S],
    [L.rFlangeInner, 0.086 * S],
    [L.rFlangeInner, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(24, 16), null, 38);
  const flangeMesh = markNamedPart(makeMesh('launch_flange', flangeGeo, matTrim));
  flangeMesh.rotation.x = Math.PI * 0.5;
  flangeMesh.position.set(0, L.barrelY, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`flange_rivet_${i + 1}`, rivetGeo, matChrome);
    rv.position.set(
      Math.cos(ang) * (L.rFlangeOuter * 0.84),
      L.barrelY + Math.sin(ang) * (L.rFlangeOuter * 0.84),
      L.flangeZ + 0.014 * S
    );
    animGroup.add(rv);
  }

  // Front LED status indicator dots (localized <= 10% emissive accent)
  const ledGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const led = makeMesh(`front_status_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matEmissive, false);
    led.position.set(sx * (L.baseW * 0.28), L.topCrownY - 0.055 * S, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 3. Side Inspection Panels, Hazard Decals & Asymmetric Cocking Lever
  const matHazardDecal = makeCanvasDecal('mat_hazard_stripe_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeA;
    const stripeW = 34;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.6, 0);
      ctx2d.lineTo(x + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#181C22';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(w * 0.16, h * 0.28, w * 0.68, h * 0.44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.52, w * 0.60);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.10 });

  const sideRecessD = 0.052 * S;
  for (const sx of [-1, 1]) {
    const sideFace = sx > 0 ? '+x' : '-x';
    const sideGeo = makeRecessedPanel(sideRecessD, L.baseH * 0.48, L.baseD * 0.56, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: sideFace });
    const sidePanel = makeMesh(`side_panel_${sx > 0 ? 'l' : 'r'}`, sideGeo, matIron);
    sidePanel.position.set(sx * (L.baseW * 0.5 + sideRecessD * 0.5 - 0.018 * S), L.housingCenterY + 0.02 * S, 0);
    animGroup.add(sidePanel);
    sideGeo.dispose();

    mountSurfaceDecal(`side_hazard_decal_${sx > 0 ? 'l' : 'r'}`, sidePanel, matHazardDecal, [L.baseD * 0.40, L.baseH * 0.28], {
      face: sideFace,
      insideRecess: true,
      recessDepth: 0.022 * S,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Asymmetric Side Arming Lever (-X Right Side)
  const leverHubGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.034 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const leverHub = makeMesh('lever_mount_hub', leverHubGeo, matTrim);
  leverHub.rotation.z = Math.PI * 0.5;
  leverHub.position.set(-L.baseW * 0.5 - 0.004 * S, L.housingCenterY - 0.08 * S, 0.06 * S);
  animGroup.add(leverHub);
  leverHubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.baseW * 0.5 - 0.042 * S, L.housingCenterY - 0.08 * S, 0.06 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 15] },
    defaultOpenRatio: extendAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-extendAmount * 0.78, 0, 0] });
  const leverShaft = makeStrutBetween('lever_shaft', [0, 0, 0], [-0.035 * S, 0.24 * S, 0.04 * S], [0.016 * S, 0.013 * S], matChrome, { embed: 0.015 * S, parent: leverOffset });
  const leverKnobGeo = new THREE.SphereGeometry(0.042 * S, 14, 10);
  const leverKnob = markNamedPart(makeMesh('lever_knob', leverKnobGeo, matGlove));
  leverKnob.position.set(-0.035 * S, 0.255 * S, 0.044 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();
  void leverShaft;

  // 4. Back-3/4 Polish: Tension Drum, Hydraulic Dampers & Circular Pressure Gauge
  const rearDrumGeo = makeLatheProfile([
    [0, 0],
    [0.165 * S, 0],
    [0.165 * S, 0.065 * S],
    [0.142 * S, 0.092 * S],
    [0.095 * S, 0.096 * S],
    [0, 0.096 * S]
  ], lodSeg(20, 14), null, 35);
  const rearDrum = markNamedPart(makeMesh('rear_tension_drum', rearDrumGeo, matIron));
  rearDrum.rotation.x = -Math.PI * 0.5;
  rearDrum.position.set(0, L.barrelY, -L.baseD * 0.5 + 0.016 * S);
  animGroup.add(rearDrum);
  rearDrumGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.14, 0], [L.rGauge * 1.14, 0.028 * S], [L.rGauge * 0.96, 0.034 * S], [0, 0.034 * S]
  ], 18);
  const gaugeBezel = makeMesh('rear_pressure_gauge', gaugeBezelGeo, matTrim);
  gaugeBezel.rotation.x = -Math.PI * 0.5;
  gaugeBezel.position.set(0, L.barrelY, -L.baseD * 0.5 - 0.072 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2C313A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D63447';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.25, Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D63447';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.58, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2C313A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.10 });

  mountSurfaceDecal('rear_gauge_face', gaugeBezel, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rear_damper_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.19 * S, L.plinthH + 0.02 * S, -L.baseD * 0.5 - 0.02 * S],
      [sx * 0.15 * S, L.barrelY + 0.14 * S, -L.baseD * 0.5 + 0.02 * S],
      [0.026 * S, 0.022 * S],
      matChrome,
      { embed: 0.018 * S, parent: animGroup }
    );
  }

  // 5. Optional Warning Strobe Beacon & Side Bumper Guard Rails (Structure Knob)
  if (hasWarningBeacon) {
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.036 * S], [L.rBeacon * 0.94, 0.052 * S], [0, 0.052 * S]
    ], 18);
    const beaconBase = markNamedPart(makeMesh('beacon_base', beaconBaseGeo, matIron));
    beaconBase.position.set(0, L.topCrownY + 0.024 * S, -0.02 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.44, 0], [L.rBeacon * 0.48, 0.068 * S], [L.rBeacon * 0.34, 0.095 * S], [0, 0.102 * S]
    ], 14);
    const beaconCore = markNamedPart(makeMesh('beacon_strobe_core', beaconCoreGeo, matEmissive, false));
    beaconCore.position.set(0, L.topCrownY + 0.072 * S, -0.02 * S);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.88, 0], [L.rBeacon * 0.88, 0.078 * S],
      [L.rBeacon * 0.72, 0.118 * S], [L.rBeacon * 0.42, 0.140 * S], [0, 0.148 * S]
    ], 18);
    const beaconDome = markNamedPart(makeMesh('beacon_glass_dome', beaconDomeGeo, matGlass, false));
    beaconDome.position.set(0, L.topCrownY + 0.068 * S, -0.02 * S);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cagePts = [
        [Math.cos(ang) * L.rBeacon * 1.04, L.topCrownY + 0.055 * S, -0.02 * S + Math.sin(ang) * L.rBeacon * 1.04],
        [Math.cos(ang) * L.rBeacon * 1.02, L.topCrownY + 0.165 * S, -0.02 * S + Math.sin(ang) * L.rBeacon * 1.02],
        [Math.cos(ang) * L.rBeacon * 0.45, L.topCrownY + 0.228 * S, -0.02 * S + Math.sin(ang) * L.rBeacon * 0.45],
        [0, L.topCrownY + 0.232 * S, -0.02 * S]
      ];
      const cageGeo = makeTaperedTube(cagePts, 0.010 * S, 10, 6);
      const cageBar = makeMesh(`beacon_cage_${i + 1}`, cageGeo, matTrim);
      animGroup.add(cageBar);
      cageGeo.dispose();
    }

    // Twin protective side bumper rails
    for (const sx of [-1, 1]) {
      const railPts = [
        [sx * (L.baseW * 0.5 - 0.02 * S), L.plinthH + 0.10 * S, L.baseD * 0.34],
        [sx * (L.baseW * 0.5 + 0.068 * S), L.plinthH + 0.10 * S, L.baseD * 0.26],
        [sx * (L.baseW * 0.5 + 0.068 * S), L.plinthH + 0.10 * S, -L.baseD * 0.26],
        [sx * (L.baseW * 0.5 - 0.02 * S), L.plinthH + 0.10 * S, -L.baseD * 0.34]
      ];
      const railGeo = makeTaperedTube(railPts, 0.022 * S, 14, 8);
      const rail = makeMesh(`side_bumper_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
      animGroup.add(rail);
      railGeo.dispose();
    }
  } else {
    mountSurfaceDecal('top_hazard_decal', topCrown, matHazardDecal, [L.baseW * 0.52, L.baseD * 0.34], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Coiled Chrome Spring & Telescoping Guide Rod (Stretches with extendAmount)
  const springZStart = L.flangeZ - 0.045 * S;
  const springZEnd = L.flangeZ + L.slideOffset + L.baseSpringLen + 0.035 * S;
  const springSpan = Math.max(0.14 * S, springZEnd - springZStart);
  const coilTurns = 5.5;
  const coilSamples = lodSeg(58, 36);
  const coilPts = [];
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const endFade = Math.min(1, t / 0.08, (1 - t) / 0.08);
    const rCur = L.rCoil * (0.28 + 0.72 * endFade);
    const ang = t * coilTurns * Math.PI * 2;
    coilPts.push([
      Math.cos(ang) * rCur,
      L.barrelY + Math.sin(ang) * rCur,
      springZStart + t * springSpan
    ]);
  }
  const springGeo = makeTaperedTube(coilPts, L.rWire, coilSamples, lodSeg(10, 8), { profile: 'round', capEnds: true });
  const springMesh = markNamedPart(makeMesh('spring_coil', springGeo, matChrome));
  animGroup.add(springMesh);
  springGeo.dispose();

  // Inner telescoping guide rod (housing -> glove cuff)
  const rodMidZ = springZStart + springSpan * 0.55;
  makeStrutBetween(
    'guide_rod_outer',
    [0, L.barrelY, springZStart],
    [0, L.barrelY, rodMidZ],
    [L.rRodOuter, L.rRodOuter * 0.94],
    matIron,
    { embed: 0.02 * S, parent: animGroup }
  );
  makeStrutBetween(
    'guide_rod_inner',
    [0, L.barrelY, rodMidZ - 0.04 * S],
    [0, L.barrelY, springZEnd],
    [L.rRodInner, L.rRodInner],
    matChrome,
    { embed: 0.02 * S, parent: animGroup }
  );

  // 7. Prismatic Slide Pivot & Sculpted Vinyl Boxing Glove
  const fistSlidePivot = markNamedPart(mountPivotAtLocal('fist_slide_pivot', animGroup, [0, L.barrelY, L.flangeZ], {
    role: 'punch_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.maxSlide] },
    defaultOpenRatio: extendAmount
  }));
  const fistSlideOffset = makeOffsetGroup(fistSlidePivot, 'fist_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, L.slideOffset]
  });

  // Glove Cuff / Wrist Collar
  const cuffGeo = makeLatheProfile([
    [0, 0],
    [0.128 * S, 0],
    [0.146 * S, 0.022 * S],
    [0.152 * S, L.cuffLen * 0.65],
    [0.144 * S, L.cuffLen],
    [0, L.cuffLen]
  ], lodSeg(22, 14), null, 38);
  const cuffMesh = markNamedPart(makeMesh('glove_cuff', cuffGeo, matCuff));
  cuffMesh.rotation.x = Math.PI * 0.5;
  cuffMesh.position.set(0, 0, L.baseSpringLen);
  fistSlideOffset.add(cuffMesh);
  cuffGeo.dispose();

  // Chunky Wrist Strap & Buckle
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.315 * S, 0.072 * S, 0.088 * S, 0.018 * S, 2, 2.4));
  const strapMesh = makeMesh('glove_wrist_strap', strapGeo, matGlove);
  strapMesh.position.set(0, -0.095 * S, L.baseSpringLen + L.cuffLen * 0.48);
  fistSlideOffset.add(strapMesh);
  strapGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const laceZ = L.baseSpringLen + 0.032 * S + i * 0.036 * S;
    makeStrutBetween(
      `glove_lace_${i + 1}`,
      [-0.048 * S, -0.132 * S, laceZ],
      [0.048 * S, -0.132 * S, laceZ],
      0.009 * S,
      matCuff,
      { embed: 0.008 * S, parent: fistSlideOffset }
    );
  }

  // Main Sculpted Boxing Glove Fist (makeImplicitBlob)
  const gloveGeo = makeImplicitBlob([
    { pos: [0, 0.0, -0.105 * S], r: [0.142 * S, 0.136 * S, 0.115 * S] },
    { pos: [0, 0.022 * S, 0.018 * S], r: [0.215 * S, 0.202 * S, 0.205 * S] },
    { pos: [0, 0.068 * S, 0.115 * S], r: [0.198 * S, 0.142 * S, 0.128 * S] },
    { pos: [-0.108 * S, 0.058 * S, 0.168 * S], r: 0.074 * S },
    { pos: [-0.036 * S, 0.066 * S, 0.180 * S], r: 0.076 * S },
    { pos: [0.036 * S, 0.066 * S, 0.180 * S], r: 0.076 * S },
    { pos: [0.108 * S, 0.058 * S, 0.168 * S], r: 0.074 * S },
    { pos: [0, -0.095 * S, 0.072 * S], r: [0.175 * S, 0.096 * S, 0.122 * S] }
  ], { resolution: lodSeg(22, 16), blend: 0.062 * S, creaseAO: 0.22 });
  const gloveMesh = markNamedPart(makeMesh('glove_fist_body', gloveGeo, matGlove));
  gloveMesh.position.set(0, 0.005 * S, L.gloveCenterLocalZ);
  fistSlideOffset.add(gloveMesh);
  gloveGeo.dispose();

  // Sculpted Tucked Opposable Thumb (+X Inner Side)
  const thumbPts = [
    [0.125 * S, -0.055 * S, L.gloveCenterLocalZ - 0.075 * S],
    [0.208 * S, -0.038 * S, L.gloveCenterLocalZ + 0.015 * S],
    [0.198 * S, 0.008 * S, L.gloveCenterLocalZ + 0.108 * S],
    [0.122 * S, 0.018 * S, L.gloveCenterLocalZ + 0.155 * S]
  ];
  const thumbGeo = makeTaperedTube(thumbPts, [0.062 * S, 0.072 * S, 0.066 * S, 0.054 * S], 14, 12, { profile: 'round', capEnds: true });
  const thumbMesh = markNamedPart(makeMesh('glove_thumb', thumbGeo, matGlove));
  fistSlideOffset.add(thumbMesh);
  thumbGeo.dispose();

  // Top Knockout Star Crest Decal on Glove
  const matStarDecal = makeCanvasDecal('mat_glove_star_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#232830';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5C431';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? w * 0.30 : w * 0.13;
      const a = -Math.PI * 0.5 + (i / 10) * Math.PI * 2;
      if (i === 0) ctx2d.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      else ctx2d.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.35, metalness: 0.08 });

  mountSurfaceDecal('glove_top_crest', gloveMesh, matStarDecal, [0.16 * S, 0.16 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: fistSlideOffset
  });

  rivetGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topCrownY + (hasWarningBeacon ? 0.245 * S : 0.032 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('impact_front', fistSlideOffset, [0, 0.04 * S, L.gloveCenterLocalZ + 0.24 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider([plinthMesh, housingMesh, frontRecess], {
    name: 'col_launcher_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([cuffMesh, gloveMesh, thumbMesh], {
    name: 'col_boxing_fist',
    type: 'box',
    parentNode: fistSlideOffset,
    layer: 'mechanism'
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