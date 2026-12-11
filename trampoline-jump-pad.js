// Asset: trampoline_jump_pad | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'trampoline_jump_pad',
  name: 'Trampoline Jump Pad',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'bounce_launcher', 'customizable_colorway'],
  sceneTags: ['arcade', 'trampoline', 'jump_pad', 'bounce', 'minigame', 'obstacle', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of bounce mat for rider launch alignment, pickups, or status VFX',
    interior_socket: 'Center kinetic core bay beneath the bounce mat for charge VFX',
    slot_1: 'Front entry edge anchor for directional boost arrow or impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_coral',
      options: ['arcade_coral', 'cyber_volt', 'royal_circus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.55,
      max: 0.95,
      step: 0.05
    },
    hasGuardRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bounceState: {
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
      label: 'Arcade Coral Jump Pad',
      values: { colorway: 'arcade_coral', accentColor: '', padRadius: 0.72, hasGuardRails: true, bounceState: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Circus Mini-Pad',
      values: { colorway: 'royal_circus', accentColor: '', padRadius: 0.55, hasGuardRails: false, bounceState: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Volt Mega-Launcher',
      values: { colorway: 'cyber_volt', accentColor: '', padRadius: 0.95, hasGuardRails: true, bounceState: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Pulse Night Pad',
      values: { colorway: 'cyber_volt', accentColor: '#00E5FF', padRadius: 0.75, hasGuardRails: true, bounceState: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Rim Stunt Pad',
      values: { colorway: 'royal_circus', accentColor: '#FF9E2C', padRadius: 0.85, hasGuardRails: false, bounceState: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'spinning_bumper_bar',
    'arcade_boost_gate',
    'checkered_finish_arch',
    'bouncing_hazard_cone'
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
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_coral', 'cyber_volt', 'royal_circus'], 'arcade_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padRadius = clamp(options.padRadius, 0.55, 0.95, 0.72);
  const hasGuardRails = options.hasGuardRails !== undefined ? Boolean(options.hasGuardRails) : true;
  const bounceState = clamp(options.bounceState, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, padRadius, hasGuardRails, bounceState, nightMode, scale: scaleVal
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
    arcade_coral: { rim: '#E84A5F', mat: '#2E3542', steel: '#B8C4D0', dark: '#3A414A', brass: '#D4A24C', guard: '#FF9E2C', glow: '#00E5FF' },
    cyber_volt:   { rim: '#2F6FD6', mat: '#232933', steel: '#A8B6C8', dark: '#2E3440', brass: '#E2B857', guard: '#3B8C5A', glow: '#00E5FF' },
    royal_circus: { rim: '#C93B4B', mat: '#323846', steel: '#C2CCD6', dark: '#463C38', brass: '#E6B84C', guard: '#F2B83B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPad = padRadius * S;
  const rBase = rPad * 1.04;
  const rRimOut = rPad * 1.01;
  const rRimIn = rPad * 0.76;
  const rMat = rPad * 0.785;
  const rSpringRing = rPad * 0.70;
  const rHelix = 0.048 * S;
  const rCore = Math.min(0.14 * S, rPad * 0.22);
  const rGuard = rBase + 0.055 * S;
  const footH = 0.042 * S;
  const baseBotY = footH * 0.62;
  const baseH = 0.145 * S;
  const baseDeckY = baseBotY + baseH;
  const springRestH = 0.175 * S;
  const bounceMaxStroke = 0.20 * S;
  const bounceOffsetY = bounceState * bounceMaxStroke;
  const padRestY = baseDeckY + springRestH;
  const rimH = 0.115 * S;
  const leverRestRotX = (bounceState - 0.5) * 0.85;
  const gaugeDia = 0.095 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rPad, rBase, rRimOut, rRimIn, rMat, rSpringRing, rHelix, rCore, rGuard,
    footH, baseBotY, baseH, baseDeckY, springRestH, bounceMaxStroke, bounceOffsetY,
    padRestY, rimH, leverRestRotX, gaugeDia, smoothness, hasGuardRails
  });

  const matRim = makeMat('mat_pad_rim', 'primary_surface', {
    color: pal.rim, roughness: 0.44, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matBounceMat = makeMat('mat_bounce_surface', 'secondary_trim', {
    color: pal.mat, roughness: 0.80, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_chassis_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_chassis_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGuard = makeMat('mat_guard_rail', 'cloth_accent', {
    color: pal.guard, roughness: 0.42, metalness: 0.06
  });
  const matRubberFoot = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: '#2A2F38', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCoreGlow = makeMat('mat_kinetic_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_rim) matByName.mat_pad_rim.color.set(p.rim);
    if (matByName.mat_bounce_surface) matByName.mat_bounce_surface.color.set(p.mat);
    if (matByName.mat_chassis_steel) matByName.mat_chassis_steel.color.set(p.steel);
    if (matByName.mat_chassis_dark) matByName.mat_chassis_dark.color.set(p.dark);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_guard_rail) matByName.mat_guard_rail.color.set(p.guard);
    if (matByName.mat_kinetic_glow) {
      matByName.mat_kinetic_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kinetic_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_kinetic_glow, gHex, 1.35);
    }
    if (matByName.mat_bounce_chevron_decal) {
      setDayEmissive(matByName.mat_bounce_chevron_decal, gHex, 0.06);
      setNightEmissive(matByName.mat_bounce_chevron_decal, gHex, 0.75);
    }
  });

  const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseBotY],
    [L.rBase * 0.94, L.baseBotY],
    [L.rBase, L.baseBotY + L.baseH * 0.24],
    [L.rBase * 0.985, L.baseBotY + L.baseH * 0.78],
    [L.rBase * 0.91, L.baseDeckY],
    [L.rBase * 0.74, L.baseDeckY],
    [L.rBase * 0.69, L.baseDeckY - 0.022 * S],
    [0, L.baseDeckY - 0.022 * S]
  ], lodSeg(32, 18), null, 34));
  const basePlinth = markNamedPart(makeMesh('trampoline_base_plinth', basePlinthGeo, matDarkMetal));
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const baseTrimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseBotY + L.baseH * 0.42],
    [L.rBase * 1.015, L.baseBotY + L.baseH * 0.42],
    [L.rBase * 1.022, L.baseBotY + L.baseH * 0.56],
    [L.rBase * 1.005, L.baseBotY + L.baseH * 0.66],
    [0, L.baseBotY + L.baseH * 0.66]
  ], lodSeg(32, 18), null, 32));
  const baseTrimRing = makeMesh('trampoline_base_trim_ring', baseTrimRingGeo, matSteel);
  animGroup.add(baseTrimRing);
  baseTrimRingGeo.dispose();

  const footPadGeo = makeRoundedBox(0.16 * S, L.footH, 0.19 * S, 0.014 * S, 2, L.smoothness);
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.048 * S, 0.15 * S, 0.010 * S, 1, L.smoothness));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 6);
  const footAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
  for (let i = 0; i < 4; i++) {
    const ang = footAngles[i];
    const fx = Math.sin(ang) * (L.rBase * 0.94);
    const fz = Math.cos(ang) * (L.rBase * 0.94);
    const foot = makeMesh(`base_foot_${i + 1}`, footPadGeo, matRubberFoot);
    foot.position.set(fx, L.footH * 0.5, fz);
    foot.rotation.y = ang;
    animGroup.add(foot);

    const collar = makeMesh(`base_foot_collar_${i + 1}`, footCollarGeo, matSteel);
    collar.position.set(Math.sin(ang) * (L.rBase * 0.92), L.footH + 0.012 * S, Math.cos(ang) * (L.rBase * 0.92));
    collar.rotation.y = ang;
    animGroup.add(collar);

    const bolt = makeMesh(`base_foot_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.sin(ang) * (L.rBase * 0.96), L.footH + 0.036 * S, Math.cos(ang) * (L.rBase * 0.96));
    animGroup.add(bolt);
  }
  footPadGeo.dispose(); footCollarGeo.dispose(); boltGeo.dispose();

  const coreHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseDeckY - 0.028 * S],
    [L.rCore * 1.48, L.baseDeckY - 0.028 * S],
    [L.rCore * 1.38, L.baseDeckY + 0.036 * S],
    [L.rCore * 1.12, L.baseDeckY + 0.048 * S],
    [L.rCore * 0.98, L.baseDeckY + 0.016 * S],
    [0, L.baseDeckY + 0.016 * S]
  ], lodSeg(18, 12), null, 30));
  const coreHousing = markNamedPart(makeMesh('kinetic_core_housing', coreHousingGeo, matBrass));
  animGroup.add(coreHousing);
  coreHousingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.baseDeckY + 0.068 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.1 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.62, 0)));
  const coreCrystal = markNamedPart(makeMesh('kinetic_core_crystal', coreCrystalGeo, matCoreGlow, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const ctrlBoxW = 0.13 * S;
  const ctrlBoxH = 0.145 * S;
  const ctrlBoxD = 0.18 * S;
  const ctrlBoxX = L.rBase + ctrlBoxW * 0.34;
  const ctrlBoxY = L.baseBotY + ctrlBoxH * 0.54;
  const ctrlBoxGeo = makeRecessedPanel(ctrlBoxW, ctrlBoxH, ctrlBoxD, 0.018 * S, 0.016 * S, 0.010 * S, { upAxis: '+z' });
  const ctrlBox = markNamedPart(makeMesh('tension_control_box', ctrlBoxGeo, matSteel));
  ctrlBox.position.set(ctrlBoxX, ctrlBoxY, 0);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_tension_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#1E242E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 0.8, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E84A5F';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 1.65, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.54, rad * 1.2);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });
  mountSurfaceDecal('tension_gauge_dial', ctrlBox, matGaugeDecal, [L.gaugeDia * 0.86, L.gaugeDia * 0.86], {
    face: '+z',
    shape: 'circle',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [ctrlBoxX + ctrlBoxW * 0.44, ctrlBoxY, 0], {
    role: 'tension_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: bounceState
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [L.leverRestRotX, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.036 * S, 10);
  const leverHub = makeMesh('tension_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverShaft = makeStrutBetween('tension_lever_shaft', [0.012 * S, 0, 0], [0.032 * S, 0.145 * S, 0], [0.011 * S, 0.009 * S], matSteel, {
    embed: 0.010 * S, radialSeg: 8, parent: leverOffset
  });
  markNamedPart(leverShaft);

  const leverKnobGeo = new THREE.SphereGeometry(0.028 * S, 12, 10);
  const leverKnob = makeMesh('tension_lever_knob', leverKnobGeo, matRim);
  leverKnob.position.set(0.032 * S, 0.155 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.095 * S, 0.16 * S, 0.014 * S, 2, L.smoothness));
  const conduitBox = markNamedPart(makeMesh('power_conduit_bumper', conduitGeo, matDarkMetal));
  conduitBox.position.set(-(L.rBase + 0.022 * S), L.baseBotY + L.baseH * 0.52, 0);
  animGroup.add(conduitBox);
  conduitGeo.dispose();

  const conduitCapGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.028 * S, 10);
  const conduitCap = makeMesh('power_conduit_lens', conduitCapGeo, matCoreGlow, false);
  conduitCap.rotation.z = Math.PI * 0.5;
  conduitCap.position.set(-(L.rBase + 0.062 * S), L.baseBotY + L.baseH * 0.52, 0);
  animGroup.add(conduitCap);
  conduitCapGeo.dispose();

  const padBouncePivot = markNamedPart(mountPivotAtLocal('pad_bounce_pivot', animGroup, [0, L.padRestY, 0], {
    role: 'bounce_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-0.05 * S, L.bounceMaxStroke + 0.04 * S] },
    defaultOpenRatio: bounceState
  }));
  const padBounceOffset = makeOffsetGroup(padBouncePivot, 'pad_bounce_offset', [0, 0, 0], [0, L.bounceOffsetY, 0]);

  const springCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rHelix * 1.28, -0.014 * S],
    [L.rHelix * 1.20, 0.024 * S],
    [L.rHelix * 0.86, 0.024 * S],
    [0, 0.010 * S]
  ], lodSeg(12, 8), null, 32));
  const springCount = 6;
  const springYStart = L.baseDeckY + 0.008 * S;
  const springYEnd = L.padRestY + L.bounceOffsetY + 0.012 * S;
  const coilPtsCount = lodSeg(26, 16);
  const coilTurns = 3.5;

  for (let i = 0; i < springCount; i++) {
    const ang = (i / springCount) * Math.PI * 2 + Math.PI / 6;
    const sx = Math.sin(ang) * L.rSpringRing;
    const sz = Math.cos(ang) * L.rSpringRing;

    const botCup = makeMesh(`spring_cup_bot_${i + 1}`, springCupGeo, matSteel);
    botCup.position.set(sx, L.baseDeckY, sz);
    animGroup.add(botCup);

    const topCup = makeMesh(`spring_cup_top_${i + 1}`, springCupGeo, matSteel);
    topCup.position.set(sx, 0.006 * S, sz);
    topCup.rotation.x = Math.PI;
    padBounceOffset.add(topCup);

    const coilPts = [];
    for (let k = 0; k <= coilPtsCount; k++) {
      const t = k / coilPtsCount;
      const theta = t * coilTurns * Math.PI * 2 + ang;
      coilPts.push([
        sx + Math.cos(theta) * L.rHelix,
        springYStart + t * (springYEnd - springYStart),
        sz + Math.sin(theta) * L.rHelix
      ]);
    }
    const springGeo = makeTaperedTube(coilPts, 0.013 * S, lodSeg(28, 16), lodSeg(8, 6), {
      profile: 'round', capEnds: true
    });
    const springMesh = makeMesh(`coil_spring_${i + 1}`, springGeo, matSteel);
    animGroup.add(springMesh);
    springGeo.dispose();
  }
  springCupGeo.dispose();

  for (let g = 0; g < 3; g++) {
    const gAng = (g / 3) * Math.PI * 2;
    const gx = Math.sin(gAng) * (L.rCore * 1.95);
    const gz = Math.cos(gAng) * (L.rCore * 1.95);
    makeStrutBetween(`guide_sleeve_${g + 1}`, [gx, L.baseDeckY - 0.014 * S, gz], [gx, L.baseDeckY + L.springRestH * 0.56, gz], [0.020 * S, 0.018 * S], matDarkMetal, {
      embed: 0.008 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween(`guide_rod_${g + 1}`, [gx, L.baseDeckY + L.springRestH * 0.40, gz], [gx, springYEnd + 0.012 * S, gz], [0.011 * S, 0.011 * S], matBrass, {
      embed: 0.008 * S, radialSeg: 8, parent: animGroup
    });
  }

  const rimCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rRimOut * 0.91, 0],
    [L.rRimOut * 0.985, L.rimH * 0.18],
    [L.rRimOut, L.rimH * 0.50],
    [L.rRimOut * 0.98, L.rimH * 0.84],
    [L.rRimOut * 0.90, L.rimH],
    [L.rRimIn * 1.07, L.rimH],
    [L.rRimIn * 1.005, L.rimH * 0.84],
    [L.rRimIn * 0.98, L.rimH * 0.54],
    [0, L.rimH * 0.54]
  ], lodSeg(36, 20), null, 48);
  const rimCollar = markNamedPart(makeMesh('bounce_rim_collar', rimCollarGeo, matRim));
  padBounceOffset.add(rimCollar);
  rimCollarGeo.dispose();

  const bounceMatGeo = makeLatheProfile([
    [0, L.rimH * 0.54 + 0.008 * S],
    [L.rMat, L.rimH * 0.54 + 0.008 * S],
    [L.rMat, L.rimH * 0.82],
    [L.rMat * 0.95, L.rimH * 0.89],
    [0, L.rimH * 0.89]
  ], lodSeg(32, 18), null, 34);
  const bounceMatMesh = markNamedPart(makeMesh('bounce_elastic_mat', bounceMatGeo, matBounceMat));
  padBounceOffset.add(bounceMatMesh);
  bounceMatGeo.dispose();

  const matChevronDecal = makeCanvasDecal('mat_bounce_chevron_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#252B36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 14;
    ctx2d.setLineDash([28, 18]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    for (const dy of [-58, 22]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy + dy - 64);
      ctx2d.lineTo(cx + 88, cy + dy + 14);
      ctx2d.lineTo(cx + 52, cy + dy + 14);
      ctx2d.lineTo(cx, cy + dy - 30);
      ctx2d.lineTo(cx - 52, cy + dy + 14);
      ctx2d.lineTo(cx - 88, cy + dy + 14);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('JUMP', cx, cy + 128, rad * 1.15);
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.46, metalness: 0.04,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });
  mountSurfaceDecal('bounce_mat_emblem', bounceMatMesh, matChevronDecal, [L.rMat * 1.72, L.rMat * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: padBounceOffset
  });

  const clampW = 0.072 * S;
  const clampH = L.rimH + 0.016 * S;
  const clampD = (L.rRimOut - L.rRimIn) + 0.032 * S;
  const rimClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, clampD, 0.012 * S, 2, L.smoothness));
  const rimStudGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const ledLensGeo = new THREE.CylinderGeometry(0.019 * S, 0.022 * S, 0.018 * S, 10);

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rMid = (L.rRimOut + L.rRimIn) * 0.5;
    const clampMesh = makeMesh(`rim_bumper_clamp_${i + 1}`, rimClampGeo, matSteel);
    clampMesh.position.set(Math.sin(ang) * rMid, L.rimH * 0.52, Math.cos(ang) * rMid);
    clampMesh.rotation.y = ang;
    padBounceOffset.add(clampMesh);

    const studMesh = makeMesh(`rim_clamp_rivet_${i + 1}`, rimStudGeo, matBrass);
    studMesh.position.set(Math.sin(ang) * (rMid + 0.01 * S), L.rimH + 0.014 * S, Math.cos(ang) * (rMid + 0.01 * S));
    padBounceOffset.add(studMesh);

    const ledAng = (i / 6) * Math.PI * 2;
    const ledMesh = makeMesh(`rim_led_lens_${i + 1}`, ledLensGeo, matCoreGlow, false);
    ledMesh.position.set(Math.sin(ledAng) * (L.rRimOut - 0.002 * S), L.rimH * 0.52, Math.cos(ledAng) * (L.rRimOut - 0.002 * S));
    ledMesh.rotation.set(Math.PI * 0.5, 0, -ledAng);
    padBounceOffset.add(ledMesh);
  }
  rimClampGeo.dispose(); rimStudGeo.dispose(); ledLensGeo.dispose();

  if (L.hasGuardRails) {
    const railSpansDeg = [
      [158, 202],
      [28, 62],
      [-62, -28]
    ];
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.088 * S, 0.010 * S, 1, L.smoothness));
    const railPeakY = L.padRestY + 0.055 * S;
    const railBaseY = L.baseBotY + L.baseH * 0.54;

    for (let r = 0; r < railSpansDeg.length; r++) {
      const a0 = railSpansDeg[r][0] * Math.PI / 180;
      const a1 = railSpansDeg[r][1] * Math.PI / 180;
      const pts = [];
      pts.push([Math.sin(a0) * (L.rBase * 0.92), railBaseY, Math.cos(a0) * (L.rBase * 0.92)]);
      pts.push([Math.sin(a0) * L.rGuard, railBaseY + 0.02 * S, Math.cos(a0) * L.rGuard]);
      const arcSteps = 7;
      for (let k = 0; k <= arcSteps; k++) {
        const u = k / arcSteps;
        const a = a0 + (a1 - a0) * u;
        const lift = Math.sin(u * Math.PI) * 0.032 * S;
        pts.push([Math.sin(a) * L.rGuard, railPeakY + lift, Math.cos(a) * L.rGuard]);
      }
      pts.push([Math.sin(a1) * L.rGuard, railBaseY + 0.02 * S, Math.cos(a1) * L.rGuard]);
      pts.push([Math.sin(a1) * (L.rBase * 0.92), railBaseY, Math.cos(a1) * (L.rBase * 0.92)]);

      const railGeo = makeTaperedTube(pts, 0.024 * S, lodSeg(22, 14), lodSeg(10, 6), {
        profile: 'round', capEnds: true
      });
      const railMesh = markNamedPart(makeMesh(`perimeter_guard_rail_${r + 1}`, railGeo, matGuard));
      animGroup.add(railMesh);
      railGeo.dispose();

      for (const [endIdx, aEnd] of [[1, a0], [2, a1]]) {
        const flange = makeMesh(`guard_rail_flange_${r + 1}_${endIdx}`, flangeGeo, matSteel);
        flange.position.set(Math.sin(aEnd) * (L.rBase * 0.98), railBaseY, Math.cos(aEnd) * (L.rBase * 0.98));
        flange.rotation.y = aEnd;
        animGroup.add(flange);
      }
    }
    flangeGeo.dispose();
  }

  addSocket('top_stack', padBounceOffset, [0, L.rimH * 0.90, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.baseDeckY + 0.07 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.baseDeckY + 0.02 * S, L.rBase + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider([basePlinth, baseTrimRing], {
    name: 'col_trampoline_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([rimCollar, bounceMatMesh], {
    name: 'col_bounce_pad',
    type: 'box',
    parentNode: padBounceOffset,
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