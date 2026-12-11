// Asset: illuminated_vanity_mirror | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Tabletop Hollywood vanity mirror with rear tilt-knuckle pedestal, dimmable perimeter bulbs, organizer tray, and optional tri-fold wings.

export const meta = {
  id: 'illuminated_vanity_mirror',
  name: 'Illuminated Vanity Mirror',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.44,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'light_source', 'tiltable_mirror', 'storage_tray', 'customizable_colorway'],
  sceneTags: ['lighting', 'mirror', 'vanity', 'hollywood', 'lamp', 'bedroom', 'makeup', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    tray_slot_1: 'Left velvet organizer tray bay on the vanity plinth for brushes, cosmetics, or small props',
    tray_slot_2: 'Right velvet organizer tray bay on the vanity plinth for jewelry, bottles, or small props',
    top_stack: 'Top crown center of the tilting mirror frame for decorative accents or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pearl_brass',
      options: ['pearl_brass', 'rose_gold_blush', 'matte_obsidian']
    },
    mirrorWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.02
    },
    bulbCount: {
      type: 'integer',
      group: 'structure',
      default: 10,
      min: 6,
      max: 14,
      step: 2
    },
    hasSideWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Hollywood Pearl Brass',
      values: { colorway: 'pearl_brass', mirrorWidth: 0.56, bulbCount: 10, hasSideWings: true, tiltAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Mirror',
      values: { colorway: 'rose_gold_blush', mirrorWidth: 0.42, bulbCount: 6, hasSideWings: false, tiltAmount: 0.15, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Dressing Studio',
      values: { colorway: 'pearl_brass', mirrorWidth: 0.72, bulbCount: 14, hasSideWings: true, tiltAmount: 0.35, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Backstage Night Glow',
      values: { colorway: 'matte_obsidian', mirrorWidth: 0.58, bulbCount: 12, hasSideWings: true, tiltAmount: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Rose Gold Frame',
      values: { colorway: 'rose_gold_blush', mirrorWidth: 0.64, bulbCount: 8, hasSideWings: false, tiltAmount: 0.60, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_perfume_atomizer',
    'velvet_jewelry_organizer',
    'makeup_brush_caddy',
    'studio_ring_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pearl_brass', 'rose_gold_blush', 'matte_obsidian'], 'pearl_brass');
  const mirrorWidth = clamp(options.mirrorWidth, 0.42, 0.72, 0.56);
  const bulbCount = clampInt(options.bulbCount, 6, 14, 10);
  const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, mirrorWidth, bulbCount, hasSideWings, tiltAmount, nightMode, scale: scaleVal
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
    pearl_brass: {
      body: '#F6EFE6',
      trim: '#D4A24C',
      velvet: '#7D6659',
      dark: '#3A414A',
      mirror: '#DCEAF4',
      bulb: '#FFF5DD',
      dayGlow: '#FFE4A8',
      nightGlow: '#FFBE55',
      led: '#FFCF6E',
      cosmetic: '#C93B4B'
    },
    rose_gold_blush: {
      body: '#F7DFDC',
      trim: '#D99382',
      velvet: '#8F636B',
      dark: '#4A3D44',
      mirror: '#E2ECF5',
      bulb: '#FFF6EE',
      dayGlow: '#FFE6D4',
      nightGlow: '#FFAD7A',
      led: '#FF9EC7',
      cosmetic: '#D6456B'
    },
    matte_obsidian: {
      body: '#323842',
      trim: '#B8C4D0',
      velvet: '#4E5664',
      dark: '#22272F',
      mirror: '#D8E8F4',
      bulb: '#EDF8FF',
      dayGlow: '#CFEFFF',
      nightGlow: '#7CE4FF',
      led: '#00E5FF',
      cosmetic: '#C93B4B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pearl_brass;

  const S = scaleVal;
  const frameW = mirrorWidth * S;
  const frameH = Math.max(0.38, mirrorWidth * 0.76) * S;
  const frameD = 0.046 * S;
  const bezelW = 0.056 * S;
  const baseW = Math.max(frameW * 0.86, 0.38 * S);
  const baseH = 0.052 * S;
  const baseD = 0.23 * S;
  const footH = 0.016 * S;
  const baseTopY = footH + baseH;
  const pivotY = baseTopY + frameH * 0.5 + 0.062 * S;
  const pivotZ = -0.052 * S;
  const knuckleFwdZ = 0.056 * S;
  const wingW = frameW * 0.42;
  const wingH = frameH * 0.96;
  const wingD = 0.032 * S;
  const rBulb = 0.0175 * S;
  const rFoot = 0.022 * S;
  const rKnob = 0.019 * S;
  const rHinge = 0.0085 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, frameW, frameH, frameD, bezelW,
    baseW, baseH, baseD, footH, baseTopY,
    pivotY, pivotZ, knuckleFwdZ,
    wingW, wingH, wingD,
    rBulb, rFoot, rKnob, rHinge, smoothVal
  });

  const matBody = makeMat('mat_vanity_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'matte_obsidian' ? 0.54 : 0.42,
    metalness: colorway === 'matte_obsidian' ? 0.08 : 0.04,
    weathering: 'none'
  });
  const matTrim = makeMat('mat_vanity_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matVelvet = makeMat('mat_vanity_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35
  });
  const matDark = makeMat('mat_vanity_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.38,
    metalness: 0.46,
    hdrMetalness: 0.78
  });
  const matMirror = makeMat('mat_vanity_mirror', 'glass_clear', {
    color: pal.mirror,
    roughness: 0.08,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matCosmetic = makeMat('mat_vanity_cosmetic', 'cloth_accent', {
    color: pal.cosmetic,
    roughness: 0.32,
    metalness: 0.05
  });
  const matBulb = makeMat('mat_vanity_bulb', 'emissive_core', {
    color: pal.bulb,
    roughness: 0.16,
    metalness: 0.06,
    emissive: nightMode ? pal.nightGlow : pal.dayGlow,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: pal.dayGlow,
    dayEmissiveIntensity: 0.28,
    nightEmissive: pal.nightGlow,
    nightEmissiveIntensity: 1.55
  });
  const matLed = makeMat('mat_vanity_led', 'emissive_core', {
    color: pal.led,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.led,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: pal.led,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.led,
    nightEmissiveIntensity: 1.35
  });

  const matTouchDecal = makeCanvasDecal('mat_vanity_touch_ui', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const icons = [
      { cx: w * 0.24, label: 'M' },
      { cx: w * 0.50, label: 'O' },
      { cx: w * 0.76, label: 'P' }
    ];
    for (const ic of icons) {
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(ic.cx, h * 0.5, 22, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(ic.label, ic.cx, h * 0.5 + 1, 32);
    }
  }, {
    width: 256,
    height: 96,
    roughness: 0.20,
    metalness: 0.05,
    emissive: pal.led,
    emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: pal.led,
    dayEmissiveIntensity: 0.18,
    nightEmissive: pal.led,
    nightEmissiveIntensity: 1.15
  });

  const matBadgeDecal = makeCanvasDecal('mat_vanity_back_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F6EFE6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUMIERE', w * 0.5, h * 0.43, w * 0.68);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STUDIO', w * 0.5, h * 0.62, w * 0.56);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.40
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pearl_brass;
    if (matByName.mat_vanity_body) matByName.mat_vanity_body.color.set(p.body);
    if (matByName.mat_vanity_trim) matByName.mat_vanity_trim.color.set(p.trim);
    if (matByName.mat_vanity_velvet) matByName.mat_vanity_velvet.color.set(p.velvet);
    if (matByName.mat_vanity_dark) matByName.mat_vanity_dark.color.set(p.dark);
    if (matByName.mat_vanity_mirror) matByName.mat_vanity_mirror.color.set(p.mirror);
    if (matByName.mat_vanity_cosmetic) matByName.mat_vanity_cosmetic.color.set(p.cosmetic);
    if (matByName.mat_vanity_bulb) {
      matByName.mat_vanity_bulb.color.set(p.bulb);
      setDayEmissive(matByName.mat_vanity_bulb, p.dayGlow, 0.28);
      setNightEmissive(matByName.mat_vanity_bulb, p.nightGlow, 1.55);
    }
    if (matByName.mat_vanity_led) {
      matByName.mat_vanity_led.color.set(p.led);
      setDayEmissive(matByName.mat_vanity_led, p.led, 0.22);
      setNightEmissive(matByName.mat_vanity_led, p.led, 1.35);
    }
    if (matByName.mat_vanity_touch_ui) {
      setDayEmissive(matByName.mat_vanity_touch_ui, p.led, 0.18);
      setNightEmissive(matByName.mat_vanity_touch_ui, p.led, 1.15);
    }
  });

  // ---- 1. Weighted Organizer Plinth & Front Dimmer Controls ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.030 * S, L.baseH * 0.42, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('vanity_base_plinth', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.84, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), 0, sz * (L.baseD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const trayFloorY = L.baseTopY - L.baseH * 0.42;
  const linerGeo = makeRoundedBox(L.baseW - 0.068 * S, 0.012 * S, L.baseD - 0.068 * S, 0.004 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('tray_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, trayFloorY + 0.004 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.baseH * 0.34, L.baseD - 0.072 * S, 0.004 * S, 1, 2.5));
  const dividerMesh = makeMesh('tray_center_divider', dividerGeo, matTrim);
  dividerMesh.position.set(0, trayFloorY + L.baseH * 0.16, 0);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  const frontTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.92, 0.011 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const frontTrim = makeMesh('base_front_trim', frontTrimGeo, matTrim);
  frontTrim.position.set(0, L.footH + 0.012 * S, L.baseD * 0.5 + 0.003 * S);
  animGroup.add(frontTrim);
  frontTrimGeo.dispose();

  const dimmerDialGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob, 0],
    [L.rKnob, 0.014 * S],
    [L.rKnob * 0.86, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(14, 10));
  const dimmerDial = markNamedPart(makeMesh('base_dimmer_knob', dimmerDialGeo, matTrim));
  dimmerDial.rotation.x = Math.PI * 0.5;
  dimmerDial.position.set(0, L.footH + L.baseH * 0.54, L.baseD * 0.5 - 0.004 * S);
  animGroup.add(dimmerDial);
  dimmerDialGeo.dispose();

  const dimmerRingGeo = new THREE.TorusGeometry(L.rKnob * 1.04, 0.0035 * S, 8, lodSeg(18, 12));
  const dimmerRing = makeMesh('base_dimmer_led_ring', dimmerRingGeo, matLed, false);
  dimmerRing.position.set(0, L.footH + L.baseH * 0.54, L.baseD * 0.5 + 0.003 * S);
  animGroup.add(dimmerRing);
  dimmerRingGeo.dispose();

  // Asymmetric tabletop accessories embedded cleanly on outer tray corners
  const lipCaseGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.044 * S],
    [0.009 * S, 0.046 * S],
    [0, 0.046 * S]
  ], 10);
  const lipCase = makeMesh('tray_lipstick_case', lipCaseGeo, matTrim);
  lipCase.position.set(L.baseW * 0.34, trayFloorY + 0.005 * S, L.baseD * 0.20);
  animGroup.add(lipCase);
  lipCaseGeo.dispose();

  const lipBulletGeo = makeLatheProfile([
    [0, 0],
    [0.0075 * S, 0],
    [0.0075 * S, 0.016 * S],
    [0.003 * S, 0.024 * S],
    [0, 0.025 * S]
  ], 10);
  const lipBullet = makeMesh('tray_lipstick_tip', lipBulletGeo, matCosmetic);
  lipBullet.position.set(L.baseW * 0.34, trayFloorY + 0.046 * S, L.baseD * 0.20);
  animGroup.add(lipBullet);
  lipBulletGeo.dispose();

  const compactGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.034 * S, 0.008 * S],
    [0.031 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14);
  const compactMesh = makeMesh('tray_compact_case', compactGeo, matTrim);
  compactMesh.position.set(-L.baseW * 0.32, trayFloorY + 0.005 * S, L.baseD * 0.16);
  animGroup.add(compactMesh);
  compactGeo.dispose();

  // Rear USB-C power port module (back_34 detail)
  const powerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const powerPlate = makeMesh('base_rear_power_panel', powerPlateGeo, matDark);
  powerPlate.position.set(0, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(powerPlate);
  powerPlateGeo.dispose();

  const powerJackGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0],
    [0.009 * S, 0.016 * S],
    [0.006 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 10);
  const powerJack = makeMesh('base_rear_power_collar', powerJackGeo, matTrim);
  powerJack.rotation.x = -Math.PI * 0.5;
  powerJack.position.set(0, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(powerJack);
  powerJackGeo.dispose();

  // ---- 2. Sculpted Rear Studio Pedestal Column & Tilt Knuckle ----
  const pedCollarGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.044 * S, 0.018 * S],
    [0.032 * S, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(16, 12));
  const pedCollar = markNamedPart(makeMesh('pedestal_base_collar', pedCollarGeo, matTrim));
  pedCollar.position.set(0, trayFloorY + 0.004 * S, -L.baseD * 0.28);
  animGroup.add(pedCollar);
  pedCollarGeo.dispose();

  const pedPts = [
    [0, trayFloorY + 0.018 * S, -L.baseD * 0.28],
    [0, L.baseTopY + (L.pivotY - L.baseTopY) * 0.35, -L.baseD * 0.34],
    [0, L.baseTopY + (L.pivotY - L.baseTopY) * 0.72, L.pivotZ - 0.014 * S],
    [0, L.pivotY, L.pivotZ]
  ];
  const pedColGeo = makeTaperedTube(
    pedPts,
    [0.028 * S, 0.024 * S, 0.022 * S, 0.024 * S],
    lodSeg(14, 10),
    lodSeg(12, 8),
    { profile: 'round', capEnds: true }
  );
  const pedColMesh = markNamedPart(makeMesh('pedestal_neck_column', pedColGeo, matTrim));
  animGroup.add(pedColMesh);
  pedColGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.058 * S, 0.056 * S, 0.014 * S, 2, L.smoothVal));
  const clevisMesh = markNamedPart(makeMesh('pedestal_tilt_clevis', clevisGeo, matDark));
  clevisMesh.position.set(0, L.pivotY, L.pivotZ);
  animGroup.add(clevisMesh);
  clevisGeo.dispose();

  const tensionGeo = makeLatheProfile([
    [0, 0],
    [0.021 * S, 0],
    [0.022 * S, 0.014 * S],
    [0.018 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const tKnob = makeMesh(`tilt_tension_knob_${sx > 0 ? 'l' : 'r'}`, tensionGeo, matTrim);
    tKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    tKnob.position.set(sx * 0.042 * S, L.pivotY, L.pivotZ);
    animGroup.add(tKnob);
  }
  tensionGeo.dispose();

  // ---- 3. Tilting Main Mirror Assembly (Zeroed Rest Pose + Offset Sink) ----
  const mirrorTiltPivot = markNamedPart(mountPivotAtLocal('mirror_tilt_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'mirror_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 12] },
    defaultOpenRatio: tiltAmount
  }));
  const mirrorTiltOffset = makeOffsetGroup(mirrorTiltPivot, 'mirror_tilt_offset', {
    rot: [-tiltAmount * 0.52, 0, 0]
  });

  const frameCenterZ = L.knuckleFwdZ + L.frameD * 0.5;
  const knuckleBridge = makeStrutBetween(
    'mirror_knuckle_bridge',
    [0, 0, 0],
    [0, 0, frameCenterZ - L.frameD * 0.35],
    [0.020 * S, 0.024 * S],
    matTrim,
    { embedA: 0.015 * S, embedB: 0.015 * S, radialSeg: 10, parent: mirrorTiltOffset }
  );
  markNamedPart(knuckleBridge);

  const frameGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.bezelW, L.frameD * 0.44, 0.013 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('mirror_main_frame', frameGeo, matBody));
  frameMesh.position.set(0, 0, frameCenterZ);
  mirrorTiltOffset.add(frameMesh);
  frameGeo.dispose();

  const innerW = L.frameW - L.bezelW * 2;
  const innerH = L.frameH - L.bezelW * 2;
  const glassThick = 0.008 * S;
  const glassFrontZ = frameCenterZ + L.frameD * 0.5 - L.frameD * 0.44 + glassThick;
  const glassGeo = makeRoundedBox(innerW + 0.008 * S, innerH + 0.008 * S, glassThick, 0.003 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('mirror_main_glass', glassGeo, matMirror));
  glassMesh.position.set(0, 0, glassFrontZ - glassThick * 0.5);
  mirrorTiltOffset.add(glassMesh);
  glassGeo.dispose();

  // Inner brass bezel trim strips stepped cleanly around glass recess
  const trimT = 0.009 * S;
  const trimZ = glassFrontZ + 0.005 * S;
  const hTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW + trimT * 2, trimT, 0.012 * S, 0.003 * S, 1, 2.5));
  for (const sy of [-1, 1]) {
    const ht = makeMesh(`mirror_inner_trim_${sy > 0 ? 't' : 'b'}`, hTrimGeo, matTrim);
    ht.position.set(0, sy * (innerH * 0.5 + trimT * 0.42), trimZ);
    mirrorTiltOffset.add(ht);
  }
  hTrimGeo.dispose();

  const vTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(trimT, innerH, 0.012 * S, 0.003 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const vt = makeMesh(`mirror_inner_trim_${sx > 0 ? 'l' : 'r'}`, vTrimGeo, matTrim);
    vt.position.set(sx * (innerW * 0.5 + trimT * 0.42), 0, trimZ);
    mirrorTiltOffset.add(vt);
  }
  vTrimGeo.dispose();

  // Capacitive touch control UI decal on lower-center mirror glass
  mountSurfaceDecal('mirror_touch_controls', glassMesh, matTouchDecal, [0.13 * S, 0.046 * S], {
    face: '+z',
    offsetUV: [0, -innerH * 0.36],
    surfaceOffset: 0.0035 * S,
    parent: mirrorTiltOffset
  });

  // Back-3/4 sculpted studio rear plate, medallion badge, and brass fasteners
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.72, L.frameH * 0.68, 0.012 * S, 0.008 * S, 1, 2.6));
  const backPlate = markNamedPart(makeMesh('mirror_back_plate', backPlateGeo, matDark));
  backPlate.position.set(0, 0, frameCenterZ - L.frameD * 0.5 - 0.003 * S);
  mirrorTiltOffset.add(backPlate);
  backPlateGeo.dispose();

  const badgeGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.046 * S, 0.006 * S],
    [0.042 * S, 0.011 * S],
    [0, 0.011 * S]
  ], lodSeg(18, 12));
  const badgeMesh = makeMesh('mirror_back_medallion', badgeGeo, matTrim);
  badgeMesh.rotation.x = -Math.PI * 0.5;
  badgeMesh.position.set(0, L.frameH * 0.19, frameCenterZ - L.frameD * 0.5 - 0.006 * S);
  mirrorTiltOffset.add(badgeMesh);
  badgeGeo.dispose();

  mountSurfaceDecal('mirror_back_emblem', badgeMesh, matBadgeDecal, [0.072 * S, 0.072 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: mirrorTiltOffset
  });

  const screwGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`mirror_back_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matTrim);
      screw.position.set(sx * L.frameW * 0.31, sy * L.frameH * 0.28, frameCenterZ - L.frameD * 0.5 - 0.009 * S);
      mirrorTiltOffset.add(screw);
    }
  }
  screwGeo.dispose();

  // ---- 4. Perimeter Hollywood Vanity Bulbs (Dynamic Count: 6..14) ----
  const sidePerCol = Math.max(2, Math.floor(bulbCount * 0.3));
  const topCount = Math.max(2, bulbCount - sidePerCol * 2);
  const bulbPositions = [];
  const bezelMarginX = L.frameW * 0.5 - L.bezelW * 0.50;
  const bezelMarginY = L.frameH * 0.5 - L.bezelW * 0.50;
  const frontBezelZ = frameCenterZ + L.frameD * 0.5;

  // Left & Right columns (bottom up to below top corners)
  for (let i = 0; i < sidePerCol; i++) {
    const frac = sidePerCol === 1 ? 0.5 : i / Math.max(1, sidePerCol - 1);
    const by = -bezelMarginY * 0.88 + frac * (bezelMarginY * 1.48);
    bulbPositions.push([bezelMarginX, by]);
    bulbPositions.push([-bezelMarginX, by]);
  }
  // Top row across crown
  for (let j = 0; j < topCount; j++) {
    const frac = topCount === 1 ? 0.5 : j / (topCount - 1);
    const bx = -bezelMarginX + frac * (bezelMarginX * 2);
    bulbPositions.push([bx, bezelMarginY]);
  }

  const socketGeo = makeLatheProfile([
    [0, 0],
    [L.rBulb * 0.86, 0],
    [L.rBulb * 0.82, 0.009 * S],
    [L.rBulb * 0.70, 0.015 * S],
    [0, 0.015 * S]
  ], lodSeg(12, 8));

  const globeGeo = makeLatheProfile([
    [0, 0],
    [L.rBulb * 0.58, 0.002 * S],
    [L.rBulb * 0.96, L.rBulb * 0.62],
    [L.rBulb, L.rBulb * 1.15],
    [L.rBulb * 0.78, L.rBulb * 1.65],
    [L.rBulb * 0.36, L.rBulb * 1.94],
    [0, L.rBulb * 2.02]
  ], lodSeg(12, 8));

  bulbPositions.forEach(([bx, by], idx) => {
    const sock = makeMesh(`vanity_bulb_socket_${idx + 1}`, socketGeo, matTrim);
    sock.rotation.x = Math.PI * 0.5;
    sock.position.set(bx, by, frontBezelZ - 0.005 * S);
    mirrorTiltOffset.add(sock);

    const globe = makeMesh(`vanity_bulb_globe_${idx + 1}`, globeGeo, matBulb, false);
    globe.rotation.x = Math.PI * 0.5;
    globe.position.set(bx, by, frontBezelZ + 0.007 * S);
    mirrorTiltOffset.add(globe);
  });
  socketGeo.dispose();
  globeGeo.dispose();

  // ---- 5. Optional Hinged Tri-Fold Side Magnifying Wings ----
  if (hasSideWings) {
    const wingFoldRad = 0.36 + tiltAmount * 0.14;
    const wingBezel = 0.026 * S;
    const wingFrameGeo = makeRecessedPanel(L.wingW, L.wingH, L.wingD, wingBezel, L.wingD * 0.44, 0.009 * S, { upAxis: '+z' });
    const wingGlassGeo = makeRoundedBox(L.wingW - wingBezel * 2 + 0.006 * S, L.wingH - wingBezel * 2 + 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const wingLedGeo = makeRoundedBox(0.008 * S, L.wingH * 0.74, 0.007 * S, 0.003 * S, 1, 2.2);
    const hingeBarrelGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rHinge, -0.022 * S],
      [L.rHinge, 0.022 * S],
      [0, 0.022 * S]
    ], 10);

    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? 1 : -1;
      const hingeX = sgn * (L.frameW * 0.5 + 0.004 * S);
      const hingeZ = frameCenterZ + L.frameD * 0.22;

      for (const hy of [-L.wingH * 0.30, L.wingH * 0.30]) {
        const barrel = makeMesh(`wing_${side}_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeBarrelGeo, matTrim);
        barrel.position.set(hingeX, hy, hingeZ);
        mirrorTiltOffset.add(barrel);
      }

      const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, mirrorTiltOffset, [hingeX, 0, hingeZ], {
        role: `wing_hinge_${side}`,
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: side === 'l' ? [-120, 10] : [-10, 120] },
        defaultOpenRatio: 0.25
      }));
      const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
        rot: [0, -sgn * wingFoldRad, 0]
      });

      const wFrame = markNamedPart(makeMesh(`wing_${side}_frame`, wingFrameGeo, matBody));
      wFrame.position.set(sgn * (L.wingW * 0.5 + 0.004 * S), 0, -L.wingD * 0.28);
      wingOffset.add(wFrame);

      const wGlass = makeMesh(`wing_${side}_glass`, wingGlassGeo, matMirror);
      wGlass.position.set(sgn * (L.wingW * 0.5 + 0.004 * S), 0, -L.wingD * 0.28 + L.wingD * 0.14);
      wingOffset.add(wGlass);

      const wLed = makeMesh(`wing_${side}_led_strip`, wingLedGeo, matLed, false);
      wLed.position.set(sgn * (L.wingW - wingBezel * 0.48), 0, -L.wingD * 0.28 + L.wingD * 0.5 + 0.001 * S);
      wingOffset.add(wLed);

      // Right wing split magnifying glass divider bar (2x / 3x detail)
      if (side === 'r') {
        const splitGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW - wingBezel * 1.9, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4));
        const splitBar = makeMesh('wing_r_mag_divider', splitGeo, matTrim);
        splitBar.position.set(sgn * (L.wingW * 0.5 + 0.004 * S), 0, -L.wingD * 0.28 + L.wingD * 0.24);
        wingOffset.add(splitBar);
        splitGeo.dispose();
      }
    }

    wingFrameGeo.dispose();
    wingGlassGeo.dispose();
    wingLedGeo.dispose();
    hingeBarrelGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('tray_slot_1', animGroup, [L.baseW * 0.18, trayFloorY + 0.010 * S, L.baseD * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tray_slot_2', animGroup, [-L.baseW * 0.16, trayFloorY + 0.010 * S, L.baseD * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', mirrorTiltOffset, [0, L.frameH * 0.5, frameCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseMesh, {
    name: 'col_vanity_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(frameMesh, {
    name: 'col_vanity_mirror',
    type: 'box',
    parentNode: mirrorTiltOffset,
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