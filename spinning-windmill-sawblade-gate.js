// Asset: spinning_windmill_sawblade_gate | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'spinning_windmill_sawblade_gate',
  name: 'Spinning Windmill Sawblade Obstacle Gate',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'spinning_obstacle', 'hazard_gate', 'customizable_colorway'],
  sceneTags: ['obstacle', 'minigame', 'windmill', 'sawblade', 'gate', 'trap', 'spinning', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of the spinning windmill hub for spark, speed-ring, or status VFX',
    top_stack: 'Top center of the overhead gantry beam for mounting flags, scoreboards, or props',
    port_a: 'Rear power conduit coupling on the control box for attaching industrial cables or pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_hazard',
      options: ['arcade_hazard', 'candy_carnival', 'iron_foundry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 4.0,
      step: 0.2
    },
    bladeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasOverheadSign: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Arcade Hazard Gate',
      values: { colorway: 'arcade_hazard', accentColor: '', gateWidth: 3.2, bladeCount: 4, hasOverheadSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Blade Carnival',
      values: { colorway: 'candy_carnival', accentColor: '', gateWidth: 2.6, bladeCount: 3, hasOverheadSign: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand 6-Blade Foundry',
      values: { colorway: 'iron_foundry', accentColor: '', gateWidth: 4.0, bladeCount: 6, hasOverheadSign: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Neon Gate',
      values: { colorway: 'arcade_hazard', accentColor: '#00E5FF', gateWidth: 3.4, bladeCount: 4, hasOverheadSign: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide 5-Blade Open Arch',
      values: { colorway: 'candy_carnival', accentColor: '#FF3B6B', gateWidth: 3.6, bladeCount: 5, hasOverheadSign: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'bouncy_bumper_pad',
    'swinging_pendulum_hammer',
    'rotating_sweeper_bar',
    'finish_line_checkered_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_hazard', 'candy_carnival', 'iron_foundry'], 'arcade_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateWidth = clamp(options.gateWidth, 2.6, 4.0, 3.2);
  const bladeCount = clampInt(options.bladeCount, 3, 6, 4);
  const hasOverheadSign = options.hasOverheadSign !== undefined ? Boolean(options.hasOverheadSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, gateWidth, bladeCount, hasOverheadSign, nightMode, scale: scaleVal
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
    arcade_hazard:  { primary: '#F4B83A', trim: '#3D4654', steel: '#C8D4E0', accent: '#D93848', rubber: '#2A2F38', brass: '#D4A24C', glow: '#FF9E2C' },
    candy_carnival: { primary: '#38B2AC', trim: '#EFE9DE', steel: '#CFD9E3', accent: '#FF5C77', rubber: '#3B314A', brass: '#E6B84C', glow: '#FF3B6B' },
    iron_foundry:   { primary: '#56606E', trim: '#9E7340', steel: '#B8C4D0', accent: '#E66B2C', rubber: '#2C313A', brass: '#C79248', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pillarSpan = gateWidth * S;
  const halfSpan = pillarSpan * 0.5;
  const pillarW = 0.36 * S;
  const pillarD = 0.38 * S;
  const plinthW = 0.58 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.68 * S;
  const thresholdH = 0.055 * S;
  const clearHalfW = (pillarSpan - pillarW) * 0.5;
  const armLen = clearHalfW * 0.56;
  const rSaw = clearHalfW * 0.24;
  const sweepR = armLen + rSaw;
  const hubY = Math.max(1.42 * S, sweepR + thresholdH + 0.26 * S);
  const beamH = 0.32 * S;
  const beamD = 0.42 * S;
  const archY = hubY + sweepR + 0.24 * S + beamH * 0.5;
  const pillarH = archY - plinthH - beamH * 0.42;
  const rotorZ = 0.22 * S;
  const rHub = 0.24 * S;
  const rMotor = 0.23 * S;
  const rGear = 0.19 * S;
  const rBeacon = 0.095 * S;
  const signW = Math.min(pillarSpan * 0.72, 2.25 * S);
  const signH = 0.48 * S;
  const signY = archY + beamH * 0.5 + 0.38 * S;

  const L = strictLayout({
    S, pillarSpan, halfSpan, pillarW, pillarD, plinthW, plinthH, plinthD,
    thresholdH, clearHalfW, armLen, rSaw, sweepR, hubY, beamH, beamD, archY,
    pillarH, rotorZ, rHub, rMotor, rGear, rBeacon, signW, signH, signY,
    bladeCount, hasOverheadSign
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matPrimary = makeMat('mat_gate_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_gate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.16, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_gate_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.42, metalness: 0.06
  });
  const matRubber = makeMat('mat_gate_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_gate_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_primary) matByName.mat_gate_primary.color.set(p.primary);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_steel) matByName.mat_gate_steel.color.set(p.steel);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_accent) matByName.mat_gate_accent.color.set(p.accent);
    if (matByName.mat_gate_rubber) matByName.mat_gate_rubber.color.set(p.rubber);
    if (matByName.mat_gate_emissive) {
      matByName.mat_gate_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_gate_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_gate_emissive, gHex, 1.55);
    }
  });

  const buildSawPoints = (teeth, outerR, innerR) => {
    const pts = [];
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      const aTip = a0 + step * 0.22;
      const aRoot = a0 + step * 0.62;
      pts.push([Math.cos(a0) * innerR, Math.sin(a0) * innerR]);
      pts.push([Math.cos(aTip) * outerR, Math.sin(aTip) * outerR]);
      pts.push([Math.cos(aRoot) * (innerR * 0.94), Math.sin(aRoot) * (innerR * 0.94)]);
    }
    return pts;
  };

  // --- 1. Grounded Threshold & Twin Gate Pillars ---
  const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarSpan - L.plinthW * 0.55, L.thresholdH, L.plinthD * 0.62, 0.014 * S, { segments: 2, smoothness: smooth }));
  const thresholdMesh = markNamedPart(makeMesh('gate_threshold', thresholdGeo, matRubber));
  thresholdMesh.position.set(0, L.thresholdH * 0.5, 0);
  animGroup.add(thresholdMesh);
  thresholdGeo.dispose();

  const matFloorHazard = makeCanvasDecal('mat_floor_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F4B83A';
    const stripeW = 44;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - h * 0.75, h);
      ctx2d.lineTo(x - h * 0.75, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#181B20';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
  }, { width: 512, height: 128, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('gate_floor_hazard_strip', thresholdMesh, matFloorHazard, [(L.pillarSpan - L.plinthW * 0.75) * 0.92, L.plinthD * 0.44], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, { segments: 2, smoothness: smooth, taper: 0.92 }));
  const bumperGeo = makeRoundedBox(L.plinthW + 0.04 * S, 0.065 * S, L.plinthD + 0.04 * S, 0.018 * S, { segments: 2, smoothness: smooth });
  const pillarGeo = makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.036 * S, { segments: 2, smoothness: smooth, taper: 0.90 });
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.055 * S, 0.095 * S, L.pillarD + 0.055 * S, 0.018 * S, { segments: 2, smoothness: smooth }));
  const boltGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.028 * S, 6);
  const recessSideGeo = makeRecessedPanel(0.06 * S, L.pillarH * 0.64, L.pillarD * 0.56, 0.035 * S, 0.032 * S, 0.010 * S, { face: '+x' });
  const recessSideGeoL = makeRecessedPanel(0.06 * S, L.pillarH * 0.64, L.pillarD * 0.56, 0.035 * S, 0.032 * S, 0.010 * S, { face: '-x' });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.halfSpan;

    const bumper = makeMesh(`gate_bumper_${tag}`, bumperGeo, matRubber);
    bumper.position.set(px, 0.0325 * S, 0);
    animGroup.add(bumper);

    const plinth = markNamedPart(makeMesh(`gate_plinth_${tag}`, plinthGeo, matTrim));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pillar = markNamedPart(makeMesh(`gate_pillar_${tag}`, pillarGeo, matPrimary));
    pillar.position.set(px, L.plinthH + L.pillarH * 0.5 - 0.02 * S, 0);
    animGroup.add(pillar);

    const baseCollar = makeMesh(`gate_collar_bot_${tag}`, collarGeo, matBrass);
    baseCollar.position.set(px, L.plinthH + 0.04 * S, 0);
    animGroup.add(baseCollar);

    const topCollar = makeMesh(`gate_collar_top_${tag}`, collarGeo, matTrim);
    topCollar.position.set(px, L.archY - L.beamH * 0.52, 0);
    animGroup.add(topCollar);

    const outerRecess = makeMesh(`gate_pillar_recess_${tag}`, sx > 0 ? recessSideGeo : recessSideGeoL, matTrim);
    outerRecess.position.set(px + sx * (L.pillarW * 0.48), L.plinthH + L.pillarH * 0.5, 0);
    animGroup.add(outerRecess);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`plinth_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matSteel);
        bolt.position.set(px + bx * (L.plinthW * 0.38), L.plinthH + 0.008 * S, bz * (L.plinthD * 0.38));
        animGroup.add(bolt);
      }
    }

    makeStrutBetween(
      `gate_gusset_${tag}`,
      [px - sx * (L.pillarW * 0.35), L.archY - 0.56 * S, 0],
      [px - sx * (L.pillarW * 0.35 + 0.42 * S), L.archY - L.beamH * 0.25, 0],
      [0.048 * S, 0.048 * S],
      matTrim,
      { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
    );
  }
  plinthGeo.dispose(); bumperGeo.dispose(); pillarGeo.dispose(); collarGeo.dispose();
  boltGeo.dispose(); recessSideGeo.dispose(); recessSideGeoL.dispose();

  // --- 2. Overhead Crossbar, Drop Pylon & Rear Gearbox ---
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarSpan + L.pillarW + 0.28 * S, L.beamH, L.beamD, 0.038 * S, { segments: 2, smoothness: smooth }));
  const crossbar = markNamedPart(makeMesh('gate_crossbar', beamGeo, matTrim));
  crossbar.position.set(0, L.archY, 0);
  animGroup.add(crossbar);
  beamGeo.dispose();

  const beamCapGeo = makeRoundedBox(L.pillarSpan + L.pillarW + 0.12 * S, 0.055 * S, L.beamD + 0.04 * S, 0.014 * S, { segments: 2, smoothness: smooth });
  const beamCap = makeMesh('gate_crossbar_cap', beamCapGeo, matPrimary);
  beamCap.position.set(0, L.archY + L.beamH * 0.5 + 0.012 * S, 0);
  animGroup.add(beamCap);
  beamCapGeo.dispose();

  const pylonH = L.archY - L.hubY + 0.14 * S;
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, pylonH, 0.24 * S, 0.028 * S, { segments: 2, smoothness: smooth, taper: 1.12 }));
  const hubPylon = markNamedPart(makeMesh('hub_support_pylon', pylonGeo, matTrim));
  hubPylon.position.set(0, L.hubY + pylonH * 0.5 - 0.10 * S, -0.08 * S);
  animGroup.add(hubPylon);
  pylonGeo.dispose();

  // Rear motor housing & cooling fins (back-3/4 visual richness)
  const motorGeo = makeLatheProfile([
    [0, -0.26 * S],
    [L.rMotor * 0.72, -0.26 * S],
    [L.rMotor * 0.94, -0.20 * S],
    [L.rMotor, -0.14 * S],
    [L.rMotor, 0.16 * S],
    [L.rMotor * 0.88, 0.22 * S],
    [0, 0.22 * S]
  ], 16);
  const rearMotor = markNamedPart(makeMesh('rear_drive_motor', motorGeo, matTrim));
  rearMotor.rotation.x = Math.PI * 0.5;
  rearMotor.position.set(0, L.hubY, -0.22 * S);
  animGroup.add(rearMotor);
  motorGeo.dispose();

  const finGeo = makeRoundedBox(L.rMotor * 2.16, 0.024 * S, 0.24 * S, 0.006 * S, { segments: 1, smoothness: 2.8 });
  for (let fi = -2; fi <= 2; fi++) {
    const fin = makeMesh(`motor_fin_${fi + 3}`, finGeo, matSteel);
    fin.position.set(0, L.hubY + fi * 0.068 * S, -0.24 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Central drive axle shaft bridging motor to spinning rotor
  const axleGeo = new THREE.CylinderGeometry(0.088 * S, 0.088 * S, 0.44 * S, 12);
  const axleMesh = makeMesh('drive_axle_shaft', axleGeo, matSteel);
  axleMesh.rotation.x = Math.PI * 0.5;
  axleMesh.position.set(0, L.hubY, 0.04 * S);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // Asymmetric side drive gear (gear_pivot) on -X side of hub support
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-0.26 * S, L.hubY + 0.16 * S, -0.10 * S], {
    role: 'drive_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -32, spinAxis: 'z' }
  }));
  const cogPts = makeCogPoints(12, L.rGear, L.rGear * 0.76, 0.46);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1, bevelHighlight: 0.22 }));
  const gearMesh = makeMesh('side_drive_gear', gearGeo, matBrass);
  gearPivot.add(gearMesh);
  gearGeo.dispose();

  const gearCapGeo = new THREE.CylinderGeometry(0.055 * S, 0.055 * S, 0.08 * S, 10);
  const gearCap = makeMesh('side_drive_gear_cap', gearCapGeo, matSteel);
  gearCap.rotation.x = Math.PI * 0.5;
  gearPivot.add(gearCap);
  gearCapGeo.dispose();

  // Asymmetric electrical control box on +X pillar rear face + RPM dial decal + power conduit
  const ctrlBoxW = 0.28 * S;
  const ctrlBoxH = 0.36 * S;
  const ctrlBoxD = 0.18 * S;
  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(ctrlBoxW, ctrlBoxH, ctrlBoxD, 0.020 * S, { segments: 2, smoothness: smooth }));
  const ctrlBox = markNamedPart(makeMesh('gate_control_box', ctrlBoxGeo, matTrim));
  ctrlBox.position.set(L.halfSpan, L.plinthH + 0.88 * S, -L.pillarD * 0.5 - ctrlBoxD * 0.42);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const dialPlateGeo = new THREE.CylinderGeometry(0.072 * S, 0.076 * S, 0.024 * S, 16);
  const dialPlate = makeMesh('control_rpm_bezel', dialPlateGeo, matBrass);
  dialPlate.rotation.x = Math.PI * 0.5;
  dialPlate.position.set(L.halfSpan, L.plinthH + 0.96 * S, -L.pillarD * 0.5 - ctrlBoxD * 0.88);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_rpm_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93848';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.35, Math.PI * 0.2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.38);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RPM', cx, cy + rad * 0.55, rad * 1.1);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });

  mountSurfaceDecal('control_rpm_dial', dialPlate, matDialDecal, [0.125 * S, 0.125 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const eStopGeo = new THREE.CylinderGeometry(0.036 * S, 0.040 * S, 0.035 * S, 12);
  const eStop = makeMesh('control_estop_button', eStopGeo, matAccent);
  eStop.rotation.x = Math.PI * 0.5;
  eStop.position.set(L.halfSpan, L.plinthH + 0.78 * S, -L.pillarD * 0.5 - ctrlBoxD * 0.88);
  animGroup.add(eStop);
  eStopGeo.dispose();

  const conduitPts = [
    [L.halfSpan, L.plinthH + 1.04 * S, -L.pillarD * 0.5 - 0.06 * S],
    [L.halfSpan, L.archY - 0.28 * S, -L.pillarD * 0.5 - 0.08 * S],
    [L.halfSpan * 0.45, L.archY - 0.18 * S, -0.22 * S],
    [0.08 * S, L.hubY + 0.18 * S, -0.24 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.026 * S, 16, 8, { capEnds: true });
  const conduitMesh = makeMesh('rear_power_conduit', conduitGeo, matRubber);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // --- 3. Spinning Windmill Sawblade Assembly (rotor_pivot -> core_pivot + sawblade_1..N_pivot) ---
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.hubY, L.rotorZ], {
    role: 'windmill_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'z' }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.14 * S],
    [L.rHub * 0.88, -0.14 * S],
    [L.rHub, -0.09 * S],
    [L.rHub, 0.09 * S],
    [L.rHub * 0.86, 0.14 * S],
    [L.rHub * 0.62, 0.16 * S],
    [0, 0.16 * S]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('windmill_rotor_hub', hubGeo, matPrimary));
  hubMesh.rotation.x = Math.PI * 0.5;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const hubRingGeo = new THREE.TorusGeometry(L.rHub * 0.78, 0.020 * S, 8, 20);
  const hubRing = makeMesh('windmill_hub_ring', hubRingGeo, matBrass);
  hubRing.position.set(0, 0, 0.135 * S);
  rotorPivot.add(hubRing);
  hubRingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0, 0.155 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -40, spinAxis: 'z' }
  }));

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * S, 0)));
  const coreGem = makeMesh('hub_energy_core', coreGemGeo, matEmissive, false);
  coreGem.scale.set(1.0, 1.0, 0.52);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const hubBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.032 * S, 6);
  for (let bi = 0; bi < 6; bi++) {
    const ba = (bi / 6) * Math.PI * 2;
    const hb = makeMesh(`hub_bolt_${bi + 1}`, hubBoltGeo, matSteel);
    hb.rotation.x = Math.PI * 0.5;
    hb.position.set(Math.cos(ba) * L.rHub * 0.64, Math.sin(ba) * L.rHub * 0.64, 0.135 * S);
    rotorPivot.add(hb);
  }
  hubBoltGeo.dispose();

  // Radial Windmill Arms + Vanes + Tip Sawblades
  const armBeamLen = L.armLen - L.rHub * 0.55;
  const armBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(armBeamLen, 0.11 * S, 0.075 * S, 0.016 * S, { segments: 2, smoothness: smooth }));
  const vaneGeo = makeRoundedBox(armBeamLen * 0.68, 0.22 * S, 0.028 * S, 0.010 * S, { segments: 2, smoothness: smooth });
  const sawPts = buildSawPoints(14, L.rSaw, L.rSaw * 0.74);
  const sawBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, 0.034 * S, 0.007 * S, { axis: 'z', bevelSegments: 1, bevelHighlight: 0.28 }));
  const sawBossGeo = new THREE.CylinderGeometry(L.rSaw * 0.34, L.rSaw * 0.38, 0.072 * S, 12);
  const sawNutGeo = new THREE.CylinderGeometry(L.rSaw * 0.16, L.rSaw * 0.16, 0.095 * S, 6);

  for (let i = 0; i < L.bladeCount; i++) {
    const ang = (i / L.bladeCount) * Math.PI * 2 + Math.PI * 0.25;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const midR = L.rHub * 0.55 + armBeamLen * 0.5;

    const armBeam = makeMesh(`windmill_arm_${i + 1}`, armBeamGeo, matTrim);
    armBeam.position.set(cosA * midR, sinA * midR, 0);
    armBeam.rotation.z = ang;
    rotorPivot.add(armBeam);

    // Offset windmill sail vane along one edge of the arm for strong windmill silhouette
    const vaneR = L.rHub * 0.68 + armBeamLen * 0.44;
    const perpX = -sinA * (0.115 * S);
    const perpY = cosA * (0.115 * S);
    const vane = makeMesh(`windmill_vane_${i + 1}`, vaneGeo, i % 2 === 0 ? matAccent : matPrimary);
    vane.position.set(cosA * vaneR + perpX, sinA * vaneR + perpY, -0.018 * S);
    vane.rotation.z = ang;
    rotorPivot.add(vane);

    const tipX = cosA * L.armLen;
    const tipY = sinA * L.armLen;
    const sawPivot = mountPivotAtLocal(`sawblade_${i + 1}_pivot`, rotorPivot, [tipX, tipY, 0.042 * S], {
      role: 'sawblade_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: -96, spinAxis: 'z' }
    });

    const sawMesh = makeMesh(`sawblade_disc_${i + 1}`, sawBladeGeo, matSteel);
    sawPivot.add(sawMesh);

    const sawBoss = makeMesh(`sawblade_boss_${i + 1}`, sawBossGeo, matAccent);
    sawBoss.rotation.x = Math.PI * 0.5;
    sawPivot.add(sawBoss);

    const sawNut = makeMesh(`sawblade_nut_${i + 1}`, sawNutGeo, matBrass);
    sawNut.rotation.x = Math.PI * 0.5;
    sawPivot.add(sawNut);
  }
  armBeamGeo.dispose(); vaneGeo.dispose(); sawBladeGeo.dispose(); sawBossGeo.dispose(); sawNutGeo.dispose();

  // --- 4. Optional Overhead Hazard Gantry Sign & Dual Beacons ---
  if (L.hasOverheadSign) {
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const stX = sx * (L.signW * 0.36);
      makeStrutBetween(
        `sign_stanchion_${tag}`,
        [stX, L.archY + L.beamH * 0.35, 0],
        [stX, L.signY - L.signH * 0.38, 0],
        [0.042 * S, 0.042 * S],
        matSteel,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const signFrameGeo = makeRecessedPanel(L.signW, L.signH, 0.14 * S, 0.045 * S, 0.04 * S, 0.016 * S, { face: '+z' });
    const signBoard = markNamedPart(makeMesh('overhead_hazard_sign', signFrameGeo, matTrim));
    signBoard.position.set(0, L.signY, 0);
    animGroup.add(signBoard);
    signFrameGeo.dispose();

    const matSignFront = makeCanvasDecal('mat_sign_front_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E232A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#F4B83A';
      ctx2d.fillRect(0, 0, w, 24);
      ctx2d.fillRect(0, h - 24, w, 24);
      ctx2d.strokeStyle = '#D93848';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(12, 30, w - 24, h - 60);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 50px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION • SPIN ZONE', w * 0.5, h * 0.5, w - 56);
    }, { width: 512, height: 160, roughness: 0.35, metalness: 0.10 });

    mountSurfaceDecal('sign_front_graphic', signBoard, matSignFront, [L.signW - 0.12 * S, L.signH - 0.12 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.04 * S,
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    const matSignBack = makeCanvasDecal('mat_sign_back_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A303B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F4B83A';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F4B83A';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('KEEP CLEAR', w * 0.5, h * 0.5, w - 48);
    }, { width: 512, height: 160, roughness: 0.55, metalness: 0.08 });

    mountSurfaceDecal('sign_back_graphic', signBoard, matSignBack, [L.signW - 0.14 * S, L.signH - 0.14 * S], {
      face: '-z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.28, 0.075 * S, 14);
    const beaconBulbGeo = new THREE.CylinderGeometry(L.rBeacon * 0.46, L.rBeacon * 0.52, 0.11 * S, 10);
    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * (L.halfSpan - 0.04 * S);
      const by = L.archY + L.beamH * 0.5 + 0.055 * S;

      const bBase = makeMesh(`beacon_base_${tag}`, beaconBaseGeo, matRubber);
      bBase.position.set(bx, by, 0);
      animGroup.add(bBase);

      const bBulb = makeMesh(`beacon_bulb_${tag}`, beaconBulbGeo, matEmissive, false);
      bBulb.position.set(bx, by + 0.075 * S, 0);
      animGroup.add(bBulb);

      const bDome = makeMesh(`beacon_dome_${tag}`, beaconDomeGeo, matGlass, false);
      bDome.position.set(bx, by + 0.045 * S, 0);
      animGroup.add(bDome);
    }
    beaconBaseGeo.dispose(); beaconBulbGeo.dispose(); beaconDomeGeo.dispose();
  }

  // --- 5. Sockets & Analytical Colliders ---
  addSocket('vfx_origin', corePivot, [0, 0, 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.hasOverheadSign ? L.signY + L.signH * 0.5 : L.archY + L.beamH * 0.5 + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('port_a', animGroup, [L.halfSpan + ctrlBoxW * 0.5, L.plinthH + 0.88 * S, -L.pillarD * 0.5 - ctrlBoxD * 0.42], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addCollider({
    name: 'col_pillar_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, (L.archY + L.beamH * 0.5) * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, (L.archY + L.beamH * 0.5) * 0.5, L.plinthD * 0.5],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_pillar_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan, (L.archY + L.beamH * 0.5) * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, (L.archY + L.beamH * 0.5) * 0.5, L.plinthD * 0.5],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_crossbar',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.archY, 0],
    halfExtents: [(L.pillarSpan + L.pillarW) * 0.5, L.beamH * 0.55, L.beamD * 0.55],
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_rotor_sweep',
    type: 'box',
    parentNode: rotorPivot,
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