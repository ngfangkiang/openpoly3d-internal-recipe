// Asset: spring_stick | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized Vinyl-Chibi Pogo Spring Stick with Prismatic Compression Shaft, Dynamic Coil & Turbo Boost Lever

export const meta = {
  id: 'spring_stick',
  name: 'Stylized Spring Stick',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bounce_spring', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['casual', 'minigame', 'pogo', 'spring', 'toy', 'arcade', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of steering stem crown for small mascots, flags, or status VFX',
    slot_1: 'Left footrest pad anchor for rider foot placement or prop attachment',
    slot_2: 'Right footrest pad anchor for rider foot placement or prop attachment',
    interior_socket: 'Base bounce-tip ground impact anchor for shockwave or dust VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_red',
      options: ['arcade_red', 'cyber_mint', 'sunburst_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stickHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.90,
      max: 1.35,
      step: 0.05
    },
    hasTurboBoosters: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    compressAmount: {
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
      label: 'Arcade Turbo Pogo',
      values: { colorway: 'arcade_red', accentColor: '', stickHeight: 1.12, hasTurboBoosters: true, compressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Classic Junior Stick',
      values: { colorway: 'sunburst_gold', accentColor: '', stickHeight: 0.90, hasTurboBoosters: false, compressAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Pro Stunt Jumper',
      values: { colorway: 'arcade_red', accentColor: '', stickHeight: 1.35, hasTurboBoosters: true, compressAmount: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Charged Bounce',
      values: { colorway: 'cyber_mint', accentColor: '#00E5FF', stickHeight: 1.15, hasTurboBoosters: true, compressAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Sport Stick',
      values: { colorway: 'sunburst_gold', accentColor: '#FF9E2C', stickHeight: 1.05, hasTurboBoosters: false, compressAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcade_bounce_pad',
    'candy_hurdle_gate',
    'party_bumper_post',
    'turbo_boost_ring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_red', 'cyber_mint', 'sunburst_gold'], 'arcade_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stickHeight = clamp(options.stickHeight, 0.90, 1.35, 1.12);
  const hasTurboBoosters = options.hasTurboBoosters !== undefined ? Boolean(options.hasTurboBoosters) : true;
  const compressAmount = clamp(options.compressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stickHeight, hasTurboBoosters, compressAmount, nightMode, scale: scaleVal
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
    arcade_red:    { body: '#D93B48', rubber: '#2E333B', chrome: '#C6D2DE', darkMetal: '#3E4652', brass: '#E2B24E', glow: '#FF9E2C' },
    cyber_mint:    { body: '#2CA89A', rubber: '#262C36', chrome: '#C4D4E0', darkMetal: '#36404E', brass: '#D9B45A', glow: '#00E5FF' },
    sunburst_gold: { body: '#E59A2B', rubber: '#33363E', chrome: '#CAD4DE', darkMetal: '#464C58', brass: '#F0C65B', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = stickHeight * S;
  const tipH = 0.088 * S;
  const rTip = 0.044 * S;
  const rPlunger = 0.022 * S;
  const lowerCupY = 0.145 * S;
  const coilRestH = 0.255 * S;
  const maxStroke = 0.115 * S;
  const compressDrop = compressAmount * maxStroke;
  const upperCupY = lowerCupY + coilRestH;
  const activeUpperCupY = upperCupY - compressDrop;
  const rCoil = 0.047 * S;
  const rCoilWire = 0.0115 * S;
  const rCup = 0.062 * S;
  const yokeLocalY = 0.048 * S;
  const yokeW = 0.24 * S;
  const yokeH = 0.052 * S;
  const yokeD = 0.095 * S;
  const footPegW = 0.105 * S;
  const footPegCenterX = yokeW * 0.5 + footPegW * 0.36;
  const barrelH = Math.max(0.36 * S, totalH - upperCupY - 0.11 * S);
  const stemTopLocalY = barrelH + 0.042 * S;
  const barHalfW = 0.235 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, tipH, rTip, rPlunger, lowerCupY, coilRestH, maxStroke, compressDrop,
    upperCupY, activeUpperCupY, rCoil, rCoilWire, rCup,
    yokeLocalY, yokeW, yokeH, yokeD, footPegW, footPegCenterX,
    barrelH, stemTopLocalY, barHalfW, smoothness
  });

  const matBody = makeMat('mat_stick_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06
  });
  const matRubber = makeMat('mat_stick_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_stick_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_stick_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_stick_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_stick_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stick_body) matByName.mat_stick_body.color.set(p.body);
    if (matByName.mat_stick_rubber) matByName.mat_stick_rubber.color.set(p.rubber);
    if (matByName.mat_stick_chrome) matByName.mat_stick_chrome.color.set(p.chrome);
    if (matByName.mat_stick_dark_metal) matByName.mat_stick_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_stick_brass) matByName.mat_stick_brass.color.set(p.brass);
    if (matByName.mat_stick_glow) {
      matByName.mat_stick_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stick_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_stick_glow, gHex, 1.45);
    }
  });

  // 1. Stationary Lower Bounce Tip, Plunger Shaft & Spring Cup
  const tipGeo = makeLatheProfile([
    [0, 0],
    [L.rTip * 0.68, 0],
    [L.rTip * 0.96, L.tipH * 0.18],
    [L.rTip * 1.02, L.tipH * 0.42],
    [L.rTip * 0.86, L.tipH * 0.78],
    [L.rTip * 0.66, L.tipH],
    [0, L.tipH]
  ], 18);
  const tipMesh = markNamedPart(makeMesh('spring_rubber_tip', tipGeo, matRubber));
  animGroup.add(tipMesh);
  tipGeo.dispose();

  const tipCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.tipH * 0.82],
    [L.rTip * 0.76, L.tipH * 0.82],
    [L.rTip * 0.80, L.tipH * 1.05],
    [L.rTip * 0.64, L.tipH * 1.18],
    [0, L.tipH * 1.18]
  ], 16));
  const tipCollar = makeMesh('spring_tip_collar', tipCollarGeo, matDarkMetal);
  animGroup.add(tipCollar);
  tipCollarGeo.dispose();

  const plungerTopY = L.upperCupY + 0.16 * S;
  const plungerGeo = makeLatheProfile([
    [0, L.tipH * 0.65],
    [L.rPlunger, L.tipH * 0.65],
    [L.rPlunger, plungerTopY],
    [0, plungerTopY]
  ], 14);
  const plungerMesh = markNamedPart(makeMesh('spring_lower_rod', plungerGeo, matChrome));
  animGroup.add(plungerMesh);
  plungerGeo.dispose();

  const bumpStopGeo = makeLatheProfile([
    [0, L.lowerCupY + 0.012 * S],
    [L.rPlunger * 1.48, L.lowerCupY + 0.012 * S],
    [L.rPlunger * 1.56, L.lowerCupY + 0.042 * S],
    [L.rPlunger * 1.38, L.lowerCupY + 0.072 * S],
    [L.rPlunger * 1.50, L.lowerCupY + 0.102 * S],
    [L.rPlunger * 1.25, L.lowerCupY + 0.125 * S],
    [0, L.lowerCupY + 0.125 * S]
  ], 14);
  const bumpStop = makeMesh('spring_bump_stop', bumpStopGeo, matRubber);
  animGroup.add(bumpStop);
  bumpStopGeo.dispose();

  const lowerCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lowerCupY - 0.022 * S],
    [L.rPlunger * 1.45, L.lowerCupY - 0.022 * S],
    [L.rCup, L.lowerCupY - 0.004 * S],
    [L.rCup * 1.02, L.lowerCupY + 0.020 * S],
    [L.rCup * 0.86, L.lowerCupY + 0.024 * S],
    [0, L.lowerCupY + 0.014 * S]
  ], 18));
  const lowerCup = markNamedPart(makeMesh('spring_lower_cup', lowerCupGeo, matDarkMetal));
  animGroup.add(lowerCup);
  lowerCupGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let ri = 0; ri < 4; ri++) {
    const ang = (ri * Math.PI) / 2 + Math.PI / 4;
    const rv = makeMesh(`spring_lower_rivet_${ri + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * (L.rCup * 0.94), L.lowerCupY + 0.006 * S, Math.sin(ang) * (L.rCup * 0.94));
    animGroup.add(rv);
  }

  // Dynamic Helical Coil Spring (bridges stationary lower cup and active upper cup)
  const coilPts = [];
  const coilSamples = 64;
  const coilTurns = 6.25;
  const coilY0 = L.lowerCupY + 0.014 * S;
  const coilY1 = L.activeUpperCupY - 0.012 * S;
  for (let ci = 0; ci <= coilSamples; ci++) {
    const t = ci / coilSamples;
    const theta = t * coilTurns * Math.PI * 2;
    coilPts.push([
      Math.cos(theta) * L.rCoil,
      coilY0 + (coilY1 - coilY0) * t,
      Math.sin(theta) * L.rCoil
    ]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.rCoilWire, 64, 10, { profile: 'round', capEnds: true });
  const coilMesh = markNamedPart(makeMesh('spring_coil_helix', coilGeo, matChrome));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // 2. Prismatic Slide Upper Frame Assembly
  const pistonSlidePivot = markNamedPart(mountPivotAtLocal('piston_slide_pivot', animGroup, [0, L.upperCupY, 0], {
    role: 'spring_compression',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.maxStroke, 0] },
    defaultOpenRatio: compressAmount
  }));
  const pistonSlideOffset = makeOffsetGroup(pistonSlidePivot, 'piston_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -L.compressDrop, 0]
  });

  const upperCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [L.rCup * 0.88, -0.022 * S],
    [L.rCup * 1.04, -0.016 * S],
    [L.rCup * 1.02, 0.014 * S],
    [L.rCup * 0.78, 0.028 * S],
    [0, 0.028 * S]
  ], 18));
  const upperCup = markNamedPart(makeMesh('spring_upper_cup', upperCupGeo, matDarkMetal));
  pistonSlideOffset.add(upperCup);
  upperCupGeo.dispose();

  // Footrest Cross-Yoke, Sculpted Pegs, Rubber Treads & Support Struts
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.014 * S, 2, L.smoothness));
  const yokeMesh = markNamedPart(makeMesh('spring_foot_yoke', yokeGeo, matDarkMetal));
  yokeMesh.position.set(0, L.yokeLocalY, 0);
  pistonSlideOffset.add(yokeMesh);
  yokeGeo.dispose();

  const pegProfile = [
    [-L.footPegW * 0.5, -0.044 * S],
    [L.footPegW * 0.5, -0.036 * S],
    [L.footPegW * 0.5, 0.036 * S],
    [-L.footPegW * 0.5, 0.044 * S]
  ];
  const pegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pegProfile, 0.026 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const padGeo = makeRoundedBox(L.footPegW * 0.86, 0.014 * S, 0.072 * S, 0.005 * S, 1, 2.4);
  const ribGeo = makeRoundedBox(L.footPegW * 0.76, 0.007 * S, 0.012 * S, 0.0025 * S, 1, 2.2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const peg = markNamedPart(makeMesh(`spring_footpeg_${tag}`, pegGeo, matBody));
    peg.position.set(sx * L.footPegCenterX, L.yokeLocalY + 0.002 * S, 0);
    if (sx < 0) peg.rotation.y = Math.PI;
    pistonSlideOffset.add(peg);

    const pad = makeMesh(`spring_footpad_${tag}`, padGeo, matRubber);
    pad.position.set(sx * L.footPegCenterX, L.yokeLocalY + 0.020 * S, 0);
    pistonSlideOffset.add(pad);

    for (const [rIdx, rz] of [[1, -0.018 * S], [2, 0.018 * S]]) {
      const rib = makeMesh(`spring_footrib_${tag}_${rIdx}`, ribGeo, matBrass);
      rib.position.set(sx * L.footPegCenterX, L.yokeLocalY + 0.028 * S, rz);
      pistonSlideOffset.add(rib);
    }

    makeStrutBetween(
      `spring_foot_strut_${tag}`,
      [sx * (L.footPegCenterX + 0.015 * S), L.yokeLocalY - 0.008 * S, 0],
      [sx * 0.034 * S, L.yokeLocalY + 0.145 * S, 0],
      [0.011 * S, 0.010 * S],
      matDarkMetal,
      { embed: 0.014 * S, radialSeg: 10, parent: pistonSlideOffset }
    );
  }
  pegGeo.dispose(); padGeo.dispose(); ribGeo.dispose();

  // Main Sculpted Barrel Housing + Accent Glow Ring + Front Decal + Rear Spine
  const barrelGeo = makeLatheProfile([
    [0, 0.018 * S],
    [0.050 * S, 0.018 * S],
    [0.052 * S, L.barrelH * 0.18],
    [0.047 * S, L.barrelH * 0.56],
    [0.042 * S, L.barrelH * 0.88],
    [0.048 * S, L.barrelH * 0.96],
    [0.044 * S, L.barrelH],
    [0, L.barrelH]
  ], 20);
  const barrelMesh = markNamedPart(makeMesh('spring_main_barrel', barrelGeo, matBody));
  pistonSlideOffset.add(barrelMesh);
  barrelGeo.dispose();

  const statusRingGeo = makeLatheProfile([
    [0, L.barrelH * 0.78],
    [0.048 * S, L.barrelH * 0.78],
    [0.051 * S, L.barrelH * 0.81],
    [0.051 * S, L.barrelH * 0.85],
    [0.048 * S, L.barrelH * 0.88],
    [0, L.barrelH * 0.88]
  ], 20);
  const statusRing = markNamedPart(makeMesh('spring_status_ring', statusRingGeo, matGlow, false));
  pistonSlideOffset.add(statusRing);
  statusRingGeo.dispose();

  const frontBadgeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.072 * S, 0.145 * S, 0.024 * S, 0.009 * S, 0.007 * S, 0.005 * S, { upAxis: '+z' }
  ));
  const frontBadge = markNamedPart(makeMesh('spring_front_badge', frontBadgeGeo, matDarkMetal));
  frontBadge.position.set(0, L.barrelH * 0.52, 0.042 * S);
  pistonSlideOffset.add(frontBadge);
  frontBadgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_spring_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B24E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.56, h * 0.16);
    ctx2d.lineTo(w * 0.28, h * 0.52);
    ctx2d.lineTo(w * 0.48, h * 0.52);
    ctx2d.lineTo(w * 0.42, h * 0.82);
    ctx2d.lineTo(w * 0.74, h * 0.44);
    ctx2d.lineTo(w * 0.54, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BOUNCE', w * 0.5, h * 0.92, w - 28);
  }, { width: 128, height: 256, roughness: 0.30, metalness: 0.20, transparent: false });

  mountSurfaceDecal('spring_front_decal', frontBadge, matBadgeDecal, [0.052 * S, 0.122 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.005 * S,
    surfaceOffset: 0.003 * S,
    parent: pistonSlideOffset
  });

  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.barrelH * 0.54, 0.026 * S, 0.008 * S, 1, 2.4));
  const rearSpine = makeMesh('spring_rear_spine', rearSpineGeo, matDarkMetal);
  rearSpine.position.set(0, L.barrelH * 0.48, -0.044 * S);
  pistonSlideOffset.add(rearSpine);
  rearSpineGeo.dispose();

  for (const [bIdx, byFrac] of [[1, 0.30], [2, 0.48], [3, 0.66]]) {
    const bolt = makeMesh(`spring_rear_bolt_${bIdx}`, rivetGeo, matBrass);
    bolt.position.set(0, L.barrelH * byFrac, -0.058 * S);
    pistonSlideOffset.add(bolt);
  }

  // Conditional Structure Knob: Twin Turbo Boost Canisters + Rear Stabilizer Fin
  if (hasTurboBoosters) {
    const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.075 * S],
      [0.024 * S, -0.072 * S],
      [0.030 * S, -0.050 * S],
      [0.030 * S, 0.052 * S],
      [0.022 * S, 0.074 * S],
      [0, 0.078 * S]
    ], 16));
    const coreCapGeo = makeLatheProfile([
      [0, 0.064 * S],
      [0.017 * S, 0.064 * S],
      [0.015 * S, 0.084 * S],
      [0, 0.086 * S]
    ], 12);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const podX = sx * 0.076 * S;
      const podY = L.barrelH * 0.50;
      const podZ = -0.012 * S;

      const pod = markNamedPart(makeMesh(`spring_booster_${tag}`, podGeo, matChrome));
      pod.position.set(podX, podY, podZ);
      pistonSlideOffset.add(pod);

      const coreCap = makeMesh(`spring_booster_core_${tag}`, coreCapGeo, matGlow, false);
      coreCap.position.set(podX, podY, podZ);
      pistonSlideOffset.add(coreCap);

      for (const [cIdx, cyOff] of [[1, -0.032 * S], [2, 0.032 * S]]) {
        makeStrutBetween(
          `spring_booster_clamp_${tag}_${cIdx}`,
          [sx * 0.036 * S, podY + cyOff, podZ * 0.5],
          [podX, podY + cyOff, podZ],
          0.010 * S,
          matDarkMetal,
          { embed: 0.012 * S, radialSeg: 8, parent: pistonSlideOffset }
        );
      }
    }
    podGeo.dispose(); coreCapGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -0.065 * S],
      [-0.062 * S, -0.042 * S],
      [-0.048 * S, 0.055 * S],
      [0, 0.075 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const rearFin = markNamedPart(makeMesh('spring_rear_fin', finGeo, matBody));
    rearFin.position.set(0, L.barrelH * 0.52, -0.052 * S);
    pistonSlideOffset.add(rearFin);
    finGeo.dispose();
  }

  // 3. T-Bar Steering Stem Crown, Ergonomic Handlebar & Ribbed Grips
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.064 * S, 0.078 * S, 0.015 * S, 2, L.smoothness));
  const crownMesh = markNamedPart(makeMesh('spring_stem_crown', crownGeo, matDarkMetal));
  crownMesh.position.set(0, L.stemTopLocalY - 0.014 * S, 0);
  pistonSlideOffset.add(crownMesh);
  crownGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`spring_crown_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      cb.position.set(sx * 0.036 * S, L.stemTopLocalY + 0.018 * S, sz * 0.020 * S);
      pistonSlideOffset.add(cb);
    }
  }
  rivetGeo.dispose();

  const barPts = [
    [-L.barHalfW, L.stemTopLocalY + 0.014 * S, -0.026 * S],
    [-L.barHalfW * 0.52, L.stemTopLocalY + 0.008 * S, -0.006 * S],
    [0, L.stemTopLocalY - 0.004 * S, 0],
    [L.barHalfW * 0.52, L.stemTopLocalY + 0.008 * S, -0.006 * S],
    [L.barHalfW, L.stemTopLocalY + 0.014 * S, -0.026 * S]
  ];
  const barGeo = makeTaperedTube(barPts, 0.018 * S, 24, 12, { profile: 'round', capEnds: true });
  const barMesh = markNamedPart(makeMesh('spring_handlebar_bar', barGeo, matChrome));
  pistonSlideOffset.add(barMesh);
  barGeo.dispose();

  const gripLen = 0.118 * S;
  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.031 * S, 0.012 * S],
    [0.024 * S, 0.018 * S],
    [0.027 * S, gripLen * 0.48],
    [0.025 * S, gripLen * 0.88],
    [0.029 * S, gripLen],
    [0, gripLen]
  ], 16);
  const barEndGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, 0.014 * S],
    [0.014 * S, 0.022 * S],
    [0, 0.024 * S]
  ], 14));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const grip = markNamedPart(makeMesh(`spring_grip_${tag}`, gripGeo, matRubber));
    grip.rotation.z = -sx * Math.PI * 0.5;
    grip.rotation.y = sx * 0.12;
    grip.position.set(sx * (L.barHalfW - gripLen + 0.012 * S), L.stemTopLocalY + 0.012 * S, -0.014 * S);
    pistonSlideOffset.add(grip);

    const barEnd = makeMesh(`spring_barend_${tag}`, barEndGeo, matBrass);
    barEnd.rotation.z = -sx * Math.PI * 0.5;
    barEnd.rotation.y = sx * 0.12;
    barEnd.position.set(sx * (L.barHalfW + 0.008 * S), L.stemTopLocalY + 0.014 * S, -0.026 * S);
    pistonSlideOffset.add(barEnd);
  }
  gripGeo.dispose(); barEndGeo.dispose();

  // 4. Articulated Turbo Boost Trigger Lever (`lever_pivot` for `hinge_mechanism`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', pistonSlideOffset, [0, L.stemTopLocalY - 0.014 * S, 0.036 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 10] },
    defaultOpenRatio: compressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [-compressAmount * 0.45, 0, 0]
  });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const leverArm = markNamedPart(makeMesh('spring_boost_lever', leverArmGeo, matBrass));
  leverArm.position.set(0, 0.030 * S, 0.010 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const leverKnob = makeMesh('spring_boost_gem', leverKnobGeo, matGlow, false);
  leverKnob.position.set(0, 0.066 * S, 0.014 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', pistonSlideOffset, [0, L.stemTopLocalY + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', pistonSlideOffset, [L.footPegCenterX, L.yokeLocalY + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['character_foot_ik', 'prop_small']
  });
  addSocket('slot_2', pistonSlideOffset, [-L.footPegCenterX, L.yokeLocalY + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['character_foot_ik', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, 0.012 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_spring_shaft',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pistonSlideOffset, {
    name: 'col_spring_upper',
    type: 'box',
    parentNode: pistonSlideOffset,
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