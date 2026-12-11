// Asset: spring_pogo_stick | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic_slide spring compression)
// Spec: Stylized vinyl_chibi arcade pogo stick with dynamic helical coil, twin booster pods & bounce counter

export const meta = {
  id: 'spring_pogo_stick',
  name: 'Spring Pogo Stick',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_spring', 'rideable_prop', 'customizable_colorway'],
  sceneTags: ['pogo', 'spring', 'arcade', 'minigame', 'toy', 'bounce', 'kinetic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip_l: 'Left handlebar grip center for character left hand IK',
    grip_r: 'Right handlebar grip center for character right hand IK',
    foot_l: 'Left rubber footrest top surface for character left foot IK',
    foot_r: 'Right rubber footrest top surface for character right foot IK',
    top_stack: 'Top center of handlebar stem for small accessory or flag mount',
    bounce_fx: 'Ground contact tip anchor for dust or shockwave impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_red',
      options: ['arcade_red', 'cyber_cyan', 'pro_volt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stickHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.88,
      max: 1.32,
      step: 0.04
    },
    hasSideBoosters: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    compression: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Red Turbo Pogo',
      values: { colorway: 'arcade_red', accentColor: '', stickHeight: 1.08, hasSideBoosters: true, compression: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Junior Classic Pogo',
      values: { colorway: 'pro_volt', accentColor: '', stickHeight: 0.88, hasSideBoosters: false, compression: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Pro Stunt Tall Pogo',
      values: { colorway: 'cyber_cyan', accentColor: '', stickHeight: 1.32, hasSideBoosters: true, compression: 0.2, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Charged Compression',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', stickHeight: 1.12, hasSideBoosters: true, compression: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Street Pogo',
      values: { colorway: 'pro_volt', accentColor: '#FF9E2C', stickHeight: 1.04, hasSideBoosters: false, compression: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcade_bounce_pad',
    'striped_traffic_cone',
    'stunt_safety_helmet',
    'checkered_finish_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_red', 'cyber_cyan', 'pro_volt'], 'arcade_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stickHeight = clamp(options.stickHeight, 0.88, 1.32, 1.08);
  const hasSideBoosters = options.hasSideBoosters !== undefined ? Boolean(options.hasSideBoosters) : true;
  const compression = clamp(options.compression, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, stickHeight, hasSideBoosters, compression, nightMode, scale: scaleVal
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
    arcade_red: { body: '#D63842', trim: '#E6B23C', grip: '#2C323B', steel: '#C4CFD9', dark: '#39414C', rubber: '#262B33', glow: '#FF9E2C' },
    cyber_cyan: { body: '#2872C8', trim: '#52D1E6', grip: '#242B36', steel: '#C8D3DE', dark: '#343D4A', rubber: '#222730', glow: '#00E5FF' },
    pro_volt:   { body: '#4FA832', trim: '#F2C94C', grip: '#2D3238', steel: '#BDC8D4', dark: '#3A424D', rubber: '#252A31', glow: '#B4FF39' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = stickHeight * S;
  const tipH = 0.085 * S;
  const springBotY = 0.122 * S;
  const yokeY = 0.340 * S;
  const maxStroke = 0.068 * S;
  const slideShiftY = -compression * maxStroke;
  const rPlunger = 0.020 * S;
  const rCoil = 0.042 * S;
  const rWire = 0.0095 * S;
  const rBarrel = 0.039 * S;
  const stemTopLocalY = Math.max(0.46 * S, totalH - yokeY - 0.036 * S);
  const barrelH = stemTopLocalY - 0.065 * S;
  const barHalfW = 0.215 * S;
  const footHalfW = 0.168 * S;
  const rBar = 0.0165 * S;
  const rPod = 0.024 * S;

  const L = strictLayout({
    S, totalH, tipH, springBotY, yokeY, maxStroke, slideShiftY,
    rPlunger, rCoil, rWire, rBarrel, stemTopLocalY, barrelH,
    barHalfW, footHalfW, rBar, rPod, hasSideBoosters
  });

  const smoothness = roleProfile.smoothness || 2.35;

  const matBody = makeMat('mat_pogo_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.28,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pogo_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_pogo_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_pogo_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_pogo_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.42
  });
  const matGrip = makeMat('mat_pogo_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.52
  });
  const matGlow = makeMat('mat_pogo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_pogo_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C94C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.55, h * 0.16);
    ctx2d.lineTo(w * 0.34, h * 0.50);
    ctx2d.lineTo(w * 0.50, h * 0.50);
    ctx2d.lineTo(w * 0.42, h * 0.84);
    ctx2d.lineTo(w * 0.68, h * 0.44);
    ctx2d.lineTo(w * 0.52, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('POGO-X', w * 0.5, h - 16, w - 32);
  }, { width: 128, height: 256, roughness: 0.32, metalness: 0.18 });

  const matScreenDecal = makeCanvasDecal('mat_pogo_counter_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('HOPS', 18, 16, w * 0.45);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('042', w - 18, h * 0.46, w * 0.55);
    const bars = 5;
    for (let i = 0; i < bars; i++) {
      ctx2d.fillStyle = i < 4 ? '#00E5FF' : '#FF9E2C';
      ctx2d.fillRect(18 + i * 44, h - 28, 34, 14);
    }
  }, {
    width: 256, height: 128, transparent: false,
    roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pogo_body) matByName.mat_pogo_body.color.set(p.body);
    if (matByName.mat_pogo_trim) matByName.mat_pogo_trim.color.set(p.trim);
    if (matByName.mat_pogo_grip) matByName.mat_pogo_grip.color.set(p.grip);
    if (matByName.mat_pogo_steel) matByName.mat_pogo_steel.color.set(p.steel);
    if (matByName.mat_pogo_dark) matByName.mat_pogo_dark.color.set(p.dark);
    if (matByName.mat_pogo_rubber) matByName.mat_pogo_rubber.color.set(p.rubber);
    if (matByName.mat_pogo_glow) {
      matByName.mat_pogo_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pogo_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pogo_glow, gHex, 1.45);
    }
    if (matByName.mat_pogo_counter_screen) {
      setDayEmissive(matByName.mat_pogo_counter_screen, gHex, 0.25);
      setNightEmissive(matByName.mat_pogo_counter_screen, gHex, 1.25);
    }
  });

  const segLathe = lodSeg(20, 12);

  // 1. Grounded Lower Plunger & Rubber Bounce Tip (stationary in animGroup)
  const tipGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.038 * S, 0.012 * S],
    [0.043 * S, 0.032 * S],
    [0.039 * S, 0.042 * S],
    [0.042 * S, 0.056 * S],
    [0.033 * S, 0.078 * S],
    [0.028 * S, L.tipH],
    [0, L.tipH]
  ], segLathe);
  const tipMesh = markNamedPart(makeMesh('pogo_rubber_tip', tipGeo, matRubber));
  animGroup.add(tipMesh);
  tipGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.tipH - 0.008 * S],
    [0.032 * S, L.tipH - 0.008 * S],
    [0.034 * S, L.tipH + 0.010 * S],
    [0.027 * S, L.tipH + 0.026 * S],
    [0, L.tipH + 0.026 * S]
  ], segLathe));
  const ferruleMesh = makeMesh('pogo_tip_ferrule', ferruleGeo, matTrim);
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const plungerTopY = L.yokeY + Math.min(L.barrelH * 0.52, 0.28 * S);
  const plungerGeo = makeLatheProfile([
    [0, L.tipH - 0.015 * S],
    [L.rPlunger, L.tipH - 0.015 * S],
    [L.rPlunger, plungerTopY],
    [0, plungerTopY]
  ], segLathe);
  const plungerMesh = markNamedPart(makeMesh('pogo_plunger_shaft', plungerGeo, matSteel));
  animGroup.add(plungerMesh);
  plungerGeo.dispose();

  const lowerCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.springBotY - 0.018 * S],
    [0.030 * S, L.springBotY - 0.018 * S],
    [0.048 * S, L.springBotY - 0.004 * S],
    [0.050 * S, L.springBotY + 0.008 * S],
    [0.032 * S, L.springBotY + 0.012 * S],
    [0, L.springBotY + 0.012 * S]
  ], segLathe));
  const lowerCupMesh = makeMesh('pogo_lower_spring_cup', lowerCupGeo, matDark);
  animGroup.add(lowerCupMesh);
  lowerCupGeo.dispose();

  const bumpStopGeo = makeLatheProfile([
    [0, L.springBotY + 0.008 * S],
    [0.031 * S, L.springBotY + 0.008 * S],
    [0.033 * S, L.springBotY + 0.022 * S],
    [0.027 * S, L.springBotY + 0.034 * S],
    [0, L.springBotY + 0.034 * S]
  ], lodSeg(16, 10));
  const bumpStopMesh = makeMesh('pogo_rubber_bump_stop', bumpStopGeo, matRubber);
  animGroup.add(bumpStopMesh);
  bumpStopGeo.dispose();

  // 2. Dynamic Helical Coil Spring (adapts cleanly to compression stroke)
  const springY0 = L.springBotY + 0.006 * S;
  const springY1 = L.yokeY + L.slideShiftY - 0.012 * S;
  const coilTurns = 6.5;
  const coilSamples = lodSeg(58, 34);
  const springPts = [];
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const ang = t * coilTurns * Math.PI * 2;
    const ease = t < 0.06 ? (t / 0.06) * 0.04 : (t > 0.94 ? 0.96 + ((t - 0.94) / 0.06) * 0.04 : 0.04 + ((t - 0.06) / 0.88) * 0.92);
    const y = springY0 + ease * (springY1 - springY0);
    springPts.push([Math.cos(ang) * L.rCoil, y, Math.sin(ang) * L.rCoil]);
  }
  const springGeo = makeTaperedTube(springPts, L.rWire, coilSamples, lodSeg(8, 6), {
    profile: 'round', capEnds: true
  });
  const springMesh = markNamedPart(makeMesh('pogo_coil_spring', springGeo, matSteel));
  animGroup.add(springMesh);
  springGeo.dispose();

  // 3. Upper Sliding Body (Prismatic Slide Pivot -> Offset Group)
  const pogoSlidePivot = markNamedPart(mountPivotAtLocal('pogo_slide_pivot', animGroup, [0, L.yokeY, 0], {
    role: 'spring_compression',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.maxStroke, 0] },
    defaultOpenRatio: compression
  }));
  const slideOffset = makeOffsetGroup(pogoSlidePivot, 'pogo_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, L.slideShiftY, 0]
  });

  const upperCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [0.052 * S, -0.022 * S],
    [0.050 * S, -0.004 * S],
    [0.044 * S, 0.010 * S],
    [0, 0.010 * S]
  ], segLathe));
  const upperCupMesh = makeMesh('pogo_upper_spring_cup', upperCupGeo, matDark);
  slideOffset.add(upperCupMesh);
  upperCupGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.082 * S, 0.096 * S, 0.018 * S, 2, smoothness));
  const yokeMesh = markNamedPart(makeMesh('pogo_foot_yoke', yokeGeo, matDark));
  yokeMesh.position.set(0, 0.036 * S, 0);
  slideOffset.add(yokeMesh);
  yokeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.014 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`pogo_yoke_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * 0.036 * S, 0.036 * S, sz * 0.048 * S);
      slideOffset.add(bolt);
    }
  }

  // Twin Footrest Pegs, Anti-Slip Pads & Gusset Struts
  const pegArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.032 * S, 0.044 * S, 0.009 * S, 2, 2.4));
  const padGeo = makeRoundedBox(0.098 * S, 0.042 * S, 0.068 * S, 0.012 * S, 2, 2.3);
  const treadGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.060 * S, 0.003 * S, 1, 2.6);
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.056 * S, 0.074 * S, 0.007 * S, 2, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pegArm = makeMesh(`pogo_foot_arm_${tag}`, pegArmGeo, matSteel);
    pegArm.position.set(sx * 0.102 * S, 0.032 * S, 0);
    slideOffset.add(pegArm);

    const pad = markNamedPart(makeMesh(`pogo_foot_pad_${tag}`, padGeo, matRubber));
    pad.position.set(sx * 0.114 * S, 0.036 * S, 0);
    slideOffset.add(pad);

    for (let ti = -1; ti <= 1; ti++) {
      const tread = makeMesh(`pogo_foot_tread_${tag}_${ti + 2}`, treadGeo, matTrim);
      tread.position.set(sx * (0.114 + ti * 0.026) * S, 0.058 * S, 0);
      slideOffset.add(tread);
    }

    const endCap = makeMesh(`pogo_foot_cap_${tag}`, endCapGeo, matBody);
    endCap.position.set(sx * L.footHalfW, 0.044 * S, 0);
    slideOffset.add(endCap);

    makeStrutBetween(
      `pogo_foot_gusset_${tag}`,
      [sx * 0.128 * S, 0.042 * S, 0],
      [sx * 0.032 * S, 0.155 * S, 0],
      [0.010 * S, 0.009 * S],
      matTrim,
      { embed: 0.014 * S, radialSeg: 8, parent: slideOffset }
    );
  }
  pegArmGeo.dispose(); padGeo.dispose(); treadGeo.dispose(); endCapGeo.dispose();

  // Main Sculpted Telescoping Barrel
  const b0 = 0.068 * S;
  const bTop = L.stemTopLocalY - 0.012 * S;
  const bMid = b0 + (bTop - b0) * 0.48;
  const barrelGeo = makeLatheProfile([
    [0, b0],
    [0.046 * S, b0],
    [0.046 * S, b0 + 0.032 * S],
    [L.rBarrel, b0 + 0.048 * S],
    [L.rBarrel, bMid - 0.055 * S],
    [0.044 * S, bMid - 0.042 * S],
    [0.044 * S, bMid + 0.042 * S],
    [L.rBarrel, bMid + 0.055 * S],
    [L.rBarrel, bTop - 0.075 * S],
    [0.044 * S, bTop - 0.060 * S],
    [0.044 * S, bTop - 0.032 * S],
    [0.029 * S, bTop - 0.018 * S],
    [0.029 * S, bTop],
    [0, bTop]
  ], segLathe);
  const barrelMesh = markNamedPart(makeMesh('pogo_main_barrel', barrelGeo, matBody));
  slideOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Front Crest Plate + Decal (+Z)
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.118 * S, 0.024 * S, 0.008 * S, 2, smoothness));
  const badgePlate = markNamedPart(makeMesh('pogo_front_badge_plate', badgePlateGeo, matDark));
  badgePlate.position.set(0, bMid, L.rBarrel + 0.006 * S);
  slideOffset.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('pogo_front_crest_decal', badgePlate, matBadgeDecal, [0.046 * S, 0.102 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: slideOffset
  });

  // Back-3/4 Mechanical Detail (-Z): Hydraulic Spine Conduit, Rear Clamp Plate & Bolts
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.110 * S, 0.022 * S, 0.008 * S, 2, smoothness));
  const rearPlate = makeMesh('pogo_rear_clamp_plate', rearPlateGeo, matDark);
  rearPlate.position.set(0, bMid, -(L.rBarrel + 0.006 * S));
  slideOffset.add(rearPlate);
  rearPlateGeo.dispose();

  for (const dy of [-0.036, 0.036]) {
    const rBolt = makeMesh(`pogo_rear_bolt_${dy > 0 ? 'top' : 'bot'}`, boltGeo, matTrim);
    rBolt.position.set(0, bMid + dy * S, -(L.rBarrel + 0.017 * S));
    slideOffset.add(rBolt);
  }

  const conduitGeo = makeTaperedTube([
    [0, b0 + 0.025 * S, -(L.rBarrel + 0.004 * S)],
    [0, b0 + 0.055 * S, -(L.rBarrel + 0.015 * S)],
    [0, bTop - 0.075 * S, -(L.rBarrel + 0.015 * S)],
    [0, bTop - 0.045 * S, -(L.rBarrel + 0.004 * S)]
  ], 0.007 * S, 18, 8, { profile: 'round', capEnds: true });
  const conduitMesh = makeMesh('pogo_rear_conduit', conduitGeo, matSteel);
  slideOffset.add(conduitMesh);
  conduitGeo.dispose();

  // Optional Twin Side Pneumatic Booster Pods (structure knob)
  if (L.hasSideBoosters) {
    const podH = 0.21 * S;
    const podGeo = makeLatheProfile([
      [0, -podH * 0.5],
      [L.rPod * 0.82, -podH * 0.5],
      [L.rPod, -podH * 0.42],
      [L.rPod, podH * 0.42],
      [L.rPod * 0.82, podH * 0.5],
      [0, podH * 0.5]
    ], lodSeg(16, 10));
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPod * 1.08, 0],
      [L.rPod * 1.08, 0.018 * S],
      [L.rPod * 0.72, 0.030 * S],
      [0, 0.030 * S]
    ], lodSeg(16, 10)));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.034 * S, 0.006 * S, 1, 2.6));
    const ringGeo = new THREE.TorusGeometry(L.rPod * 1.03, 0.0055 * S, 8, lodSeg(18, 12));
    ringGeo.rotateX(Math.PI / 2);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const podX = sx * (L.rBarrel + L.rPod + 0.012 * S);
      const pod = markNamedPart(makeMesh(`pogo_booster_pod_${tag}`, podGeo, matTrim));
      pod.position.set(podX, bMid, 0);
      slideOffset.add(pod);

      const topCap = makeMesh(`pogo_booster_cap_top_${tag}`, capGeo, matDark);
      topCap.position.set(podX, bMid + podH * 0.46, 0);
      slideOffset.add(topCap);

      const botCap = makeMesh(`pogo_booster_cap_bot_${tag}`, capGeo, matDark);
      botCap.rotation.z = Math.PI;
      botCap.position.set(podX, bMid - podH * 0.46, 0);
      slideOffset.add(botCap);

      const ledRing = makeMesh(`pogo_booster_led_${tag}`, ringGeo, matGlow, false);
      ledRing.position.set(podX, bMid + podH * 0.30, 0);
      slideOffset.add(ledRing);

      for (const cy of [-0.065, 0.065]) {
        const cl = makeMesh(`pogo_booster_clamp_${tag}_${cy > 0 ? 't' : 'b'}`, clampGeo, matDark);
        cl.position.set(sx * (L.rBarrel + 0.016 * S), bMid + cy * S, 0);
        slideOffset.add(cl);
      }

      const hoseGeo = makeTaperedTube([
        [podX, bMid - podH * 0.48, 0],
        [podX * 1.06, bMid - podH * 0.62, -0.018 * S],
        [sx * 0.048 * S, 0.065 * S, -0.022 * S],
        [sx * 0.036 * S, 0.048 * S, 0]
      ], 0.0065 * S, 16, 8, { profile: 'round', capEnds: true });
      const hose = makeMesh(`pogo_booster_hose_${tag}`, hoseGeo, matRubber);
      slideOffset.add(hose);
      hoseGeo.dispose();
    }
    podGeo.dispose(); capGeo.dispose(); clampGeo.dispose(); ringGeo.dispose();
  }

  // 4. Stem Clamp, Sculpted Handlebar & Bounce Counter Pod
  const stemClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.062 * S, 0.072 * S, 0.014 * S, 2, smoothness));
  const stemClamp = markNamedPart(makeMesh('pogo_stem_clamp', stemClampGeo, matDark));
  stemClamp.position.set(0, L.stemTopLocalY, 0);
  slideOffset.add(stemClamp);
  stemClampGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const sBolt = makeMesh(`pogo_stem_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
      sBolt.position.set(sx * 0.022 * S, L.stemTopLocalY + sy * 0.014 * S, 0.036 * S);
      slideOffset.add(sBolt);
    }
  }
  boltGeo.dispose();

  const barPts = [
    [-L.barHalfW, L.stemTopLocalY + 0.016 * S, -0.018 * S],
    [-L.barHalfW * 0.55, L.stemTopLocalY + 0.012 * S, -0.004 * S],
    [0, L.stemTopLocalY + 0.004 * S, 0],
    [L.barHalfW * 0.55, L.stemTopLocalY + 0.012 * S, -0.004 * S],
    [L.barHalfW, L.stemTopLocalY + 0.016 * S, -0.018 * S]
  ];
  const barGeo = makeTaperedTube(barPts, L.rBar, 24, lodSeg(12, 8), { profile: 'round', capEnds: true });
  const barMesh = markNamedPart(makeMesh('pogo_handlebar_tube', barGeo, matSteel));
  slideOffset.add(barMesh);
  barGeo.dispose();

  const gripLen = 0.118 * S;
  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.023 * S, 0],
    [0.026 * S, 0.012 * S],
    [0.022 * S, 0.024 * S],
    [0.025 * S, gripLen * 0.45],
    [0.024 * S, gripLen * 0.78],
    [0.027 * S, gripLen - 0.012 * S],
    [0.022 * S, gripLen],
    [0, gripLen]
  ], lodSeg(16, 10));
  const lockRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.027 * S, 0],
    [0.027 * S, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10)));
  const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.023 * S, 0],
    [0.022 * S, 0.010 * S],
    [0.014 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const gripStart = L.barHalfW - gripLen + 0.006 * S;
    const grip = markNamedPart(makeMesh(`pogo_grip_${tag}`, gripGeo, matGrip));
    grip.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    grip.rotation.y = sx > 0 ? 0.11 : -0.11;
    grip.position.set(sx * gripStart, L.stemTopLocalY + 0.014 * S, -0.007 * S);
    slideOffset.add(grip);

    const lockRing = makeMesh(`pogo_grip_lock_${tag}`, lockRingGeo, matTrim);
    lockRing.rotation.z = grip.rotation.z;
    lockRing.rotation.y = grip.rotation.y;
    lockRing.position.set(sx * (gripStart - 0.009 * S), L.stemTopLocalY + 0.013 * S, -0.005 * S);
    slideOffset.add(lockRing);

    const plug = makeMesh(`pogo_bar_plug_${tag}`, plugGeo, matBody);
    plug.rotation.z = grip.rotation.z;
    plug.rotation.y = grip.rotation.y;
    plug.position.set(sx * (L.barHalfW + 0.004 * S), L.stemTopLocalY + 0.016 * S, -0.018 * S);
    slideOffset.add(plug);
  }
  gripGeo.dispose(); lockRingGeo.dispose(); plugGeo.dispose();

  // Handlebar-Mounted Digital Bounce Counter Pod (top-down & front_34 focal affordance)
  const counterGroup = new THREE.Group();
  counterGroup.name = 'pogo_counter_pod';
  counterGroup.position.set(0, L.stemTopLocalY + 0.040 * S, 0.004 * S);
  counterGroup.rotation.x = -0.22;
  slideOffset.add(counterGroup);

  const bezelGeo = makeRecessedPanel(0.094 * S, 0.032 * S, 0.056 * S, 0.009 * S, 0.010 * S, 0.007 * S, { upAxis: '+y' });
  const bezelMesh = markNamedPart(makeMesh('pogo_counter_bezel', bezelGeo, matDark));
  counterGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenGeo = makeRoundedBox(0.072 * S, 0.008 * S, 0.036 * S, 0.002 * S, 1, 2.8);
  const screenMesh = makeMesh('pogo_counter_screen_plate', screenGeo, matDark, false);
  screenMesh.position.set(0, 0.007 * S, 0);
  counterGroup.add(screenMesh);
  screenGeo.dispose();

  mountSurfaceDecal('pogo_counter_display', screenMesh, matScreenDecal, [0.068 * S, 0.033 * S], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: counterGroup
  });

  const statusLed = makeMesh('pogo_counter_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matGlow, false);
  statusLed.position.set(0.035 * S, 0.016 * S, 0.020 * S);
  counterGroup.add(statusLed);

  // 5. Standard Sockets & Analytical Colliders
  addSocket('grip_l', slideOffset, [L.barHalfW - 0.055 * S, L.stemTopLocalY + 0.015 * S, -0.014 * S], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });
  addSocket('grip_r', slideOffset, [-(L.barHalfW - 0.055 * S), L.stemTopLocalY + 0.015 * S, -0.014 * S], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });
  addSocket('foot_l', slideOffset, [0.114 * S, 0.064 * S, 0], [0, 0, 0], {
    accepts: ['character_foot_ik']
  });
  addSocket('foot_r', slideOffset, [-0.114 * S, 0.064 * S, 0], [0, 0, 0], {
    accepts: ['character_foot_ik']
  });
  addSocket('top_stack', slideOffset, [0, L.stemTopLocalY + 0.062 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('bounce_fx', animGroup, [0, 0.008 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact']
  });

  addAutoCollider([tipMesh, plungerMesh, springMesh, barrelMesh], {
    name: 'col_pogo_shaft',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider([barMesh, stemClamp, counterGroup], {
    name: 'col_pogo_handlebars',
    type: 'box',
    parentNode: slideOffset,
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