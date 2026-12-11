// Asset: camera_slider_track | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Motorized linear camera slider track with articulated sliding carriage & pan-tilt fluid video head.
// Rig: hinge_mechanism (prismatic_slide carriage_pivot + rotary head_pan_pivot / head_tilt_pivot).

export const meta = {
  id: 'camera_slider_track',
  name: 'Camera Slider Track',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['studio_equipment', 'linear_slider', 'camera_mount', 'customizable_colorway'],
  sceneTags: ['creator_studio', 'camera', 'slider', 'track', 'film', 'motorized', 'rig', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Quick-release fluid head top plate for mounting cinema cameras or studio rigs',
    slot_1: 'Left end-block cold-shoe mount for wireless receivers, monitors, or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cinema_carbon',
      options: ['cinema_carbon', 'studio_silver', 'broadcast_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trackLength: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.70,
      max: 1.40,
      step: 0.10
    },
    hasMotorDrive: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    slidePosition: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Cinema Carbon Motorized',
      values: { colorway: 'cinema_carbon', accentColor: '', trackLength: 1.00, hasMotorDrive: true, slidePosition: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Manual Travel',
      values: { colorway: 'studio_silver', accentColor: '', trackLength: 0.70, hasMotorDrive: false, slidePosition: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Long Studio Dolly Rail',
      values: { colorway: 'broadcast_amber', accentColor: '', trackLength: 1.40, hasMotorDrive: true, slidePosition: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Set Telemetry',
      values: { colorway: 'cinema_carbon', accentColor: '#00E5FF', trackLength: 1.10, hasMotorDrive: true, slidePosition: -0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Silver Flywheel Track',
      values: { colorway: 'studio_silver', accentColor: '#FF9E2C', trackLength: 1.20, hasMotorDrive: false, slidePosition: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cinema_camera_rig',
    'studio_softbox_light',
    'boom_microphone_stand',
    'director_monitor_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cinema_carbon', 'studio_silver', 'broadcast_amber'], 'cinema_carbon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trackLength = clamp(options.trackLength, 0.70, 1.40, 1.00);
  const hasMotorDrive = options.hasMotorDrive !== undefined ? Boolean(options.hasMotorDrive) : true;
  const slidePosition = clamp(options.slidePosition, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trackLength, hasMotorDrive, slidePosition, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cinema_carbon:   { body: '#2B3038', rail: '#C4CED8', trim: '#D93B3B', rubber: '#1F2329', brass: '#D4A24C', glow: '#00E5FF' },
    studio_silver:   { body: '#8D98A6', rail: '#DDE4EC', trim: '#2F6FD6', rubber: '#262B33', brass: '#D4A24C', glow: '#3FB950' },
    broadcast_amber: { body: '#373C44', rail: '#B8C4D0', trim: '#E88B28', rubber: '#1D2126', brass: '#E2B45A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cinema_carbon;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const trackLen = trackLength * S;
  const endBlockW = 0.072 * S;
  const endBlockH = 0.074 * S;
  const endBlockD = 0.168 * S;
  const legLiftY = 0.092 * S;
  const railCenterY = legLiftY + endBlockH * 0.5;
  const railSpreadZ = 0.054 * S;
  const rRail = 0.011 * S;
  const rFoot = 0.022 * S;
  const footH = 0.024 * S;
  const carriageW = 0.165 * S;
  const carriageH = 0.044 * S;
  const carriageD = 0.160 * S;
  const carriageTopY = carriageH * 0.5 + 0.012 * S;
  const maxSlide = Math.max(0.08 * S, trackLen * 0.5 - endBlockW - carriageW * 0.5 - 0.026 * S);
  const rPanBase = 0.046 * S;
  const panBaseH = 0.028 * S;
  const yokeCenterY = panBaseH + 0.046 * S;
  const qrPlateTopY = 0.056 * S;
  const rPulley = 0.018 * S;
  const rMotor = 0.028 * S;
  const rFlywheel = 0.048 * S;
  const endBlockTopY = legLiftY + endBlockH;

  const L = strictLayout({
    S, trackLen, endBlockW, endBlockH, endBlockD, legLiftY, railCenterY, railSpreadZ,
    rRail, rFoot, footH, carriageW, carriageH, carriageD, carriageTopY, maxSlide,
    rPanBase, panBaseH, yokeCenterY, qrPlateTopY, rPulley, rMotor, rFlywheel, endBlockTopY
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matBody = makeMat('mat_slider_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.74,
    microKind: 'carbon_weave', weathering: 'subtle'
  });
  const matRail = makeMat('mat_slider_rail', 'metal_hardware', {
    color: pal.rail, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_slider_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_slider_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_slider_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_slider_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matGlow = makeMat('mat_slider_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cinema_carbon;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slider_body) matByName.mat_slider_body.color.set(p.body);
    if (matByName.mat_slider_rail) matByName.mat_slider_rail.color.set(p.rail);
    if (matByName.mat_slider_trim) matByName.mat_slider_trim.color.set(p.trim);
    if (matByName.mat_slider_rubber) matByName.mat_slider_rubber.color.set(p.rubber);
    if (matByName.mat_slider_brass) matByName.mat_slider_brass.color.set(p.brass);
    if (matByName.mat_slider_glow) {
      matByName.mat_slider_glow.color.set(g);
      setDayEmissive(matByName.mat_slider_glow, g, 0.24);
      setNightEmissive(matByName.mat_slider_glow, g, 1.50);
    }
  });

  // 1. End Blocks & 4 Splayed Outrigger Leveling Feet
  const endBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.endBlockW, L.endBlockH, L.endBlockD, 0.012 * S, 2, smoothVal));
  const footPadGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, L.footH * 0.45],
    [L.rFoot * 0.72, L.footH], [0, L.footH]
  ], 14);
  const footNutGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.016 * S, 0.012 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);

  const endX = L.trackLen * 0.5 - L.endBlockW * 0.5;
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    const bx = sx * endX;
    const block = markNamedPart(makeMesh(`track_end_block_${xTag}`, endBlockGeo, matBody));
    block.position.set(bx, L.railCenterY, 0);
    animGroup.add(block);

    const topCollar = makeMesh(`track_end_cap_${xTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.endBlockW * 0.76, 0.010 * S, L.endBlockD * 0.82, 0.004 * S, 1, 2.6)), matTrim);
    topCollar.position.set(bx, L.endBlockTopY + 0.004 * S, 0);
    animGroup.add(topCollar);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const fx = bx + sx * 0.042 * S;
      const fz = sz * (L.endBlockD * 0.5 + 0.056 * S);
      const foot = markNamedPart(makeMesh(`slider_foot_${xTag}_${zTag}`, footPadGeo, matRubber));
      foot.position.set(fx, 0, fz);
      const nut = makeMesh(`slider_foot_nut_${xTag}_${zTag}`, footNutGeo, matBrass);
      nut.position.set(fx, L.footH - 0.004 * S, fz);
      animGroup.add(foot, nut);

      makeStrutBetween(
        `slider_leg_${xTag}_${zTag}`,
        [bx, L.legLiftY + 0.012 * S, sz * (L.endBlockD * 0.34)],
        [fx, L.footH + 0.010 * S, fz],
        [0.011 * S, 0.009 * S],
        matBody,
        { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
      );
    }
  }
  endBlockGeo.dispose(); footPadGeo.dispose(); footNutGeo.dispose();

  // Left end-block cold-shoe mount & belt tensioner knob
  const shoeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.036 * S, 0.014 * S, 0.036 * S, 0.006 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' }));
  const coldShoe = markNamedPart(makeMesh('track_cold_shoe_l', shoeGeo, matRail));
  coldShoe.position.set(endX, L.endBlockTopY + 0.014 * S, 0);
  animGroup.add(coldShoe);
  shoeGeo.dispose();

  const tensionKnobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.019 * S, 0.016 * S], [0.017 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const tensionKnob = makeMesh('belt_tension_knob', tensionKnobGeo, matTrim);
  tensionKnob.rotation.z = -Math.PI * 0.5;
  tensionKnob.position.set(endX + L.endBlockW * 0.5 - 0.004 * S, L.railCenterY, 0);
  animGroup.add(tensionKnob);
  tensionKnobGeo.dispose();

  // 2. Twin Parallel Precision Rails, Ruler Spine, Belt Runs & Center Tripod Cheese-Plate
  const railSpan = L.trackLen - L.endBlockW * 1.4;
  const railGeo = makeLatheProfile([
    [0, -railSpan * 0.5], [L.rRail, -railSpan * 0.5], [L.rRail, railSpan * 0.5], [0, railSpan * 0.5]
  ], 14);
  for (const sz of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`track_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matRail));
    rail.rotation.z = Math.PI * 0.5;
    rail.position.set(0, L.railCenterY, sz * L.railSpreadZ);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const spineH = 0.022 * S;
  const spineD = 0.056 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, spineH, spineD, 0.005 * S, 1, 2.6));
  const spineMesh = markNamedPart(makeMesh('track_ruler_spine', spineGeo, matBody));
  spineMesh.position.set(0, L.railCenterY - 0.024 * S, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_slider_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EE';
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    for (let i = 0; i <= 20; i++) {
      const x = 18 + (i / 20) * (w - 36);
      const isMajor = i % 5 === 0;
      ctx2d.lineWidth = isMajor ? 3 : 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x, isMajor ? h * 0.42 : h * 0.65);
      ctx2d.stroke();
      if (isMajor) ctx2d.fillText(`${i * 5}`, x, h * 0.32, 36);
    }
  }, { width: 512, height: 64, roughness: 0.40, metalness: 0.20 });
  mountSurfaceDecal('track_ruler_scale', spineMesh, matRulerDecal, [railSpan * 0.86, spineD * 0.72], {
    face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Rear cable guide channel on spine (-Z detail)
  const cableClipGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  for (const cx of [-railSpan * 0.28, railSpan * 0.28]) {
    const clip = makeMesh(`track_cable_clip_${cx > 0 ? 'l' : 'r'}`, cableClipGeo, matRubber);
    clip.position.set(cx, L.railCenterY - 0.024 * S, -spineD * 0.5 - 0.008 * S);
    animGroup.add(clip);
  }
  cableClipGeo.dispose();

  // Center Tripod Cheese-Plate
  const cheeseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.018 * S, L.endBlockD * 0.92, 0.006 * S, 2, 2.5));
  const cheesePlate = markNamedPart(makeMesh('track_center_cheese_plate', cheeseGeo, matBody));
  cheesePlate.position.set(0, L.legLiftY + 0.006 * S, 0);
  animGroup.add(cheesePlate);
  cheeseGeo.dispose();

  const insertGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.008 * S], [0, 0.008 * S]], 10);
  for (const ix of [-0.036 * S, 0, 0.036 * S]) {
    const ins = makeMesh(`tripod_thread_insert_${ix === 0 ? 'c' : ix > 0 ? 'l' : 'r'}`, insertGeo, matBrass);
    ins.position.set(ix, L.legLiftY - 0.004 * S, 0);
    animGroup.add(ins);
  }
  insertGeo.dispose();

  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `center_rail_clamp_${sz > 0 ? 'f' : 'b'}`,
      [0, L.legLiftY + 0.010 * S, sz * L.railSpreadZ],
      [0, L.railCenterY, sz * L.railSpreadZ],
      0.012 * S,
      matTrim,
      { parent: animGroup, embed: 0.006 * S, radialSeg: 8 }
    );
  }

  // Timing Belt Runs & End Pulleys
  const beltSpan = L.trackLen - L.endBlockW * 1.1;
  const beltGeo = makeRoundedBox(beltSpan, 0.005 * S, 0.012 * S, 0.0015 * S, 1, 2.5);
  const beltTop = makeMesh('timing_belt_top', beltGeo, matRubber);
  beltTop.position.set(0, L.railCenterY + 0.010 * S, 0);
  const beltBot = makeMesh('timing_belt_bot', beltGeo, matRubber);
  beltBot.position.set(0, L.railCenterY - 0.006 * S, 0);
  animGroup.add(beltTop, beltBot);
  beltGeo.dispose();

  const pulleyGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rPulley * 1.12, -0.010 * S], [L.rPulley * 1.12, -0.007 * S],
    [L.rPulley, -0.007 * S], [L.rPulley, 0.007 * S],
    [L.rPulley * 1.12, 0.007 * S], [L.rPulley * 1.12, 0.010 * S], [0, 0.010 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const pul = makeMesh(`belt_pulley_${sx > 0 ? 'l' : 'r'}`, pulleyGeo, matBrass);
    pul.rotation.x = Math.PI * 0.5;
    pul.position.set(sx * (endX - 0.022 * S), L.railCenterY + 0.002 * S, 0);
    animGroup.add(pul);
  }
  pulleyGeo.dispose();

  // 3. Structural Knob Branch: Motorized Stepper Drive + OLED Controller OR Manual Flywheel
  const rx = -endX;
  if (hasMotorDrive) {
    const motorHousing = markNamedPart(makeMesh(
      'motor_gearbox_housing',
      bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.092 * S, 0.010 * S, 2, smoothVal)),
      matBody
    ));
    motorHousing.position.set(rx - L.endBlockW * 0.5 - 0.028 * S, L.railCenterY + 0.002 * S, -0.012 * S);
    animGroup.add(motorHousing);

    const motorBarrelGeo = makeLatheProfile([
      [0, 0], [L.rMotor, 0], [L.rMotor, 0.020 * S],
      [L.rMotor * 1.08, 0.024 * S], [L.rMotor * 1.08, 0.032 * S],
      [L.rMotor, 0.036 * S], [L.rMotor, 0.056 * S],
      [L.rMotor * 0.86, 0.068 * S], [0, 0.068 * S]
    ], 16);
    const motorBarrel = markNamedPart(makeMesh('stepper_motor_barrel', motorBarrelGeo, matRubber));
    motorBarrel.position.set(rx - L.endBlockW * 0.5 - 0.032 * S, L.railCenterY + 0.036 * S, -0.020 * S);
    animGroup.add(motorBarrel);
    motorBarrelGeo.dispose();

    const motorCap = makeMesh('stepper_motor_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.010 * S, 0.038 * S, 0.004 * S, 1, 2.5)), matTrim);
    motorCap.position.set(rx - L.endBlockW * 0.5 - 0.032 * S, L.railCenterY + 0.106 * S, -0.020 * S);
    animGroup.add(motorCap);

    // Front OLED Controller Bay (+Z)
    const ctrlW = 0.098 * S;
    const ctrlH = 0.062 * S;
    const ctrlD = 0.036 * S;
    const ctrlX = rx - 0.012 * S;
    const ctrlY = L.railCenterY + 0.002 * S;
    const ctrlZ = L.endBlockD * 0.5 + ctrlD * 0.5 - 0.008 * S;

    const ctrlBody = markNamedPart(makeMesh(
      'motor_oled_controller',
      makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.009 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }),
      matBody
    ));
    ctrlBody.position.set(ctrlX, ctrlY, ctrlZ);
    animGroup.add(ctrlBody);

    const matOledDecal = makeCanvasDecal('mat_slider_oled_ui', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D131A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText('SLIDE PRO', 22, 46, w - 44);
      ctx2d.fillStyle = '#E8F2FF';
      ctx2d.font = 'bold 22px monospace';
      ctx2d.fillText('SPD: 12.5 mm/s', 22, 86, w - 44);
      ctx2d.fillStyle = '#3FB950';
      ctx2d.fillText('LOOP: A <-> B', 22, 120, w - 44);
      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(24, 178);
      ctx2d.bezierCurveTo(100, 178, 120, 140, 200, 140);
      ctx2d.bezierCurveTo(280, 140, 300, 178, 360, 178);
      ctx2d.stroke();
      ctx2d.fillStyle = '#3FB950';
      ctx2d.fillRect(w - 68, 22, 42, 18);
    }, {
      width: 384, height: 224, transparent: false, roughness: 0.18, metalness: 0.05,
      emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('motor_oled_screen', ctrlBody, matOledDecal, [ctrlW - 0.022 * S, ctrlH - 0.022 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.006 * S, surfaceOffset: 0.002 * S, parent: animGroup
    });

    const screenGlass = makeMesh('motor_oled_glass', makeRoundedBox(ctrlW - 0.018 * S, ctrlH - 0.018 * S, 0.003 * S, 0.001 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(ctrlX, ctrlY, ctrlZ + ctrlD * 0.5 - 0.002 * S);
    animGroup.add(screenGlass);

    const statusLed = makeMesh('motor_status_led_bar', makeRoundedBox(ctrlW * 0.62, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
    statusLed.position.set(ctrlX, ctrlY + ctrlH * 0.5 + 0.002 * S, ctrlZ + 0.006 * S);
    animGroup.add(statusLed);

    // Rear mini V-Mount battery pack & coiled power cable (-Z detail)
    const battPack = markNamedPart(makeMesh(
      'motor_battery_pack',
      bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.036 * S, 0.008 * S, 2, 2.5)),
      matRubber
    ));
    battPack.position.set(rx - 0.008 * S, L.railCenterY + 0.006 * S, -L.endBlockD * 0.5 - 0.016 * S);
    animGroup.add(battPack);

    const cableGeo = makeTaperedTube([
      [rx - 0.024 * S, L.railCenterY + 0.016 * S, -L.endBlockD * 0.5 - 0.020 * S],
      [rx - L.endBlockW * 0.5 - 0.045 * S, L.railCenterY + 0.024 * S, -L.endBlockD * 0.5 - 0.022 * S],
      [rx - L.endBlockW * 0.5 - 0.056 * S, L.railCenterY + 0.048 * S, -0.042 * S],
      [rx - L.endBlockW * 0.5 - 0.032 * S, L.railCenterY + 0.054 * S, -0.022 * S]
    ], 0.0045 * S, 16, 8);
    const powerCable = makeMesh('motor_power_cable', cableGeo, matRubber);
    animGroup.add(powerCable);
    cableGeo.dispose();
  } else {
    // Manual Weighted Damping Flywheel
    const fwGeo = makeLatheProfile([
      [0, 0], [L.rFlywheel * 0.42, 0], [L.rFlywheel * 0.42, 0.012 * S],
      [L.rFlywheel, 0.014 * S], [L.rFlywheel, 0.032 * S],
      [L.rFlywheel * 0.88, 0.036 * S], [L.rFlywheel * 0.34, 0.036 * S], [0, 0.036 * S]
    ], 18);
    const flywheel = markNamedPart(makeMesh('manual_damping_flywheel', fwGeo, matRail));
    flywheel.rotation.z = Math.PI * 0.5;
    flywheel.position.set(rx - L.endBlockW * 0.5 + 0.002 * S, L.railCenterY, 0);
    animGroup.add(flywheel);
    fwGeo.dispose();

    const fwRing = makeMesh('flywheel_grip_ring', new THREE.TorusGeometry(L.rFlywheel * 0.99, 0.005 * S, 8, 18), matTrim);
    fwRing.rotation.y = Math.PI * 0.5;
    fwRing.position.set(rx - L.endBlockW * 0.5 - 0.022 * S, L.railCenterY, 0);
    animGroup.add(fwRing);
  }

  // 4. Prismatic Sliding Carriage (carriage_pivot -> carriage_slide_offset)
  const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_pivot', animGroup, [0, L.railCenterY, 0], {
    role: 'carriage_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.maxSlide, L.maxSlide] },
    defaultOpenRatio: (slidePosition + 1) * 0.5
  }));
  const carriageOff = makeOffsetGroup(carriagePivot, 'carriage_slide_offset', { pos: [slidePosition * L.maxSlide, 0, 0] });

  const carBody = markNamedPart(makeMesh(
    'carriage_chassis',
    bakeConvexEdgeHighlight(makeRoundedBox(L.carriageW, L.carriageH, L.carriageD, 0.010 * S, 2, smoothVal)),
    matBody
  ));
  carBody.position.set(0, 0.012 * S, 0);
  carriageOff.add(carBody);

  // 4 Linear Bearing Sleeves wrapping the twin rails
  const bearGeo = makeLatheProfile([
    [0, -0.020 * S], [L.rRail + 0.007 * S, -0.020 * S], [L.rRail + 0.009 * S, -0.014 * S],
    [L.rRail + 0.009 * S, 0.014 * S], [L.rRail + 0.007 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bMesh = makeMesh(`carriage_bearing_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bearGeo, matRail);
      bMesh.rotation.z = Math.PI * 0.5;
      bMesh.position.set(sx * (L.carriageW * 0.34), 0, sz * L.railSpreadZ);
      carriageOff.add(bMesh);
    }
  }
  bearGeo.dispose();

  // Front Carriage Brake Knob (+Z)
  const brakeKnobGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S],
    [0.016 * S, 0.016 * S], [0.016 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  const brakeKnob = markNamedPart(makeMesh('carriage_brake_knob', brakeKnobGeo, matTrim));
  brakeKnob.rotation.x = Math.PI * 0.5;
  brakeKnob.position.set(0.036 * S, 0.012 * S, L.carriageD * 0.5 - 0.004 * S);
  carriageOff.add(brakeKnob);
  brakeKnobGeo.dispose();

  // Circular Spirit Bubble Level on Carriage Top (+Y)
  const levelBezelGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.006 * S], [0, 0.006 * S]
  ], 14);
  const levelBezel = makeMesh('carriage_bubble_bezel', levelBezelGeo, matBrass);
  levelBezel.position.set(-0.056 * S, L.carriageTopY - 0.001 * S, 0.048 * S);
  carriageOff.add(levelBezel);
  levelBezelGeo.dispose();

  const matBubbleDecal = makeCanvasDecal('mat_bubble_level_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
    ctx2d.fillStyle = '#7CE84A';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#1E3A14';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.fillStyle = '#E8FFD8';
    ctx2d.beginPath(); ctx2d.arc(cx + 4, cy - 4, r * 0.24, 0, Math.PI * 2); ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.14, metalness: 0.05 });
  mountSurfaceDecal('carriage_bubble_level', levelBezel, matBubbleDecal, [0.024 * S, 0.024 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.002 * S, parent: carriageOff
  });

  // 5. Articulated Fluid Video Head (head_pan_pivot -> head_tilt_pivot)
  const headPanPivot = markNamedPart(mountPivotAtLocal('head_pan_pivot', carriageOff, [0, L.carriageTopY, 0], {
    role: 'fluid_head_pan',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const panDrumGeo = makeLatheProfile([
    [0, 0], [L.rPanBase, 0], [L.rPanBase, L.panBaseH * 0.72],
    [L.rPanBase * 0.90, L.panBaseH], [0, L.panBaseH]
  ], 18);
  const panDrum = markNamedPart(makeMesh('fluid_head_pan_base', panDrumGeo, matBody));
  headPanPivot.add(panDrum);
  panDrumGeo.dispose();

  const panRing = makeMesh('fluid_head_pan_ring', new THREE.TorusGeometry(L.rPanBase * 0.98, 0.0035 * S, 8, 18), matTrim);
  panRing.rotation.x = Math.PI * 0.5;
  panRing.position.set(0, L.panBaseH * 0.48, 0);
  headPanPivot.add(panRing);

  const yokeCheekPts = [
    [-0.028 * S, 0], [0.028 * S, 0], [0.022 * S, 0.056 * S], [-0.022 * S, 0.056 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeCheekPts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`fluid_head_yoke_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matBody);
    cheek.position.set(sx * 0.036 * S, L.panBaseH - 0.004 * S, 0);
    headPanPivot.add(cheek);
  }
  yokeGeo.dispose();

  const dragDialGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.014 * S], [0.018 * S, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const dragDial = makeMesh('fluid_head_drag_dial', dragDialGeo, matTrim);
  dragDial.rotation.z = -Math.PI * 0.5;
  dragDial.position.set(0.044 * S, L.yokeCenterY, 0);
  headPanPivot.add(dragDial);
  dragDialGeo.dispose();

  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', headPanPivot, [0, L.yokeCenterY, 0], {
    role: 'fluid_head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] }
  }));

  const tiltDrumGeo = makeLatheProfile([
    [0, -0.032 * S], [0.024 * S, -0.032 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const tiltDrum = makeMesh('fluid_head_tilt_drum', tiltDrumGeo, matRail);
  tiltDrum.rotation.z = Math.PI * 0.5;
  headTiltPivot.add(tiltDrum);
  tiltDrumGeo.dispose();

  const qrClamp = markNamedPart(makeMesh(
    'fluid_head_qr_clamp',
    makeRecessedPanel(0.088 * S, 0.022 * S, 0.098 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }),
    matBody
  ));
  qrClamp.position.set(0, 0.030 * S, 0);
  headTiltPivot.add(qrClamp);

  const qrPlate = markNamedPart(makeMesh(
    'camera_qr_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.014 * S, 0.084 * S, 0.004 * S, 1, 2.5)),
    matRail
  ));
  qrPlate.position.set(0, 0.044 * S, 0);
  headTiltPivot.add(qrPlate);

  const padStripGeo = makeRoundedBox(0.014 * S, 0.004 * S, 0.072 * S, 0.0015 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`qr_rubber_pad_${sx > 0 ? 'l' : 'r'}`, padStripGeo, matRubber);
    strip.position.set(sx * 0.020 * S, 0.052 * S, 0);
    headTiltPivot.add(strip);
  }
  padStripGeo.dispose();

  const mountScrewGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.010 * S], [0, 0.010 * S]], 10);
  const mountScrew = makeMesh('camera_mount_screw', mountScrewGeo, matBrass);
  mountScrew.position.set(0, 0.050 * S, 0.010 * S);
  headTiltPivot.add(mountScrew);
  mountScrewGeo.dispose();

  // Telescopic Pan Handle extending toward -Z / -X
  const handleStart = [-0.042 * S, 0.006 * S, -0.010 * S];
  const handleMid = [-0.082 * S, -0.018 * S, -0.145 * S];
  const handleTip = [-0.098 * S, -0.028 * S, -0.235 * S];
  makeStrutBetween('fluid_head_pan_rod', handleStart, handleMid, 0.006 * S, matRail, { parent: headTiltPivot, embed: 0.008 * S, radialSeg: 8 });
  makeStrutBetween('fluid_head_pan_grip', handleMid, handleTip, [0.011 * S, 0.012 * S], matRubber, { parent: headTiltPivot, embed: 0.010 * S, radialSeg: 10 });

  // 6. Standard Sockets & Colliders
  addSocket('tabletop_center', headTiltPivot, [0, L.qrPlateTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [endX, L.endBlockTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, { name: 'col_slider_track', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(carriageOff, { name: 'col_slider_carriage', type: 'box', parentNode: carriageOff, layer: 'mechanism' });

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