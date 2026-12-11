// Asset: giant_bouncy_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Sculpted multi-panel giant bouncy ball with optional hopper handles, arcade bumper ring & squash state.
// Rig: static_diorama (centered ball_pivot for physics/roll) | Sockets: top_stack, vfx_impact | Collider: sphere

export const meta = {
  id: 'giant_bouncy_ball',
  name: 'Giant Bouncy Ball',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bounce_obstacle', 'rideable_toy', 'customizable_colorway'],
  sceneTags: ['casual', 'minigame', 'bouncy', 'ball', 'obstacle', 'playground', 'toy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'North pole crown anchor for riders, hats, or stacked party props',
    vfx_impact: 'Ground contact center for bounce shockwave or dust burst VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_coral',
      options: ['arcade_coral', 'party_cyan', 'sunburst_lime']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.90,
      max: 1.85,
      step: 0.05
    },
    hasHopperHandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBumperRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bounceSquash: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Coral Hopper',
      values: { colorway: 'arcade_coral', accentColor: '', ballDiameter: 1.35, hasHopperHandles: true, hasBumperRing: true, bounceSquash: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Arena Ball',
      values: { colorway: 'party_cyan', accentColor: '', ballDiameter: 0.90, hasHopperHandles: false, hasBumperRing: false, bounceSquash: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Mega Sunburst Hopper',
      values: { colorway: 'sunburst_lime', accentColor: '', ballDiameter: 1.85, hasHopperHandles: true, hasBumperRing: true, bounceSquash: 0.3, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Impact Bounce',
      values: { colorway: 'party_cyan', accentColor: '#00E5FF', ballDiameter: 1.40, hasHopperHandles: true, hasBumperRing: true, bounceSquash: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Bumper Obstacle Sphere',
      values: { colorway: 'arcade_coral', accentColor: '#FF9E2C', ballDiameter: 1.50, hasHopperHandles: false, hasBumperRing: true, bounceSquash: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'inflatable_bumper_gate',
    'spring_launch_pad',
    'foam_sweeper_bar',
    'party_finish_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_coral', 'party_cyan', 'sunburst_lime'], 'arcade_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.90, 1.85, 1.35);
  const hasHopperHandles = options.hasHopperHandles !== undefined ? Boolean(options.hasHopperHandles) : true;
  const hasBumperRing = options.hasBumperRing !== undefined ? Boolean(options.hasBumperRing) : true;
  const bounceSquash = clamp(options.bounceSquash, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, hasHopperHandles, hasBumperRing, bounceSquash, nightMode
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
    arcade_coral:  { primary: '#E84A5F', stripe: '#FFF6E5', grip: '#2E333B', hardware: '#B8C4D0', glow: '#FF9E2C' },
    party_cyan:    { primary: '#2F6FD6', stripe: '#F4D35E', grip: '#2A3140', hardware: '#C4D0DC', glow: '#00E5FF' },
    sunburst_lime: { primary: '#56A846', stripe: '#FFCA3A', grip: '#333A42', hardware: '#D4A24C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = ballDiameter / 1.35;
  const rBall = ballDiameter * 0.5;
  const squashFactorY = 1.0 - bounceSquash * 0.22;
  const rY = rBall * squashFactorY;
  const rXZ = rBall / Math.sqrt(squashFactorY);
  const rCap = rXZ * 0.27;
  const rRib = 0.028 * S;
  const rStud = 0.044 * S;
  const rHandle = 0.036 * S;
  const rBumper = 0.046 * S;
  const badgeFrontW = Math.min(0.30 * S, rY * 0.44);
  const badgeBackW = Math.min(0.26 * S, rY * 0.38);
  const badgeOffsetY = rY * 0.38;

  const L = strictLayout({
    S, rBall, rY, rXZ, rCap, rRib, rStud, rHandle, rBumper,
    ballCenterY: rY,
    badgeFrontW, badgeBackW, badgeOffsetY,
    hasHopperHandles, hasBumperRing, bounceSquash
  });

  const matPrimary = makeMat('mat_ball_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.28,
    metalness: 0.04,
    clearcoat: 0.48,
    clearcoatRoughness: 0.16,
    hdrClearcoat: 0.62,
    hdrClearcoatRoughness: 0.12,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.28,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
  });

  const matStripe = makeMat('mat_ball_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.54,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.32
  });

  const matGrip = makeMat('mat_ball_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip',
    normalScale: 0.55
  });

  const matHardware = makeMat('mat_ball_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });

  const matEmissive = makeMat('mat_ball_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ball_primary) matByName.mat_ball_primary.color.set(p.primary);
    if (matByName.mat_ball_stripe) matByName.mat_ball_stripe.color.set(p.stripe);
    if (matByName.mat_ball_grip) matByName.mat_ball_grip.color.set(p.grip);
    if (matByName.mat_ball_hardware) matByName.mat_ball_hardware.color.set(p.hardware);
    if (matByName.mat_ball_emissive) {
      matByName.mat_ball_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_ball_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_ball_emissive, gHex, 1.45);
    }
  });

  const evalBallPoint = (theta, phi, scaleRad = 1.0) => [
    L.rXZ * scaleRad * Math.sin(theta) * Math.sin(phi),
    -L.rY * scaleRad * Math.cos(theta),
    L.rXZ * scaleRad * Math.sin(theta) * Math.cos(phi)
  ];

  const evalBallNormal = (theta, phi) => {
    const px = L.rXZ * Math.sin(theta) * Math.sin(phi);
    const py = -L.rY * Math.cos(theta);
    const pz = L.rXZ * Math.sin(theta) * Math.cos(phi);
    return new THREE.Vector3(px / (L.rXZ * L.rXZ), py / (L.rY * L.rY), pz / (L.rXZ * L.rXZ)).normalize();
  };

  const ballPivot = markNamedPart(mountPivotAtLocal('ball_pivot', animGroup, [0, L.ballCenterY, 0], {
    role: 'ball_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] }
  }));

  const coreProfile = [[0, -L.rY]];
  const latSteps = 24;
  for (let i = 1; i < latSteps; i++) {
    const th = (i / latSteps) * Math.PI;
    coreProfile.push([L.rXZ * Math.sin(th), -L.rY * Math.cos(th)]);
  }
  coreProfile.push([0, L.rY]);
  const coreGeo = makeLatheProfile(coreProfile, 30);
  const ballCore = markNamedPart(makeMesh('ball_core', coreGeo, matPrimary));
  ballPivot.add(ballCore);
  coreGeo.dispose();

  for (let k = 0; k < 6; k++) {
    const phi = (k + 0.5) * (Math.PI / 3);
    const pts = [];
    const ribSteps = 12;
    for (let i = 0; i <= ribSteps; i++) {
      const th = 0.22 + (i / ribSteps) * (Math.PI - 0.44);
      pts.push(evalBallPoint(th, phi, 0.994));
    }
    const ribGeo = makeTaperedTube(pts, L.rRib, 14, 6, { profile: 'd_trim', aspect: 0.55 });
    const ribMesh = makeMesh(`ball_stripe_${k + 1}`, ribGeo, matStripe);
    ballPivot.add(ribMesh);
    ribGeo.dispose();
  }

  const capProfile = [
    [0, 0.022 * S],
    [L.rCap * 0.65, 0.018 * S],
    [L.rCap * 0.96, 0.004 * S],
    [L.rCap, -0.018 * S],
    [0, -0.022 * S]
  ];
  const capGeo = makeLatheProfile(capProfile, 22);
  const capNorth = markNamedPart(makeMesh('ball_cap_north', capGeo, matStripe));
  capNorth.position.set(0, L.rY * 0.965, 0);
  ballPivot.add(capNorth);

  const capSouth = markNamedPart(makeMesh('ball_cap_south', capGeo, matGrip));
  capSouth.position.set(0, -L.rY * 0.965, 0);
  capSouth.rotation.x = Math.PI;
  ballPivot.add(capSouth);
  capGeo.dispose();

  const equatorGeo = new THREE.TorusGeometry(L.rXZ + 0.002 * S, 0.016 * S, 8, 32);
  const equatorSeam = markNamedPart(makeMesh('ball_equator_seam', equatorGeo, matStripe));
  equatorSeam.rotation.x = Math.PI * 0.5;
  ballPivot.add(equatorSeam);
  equatorGeo.dispose();

  const studProfile = [
    [0, -0.016 * S],
    [L.rStud, -0.014 * S],
    [L.rStud * 0.94, 0.012 * S],
    [L.rStud * 0.58, 0.024 * S],
    [0, 0.028 * S]
  ];
  const studGeo = bakeConvexEdgeHighlight(makeLatheProfile(studProfile, 12));
  const upVec = new THREE.Vector3(0, 1, 0);
  const studLats = [
    { tag: 'u', theta: 2.14 },
    { tag: 'l', theta: 1.00 }
  ];
  for (const row of studLats) {
    for (let j = 0; j < 4; j++) {
      const phi = (j + 0.5) * (Math.PI * 0.5);
      const pos = evalBallPoint(row.theta, phi, 0.992);
      const nrm = evalBallNormal(row.theta, phi);
      const stud = makeMesh(`ball_stud_${row.tag}${j + 1}`, studGeo, matStripe);
      stud.position.set(pos[0], pos[1], pos[2]);
      stud.quaternion.setFromUnitVectors(upVec, nrm);
      ballPivot.add(stud);
    }
  }
  studGeo.dispose();

  const valveTheta = 2.46;
  const valvePhi = 2.52;
  const valvePos = evalBallPoint(valveTheta, valvePhi, 0.99);
  const valveNrm = evalBallNormal(valveTheta, valvePhi);
  const valveGroup = makeGroup('ball_valve_assembly');
  valveGroup.position.set(valvePos[0], valvePos[1], valvePos[2]);
  valveGroup.quaternion.setFromUnitVectors(upVec, valveNrm);
  ballPivot.add(valveGroup);

  const valveCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.020 * S],
    [0.056 * S, -0.018 * S],
    [0.052 * S, 0.014 * S],
    [0.032 * S, 0.016 * S],
    [0, 0.010 * S]
  ], 14));
  valveGroup.add(markNamedPart(makeMesh('ball_valve_collar', valveCollarGeo, matHardware)));
  valveCollarGeo.dispose();

  const valvePlugGeo = makeLatheProfile([
    [0, -0.005 * S],
    [0.026 * S, -0.004 * S],
    [0.024 * S, 0.026 * S],
    [0.016 * S, 0.032 * S],
    [0, 0.034 * S]
  ], 12);
  valveGroup.add(makeMesh('ball_valve_plug', valvePlugGeo, matGrip));
  valvePlugGeo.dispose();

  const valveTabGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  const valveTab = makeMesh('ball_valve_tab', valveTabGeo, matEmissive, false);
  valveTab.position.set(0.018 * S, 0.024 * S, 0);
  valveGroup.add(valveTab);
  valveTabGeo.dispose();

  if (L.hasHopperHandles) {
    const mountGeo = makeLatheProfile([
      [0, -0.024 * S],
      [0.068 * S, -0.022 * S],
      [0.062 * S, 0.018 * S],
      [0.044 * S, 0.028 * S],
      [0, 0.030 * S]
    ], 14);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const phi = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      const thOuter = 2.40;
      const thInner = 2.74;
      const pOut = evalBallPoint(thOuter, phi, 0.985);
      const pIn = evalBallPoint(thInner, phi, 0.985);
      const nOut = evalBallNormal(thOuter, phi);
      const nIn = evalBallNormal(thInner, phi);

      const mountOut = makeMesh(`handle_mount_out_${side}`, mountGeo, matGrip);
      mountOut.position.set(pOut[0], pOut[1], pOut[2]);
      mountOut.quaternion.setFromUnitVectors(upVec, nOut);
      ballPivot.add(mountOut);

      const mountIn = makeMesh(`handle_mount_in_${side}`, mountGeo, matGrip);
      mountIn.position.set(pIn[0], pIn[1], pIn[2]);
      mountIn.quaternion.setFromUnitVectors(upVec, nIn);
      ballPivot.add(mountIn);

      const archPts = [
        [pOut[0] - nOut.x * 0.012 * S, pOut[1] - nOut.y * 0.012 * S, pOut[2]],
        [pOut[0] + nOut.x * 0.145 * S, pOut[1] + nOut.y * 0.155 * S, pOut[2]],
        [(pOut[0] + pIn[0]) * 0.5 + sx * 0.045 * S, Math.max(pOut[1], pIn[1]) + 0.185 * S, 0],
        [pIn[0] + nIn.x * 0.135 * S, pIn[1] + nIn.y * 0.145 * S, pIn[2]],
        [pIn[0] - nIn.x * 0.012 * S, pIn[1] - nIn.y * 0.012 * S, pIn[2]]
      ];
      const archGeo = makeTaperedTube(archPts, L.rHandle, 14, 8, { profile: 'round' });
      ballPivot.add(markNamedPart(makeMesh(`handle_arch_${side}`, archGeo, matPrimary)));
      archGeo.dispose();

      const gripPts = [
        [archPts[1][0] * 0.72 + archPts[2][0] * 0.28, archPts[1][1] * 0.72 + archPts[2][1] * 0.28, 0],
        [archPts[2][0], archPts[2][1], 0],
        [archPts[3][0] * 0.72 + archPts[2][0] * 0.28, archPts[3][1] * 0.72 + archPts[2][1] * 0.28, 0]
      ];
      const gripGeo = makeTaperedTube(gripPts, L.rHandle * 1.24, 8, 8, { profile: 'round' });
      ballPivot.add(makeMesh(`handle_grip_${side}`, gripGeo, matGrip));
      gripGeo.dispose();
    }
    mountGeo.dispose();
  }

  if (L.hasBumperRing) {
    const bumperGeo = new THREE.TorusGeometry(L.rXZ + 0.022 * S, L.rBumper, 10, 32);
    const bumperMesh = markNamedPart(makeMesh('ball_bumper_ring', bumperGeo, matGrip));
    bumperMesh.rotation.x = Math.PI * 0.5;
    ballPivot.add(bumperMesh);
    bumperGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.115 * S, 0.11 * S, 0.024 * S, 2, 2.4));
    const ledGeo = makeRoundedBox(0.11 * S, 0.036 * S, 0.028 * S, 0.008 * S, 1, 2.2);

    for (let j = 0; j < 4; j++) {
      const phi = (j + 0.5) * (Math.PI * 0.5);
      const podR = L.rXZ + 0.036 * S;
      const pod = makeMesh(`bumper_pod_${j + 1}`, podGeo, matHardware);
      pod.position.set(podR * Math.sin(phi), 0, podR * Math.cos(phi));
      pod.rotation.y = phi;
      ballPivot.add(pod);

      const ledR = L.rXZ + 0.084 * S;
      const led = makeMesh(`bumper_led_${j + 1}`, ledGeo, matEmissive, false);
      led.position.set(ledR * Math.sin(phi), 0, ledR * Math.cos(phi));
      led.rotation.y = phi;
      ballPivot.add(led);
    }
    podGeo.dispose();
    ledGeo.dispose();
  }

  const matFrontBadge = makeCanvasDecal('mat_ball_front_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? w * 0.28 : w * 0.13;
      const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.06 });

  mountSurfaceDecal('ball_front_badge', ballCore, matFrontBadge, [L.badgeFrontW, L.badgeFrontW], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, L.badgeOffsetY],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: ballPivot
  });

  const matBackBadge = makeCanvasDecal('mat_ball_back_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2E333B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX 15 PSI', cx, cy - 18, w * 0.66);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('BOUNCE PRO', cx, cy + 26, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('ball_back_badge', ballCore, matBackBadge, [L.badgeBackW, L.badgeBackW], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, L.badgeOffsetY],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: ballPivot
  });

  addSocket('top_stack', ballPivot, [0, L.rY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('vfx_impact', animGroup, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addAutoCollider(ballCore, {
    name: 'col_bouncy_ball',
    type: 'sphere',
    parentNode: ballPivot,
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