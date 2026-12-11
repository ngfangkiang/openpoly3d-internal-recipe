// Asset: newtons_cradle | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'newtons_cradle',
  name: "Newton's Cradle",
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'kinetic_sculpture', 'physics_demo', 'customizable_colorway'],
  sceneTags: ['science', 'physics', 'newton', 'cradle', 'pendulum', 'momentum', 'desk', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top frame rails for floating physics formula or showcase callout'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'obsidian_chrome', 'lab_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 2
    },
    hasPlaqueAndBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.42,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Walnut & Brass',
      values: { colorway: 'walnut_brass', accentColor: '', ballCount: 5, hasPlaqueAndBumpers: true, swingAngle: 0.42, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Ball Desk',
      values: { colorway: 'obsidian_chrome', accentColor: '', ballCount: 3, hasPlaqueAndBumpers: false, swingAngle: 0.0, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand 7-Ball Museum',
      values: { colorway: 'walnut_brass', accentColor: '', ballCount: 7, hasPlaqueAndBumpers: true, swingAngle: 0.65, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Night Lab Telemetry',
      values: { colorway: 'lab_cobalt', accentColor: '#00E5FF', ballCount: 5, hasPlaqueAndBumpers: true, swingAngle: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Obsidian 7-Ball',
      values: { colorway: 'obsidian_chrome', accentColor: '#FF9E2C', ballCount: 7, hasPlaqueAndBumpers: false, swingAngle: 0.30, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_gyroscope_stand',
    'glass_prism_optics_kit',
    'galileo_thermometer_tower',
    'orrery_solar_model'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'obsidian_chrome', 'lab_cobalt'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawBalls = clampInt(options.ballCount, 3, 7, 5);
  const ballCount = rawBalls <= 3 ? 3 : rawBalls >= 7 ? 7 : 5;
  const hasPlaqueAndBumpers = options.hasPlaqueAndBumpers !== undefined ? Boolean(options.hasPlaqueAndBumpers) : true;
  const swingAngle = clamp(options.swingAngle, 0.0, 1.0, 0.42);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballCount, hasPlaqueAndBumpers, swingAngle, nightMode, scale: S
  });

  const PALETTES = {
    walnut_brass:    { plinth: '#7B4F2C', pad: '#2B2420', frame: '#C8D2DC', accent: '#D4A24C', sphere: '#E2E9F0', wire: '#444C56', glow: '#FF9E2C' },
    obsidian_chrome: { plinth: '#282E38', pad: '#1B1F26', frame: '#B8C4D0', accent: '#6E7A8A', sphere: '#EDF3F8', wire: '#3A414A', glow: '#00E5FF' },
    lab_cobalt:      { plinth: '#253348', pad: '#1A222E', frame: '#D6E0EA', accent: '#2F6FD6', sphere: '#E8F0F8', wire: '#3B485A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rBall = 0.072 * S;
  const ballPitch = rBall * 2 + 0.002 * S;
  const rowSpanX = (ballCount - 1) * ballPitch + 2 * rBall;
  const frameSpanX = rowSpanX + 0.44 * S;
  const plinthW = frameSpanX + 0.16 * S;
  const plinthD = 0.66 * S;
  const footH = 0.032 * S;
  const plinthLowerH = 0.094 * S;
  const plinthUpperH = 0.052 * S;
  const deckTopY = footH + plinthLowerH + plinthUpperH;
  const railHalfZ = 0.23 * S;
  const railY = deckTopY + 0.78 * S;
  const stringDropY = 0.56 * S;
  const rRail = 0.019 * S;
  const rWire = 0.0042 * S;
  const rCollar = 0.036 * S;
  const rEyelet = 0.013 * S;

  const L = strictLayout({
    S, ballCount, rBall, ballPitch, rowSpanX, frameSpanX,
    plinthW, plinthD, footH, plinthLowerH, plinthUpperH, deckTopY,
    railHalfZ, railY, stringDropY, rRail, rWire, rCollar, rEyelet
  });

  const matPlinth = makeMat('mat_cradle_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.74, metalness: 0.03,
    microKind: colorway === 'walnut_brass' ? 'wood' : 'rubber'
  });
  const matPad = makeMat('mat_cradle_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matFrame = makeMat('mat_cradle_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_cradle_accent', 'metal_hardware', {
    color: pal.accent, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSphere = makeMat('mat_cradle_sphere', 'metal_hardware', {
    color: pal.sphere, roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
  });
  const matWire = makeMat('mat_cradle_wire', 'secondary_trim', {
    color: pal.wire, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matGlow = makeMat('mat_cradle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScaleDecal = makeCanvasDecal('mat_cradle_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181D26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 3;
    const ticks = 19;
    for (let i = 0; i <= ticks; i++) {
      const tx = 32 + ((w - 64) * i) / ticks;
      const isMajor = i % 3 === 0;
      const th = isMajor ? h * 0.42 : h * 0.24;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h * 0.5 - th * 0.5);
      ctx2d.lineTo(tx, h * 0.5 + th * 0.5);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 128, roughness: 0.34, metalness: 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.accent;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText("NEWTON'S CRADLE", w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('p = m · v  |  E = 1/2 mv²', w * 0.5, h * 0.72, w - 56);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cradle_plinth) matByName.mat_cradle_plinth.color.set(p.plinth);
    if (matByName.mat_cradle_pad) matByName.mat_cradle_pad.color.set(p.pad);
    if (matByName.mat_cradle_frame) matByName.mat_cradle_frame.color.set(p.frame);
    if (matByName.mat_cradle_accent) matByName.mat_cradle_accent.color.set(p.accent);
    if (matByName.mat_cradle_sphere) matByName.mat_cradle_sphere.color.set(p.sphere);
    if (matByName.mat_cradle_wire) matByName.mat_cradle_wire.color.set(p.wire);
    if (matByName.mat_cradle_glow) {
      matByName.mat_cradle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cradle_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_cradle_glow, gHex, 1.45);
    }
    if (matByName.mat_cradle_plaque_decal) {
      setDayEmissive(matByName.mat_cradle_plaque_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_cradle_plaque_decal, gHex, 1.15);
    }
    if (matByName.mat_cradle_scale_decal) {
      setDayEmissive(matByName.mat_cradle_scale_decal, gHex, 0.10);
      setNightEmissive(matByName.mat_cradle_scale_decal, gHex, 0.55);
    }
  });

  // 1. Stepped Plinth, Corner Feet & Recessed Scale Channel
  const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPad);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.085 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthLowerGeo = makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.022 * S, 3, 2.55, 0.96);
  const plinthLower = markNamedPart(makeMesh('cradle_plinth_lower', plinthLowerGeo, matPlinth));
  plinthLower.position.set(0, L.footH + L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const ledStripH = 0.014 * S;
  const ledStripGeo = makeRoundedBox(L.plinthW - 0.056 * S, ledStripH, L.plinthD - 0.056 * S, 0.006 * S, 2, 2.4);
  const ledStrip = makeMesh('cradle_led_strip', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, L.footH + L.plinthLowerH + ledStripH * 0.35, 0);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const upperW = L.plinthW - 0.072 * S;
  const upperD = L.plinthD - 0.072 * S;
  const plinthUpperGeo = makeRoundedBox(upperW, L.plinthUpperH, upperD, 0.018 * S, 3, 2.55, 0.97);
  const plinthUpper = markNamedPart(makeMesh('cradle_plinth_upper', plinthUpperGeo, matPlinth));
  plinthUpper.position.set(0, L.footH + L.plinthLowerH + L.plinthUpperH * 0.5, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const trayW = L.rowSpanX + 0.14 * S;
  const trayD = 0.20 * S;
  const trayH = 0.024 * S;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('cradle_scale_tray', trayGeo, matPad));
  trayMesh.position.set(0, L.deckTopY + trayH * 0.35, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  mountSurfaceDecal('cradle_scale_plate', trayMesh, matScaleDecal, [trayW - 0.052 * S, trayD - 0.052 * S], {
    face: '+y',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Twin Arched U-Frames, Base Flanges, Corner Cuffs & Low End Tie-Bars
  const halfSpanX = L.frameSpanX * 0.5;
  const bendR = 0.095 * S;
  const frameCurvePts = [];
  const archBaseY = L.deckTopY - 0.018 * S;
  frameCurvePts.push([-halfSpanX, archBaseY, 0]);
  frameCurvePts.push([-halfSpanX, L.railY - bendR, 0]);
  for (let i = 1; i <= 5; i++) {
    const a = Math.PI - (i / 6) * (Math.PI * 0.5);
    frameCurvePts.push([-halfSpanX + bendR + Math.cos(a) * bendR, L.railY - bendR + Math.sin(a) * bendR, 0]);
  }
  frameCurvePts.push([-halfSpanX + bendR, L.railY, 0]);
  frameCurvePts.push([halfSpanX - bendR, L.railY, 0]);
  for (let i = 1; i <= 5; i++) {
    const a = (Math.PI * 0.5) - (i / 6) * (Math.PI * 0.5);
    frameCurvePts.push([halfSpanX - bendR + Math.cos(a) * bendR, L.railY - bendR + Math.sin(a) * bendR, 0]);
  }
  frameCurvePts.push([halfSpanX, L.railY - bendR, 0]);
  frameCurvePts.push([halfSpanX, archBaseY, 0]);

  const archTubeGeo = makeTaperedTube(frameCurvePts, L.rRail, 30, 10, { normalHint: [0, 0, 1] });
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.18, 0],
    [L.rCollar * 1.18, 0.016 * S],
    [L.rCollar * 0.92, 0.024 * S],
    [L.rCollar * 0.82, 0.052 * S],
    [L.rRail * 1.24, 0.062 * S],
    [0, 0.062 * S]
  ], 14));
  const cuffGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rRail * 1.28, L.rRail * 1.28, 0.048 * S, 12));
  const boltGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);

  for (const [fIdx, sz] of [[-1, -1], [1, 1]].entries()) {
    const railZ = sz[1] * L.railHalfZ;
    const tagZ = sz[1] > 0 ? 'front' : 'rear';
    const archMesh = markNamedPart(makeMesh(`cradle_arch_${tagZ}`, archTubeGeo, matFrame));
    archMesh.position.set(0, 0, railZ);
    animGroup.add(archMesh);

    for (const sx of [-1, 1]) {
      const tagX = sx > 0 ? 'l' : 'r';
      const flange = makeMesh(`cradle_flange_${tagZ}_${tagX}`, flangeGeo, matAccent);
      flange.position.set(sx * halfSpanX, L.deckTopY - 0.006 * S, railZ);
      animGroup.add(flange);

      const bolt = makeMesh(`cradle_flange_bolt_${tagZ}_${tagX}_${fIdx}`, boltGeo, matFrame);
      bolt.position.set(sx * halfSpanX, L.deckTopY + 0.014 * S, railZ + sz[1] * L.rCollar * 0.96);
      animGroup.add(bolt);

      const cuff = makeMesh(`cradle_cuff_${tagZ}_${tagX}`, cuffGeo, matAccent);
      cuff.position.set(sx * halfSpanX, L.railY - bendR - 0.04 * S, railZ);
      animGroup.add(cuff);
    }
  }
  archTubeGeo.dispose();
  flangeGeo.dispose();
  cuffGeo.dispose();
  boltGeo.dispose();

  for (const sx of [-1, 1]) {
    const tieY = L.deckTopY + 0.036 * S;
    makeStrutBetween(
      `cradle_end_tie_${sx > 0 ? 'l' : 'r'}`,
      [sx * halfSpanX, tieY, -L.railHalfZ],
      [sx * halfSpanX, tieY, L.railHalfZ],
      L.rRail * 0.62,
      matAccent,
      { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // 3. Articulated Pendulums (Zeroed Rest Pose Pivots + V-Strings + Polished Spheres)
  const sphereGeo = new THREE.SphereGeometry(L.rBall, 18, 12);
  const eqRingGeo = new THREE.TorusGeometry(L.rBall * 1.008, 0.0045 * S, 6, 20);
  const lugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.014 * S, 0.012 * S],
    [0.009 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 10));
  const eyeletGeo = new THREE.TorusGeometry(L.rRail + 0.0055 * S, 0.0055 * S, 6, 12);

  const swingRad = swingAngle * 0.72;
  const halfCount = (L.ballCount - 1) * 0.5;

  for (let i = 0; i < L.ballCount; i++) {
    const bx = (i - halfCount) * L.ballPitch;
    const isOuterLeft = i === 0;
    const isOuterRight = i === L.ballCount - 1;

    const pPivot = markNamedPart(mountPivotAtLocal(`pendulum_${i + 1}_pivot`, animGroup, [bx, L.railY, 0], {
      role: 'pendulum_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-55, 55] },
      ...(isOuterLeft ? { idleMotion: { swayAmpDeg: 32, swayHz: 0.9 } } : {}),
      ...(isOuterRight ? { idleMotion: { swayAmpDeg: 32, swayHz: 0.9 } } : {})
    }));

    const pHost = isOuterLeft
      ? makeOffsetGroup(pPivot, `pendulum_${i + 1}_swing_offset`, { rot: [0, 0, -swingRad] })
      : pPivot;

    for (const sz of [-1, 1]) {
      const eyelet = makeMesh(`pendulum_${i + 1}_eyelet_${sz > 0 ? 'f' : 'b'}`, eyeletGeo, matAccent);
      eyelet.rotation.y = Math.PI * 0.5;
      eyelet.position.set(0, 0, sz * L.railHalfZ);
      pHost.add(eyelet);

      makeStrutBetween(
        `pendulum_${i + 1}_wire_${sz > 0 ? 'f' : 'b'}`,
        [0, 0, sz * L.railHalfZ],
        [0, -L.stringDropY + L.rBall * 0.94, 0],
        L.rWire,
        matWire,
        { embed: 0.008 * S, radialSeg: 6, parent: pHost }
      );
    }

    const lug = makeMesh(`pendulum_${i + 1}_lug`, lugGeo, matAccent);
    lug.position.set(0, -L.stringDropY + L.rBall * 0.90, 0);
    pHost.add(lug);

    const ball = markNamedPart(makeMesh(`pendulum_${i + 1}_sphere`, sphereGeo, matSphere));
    ball.position.set(0, -L.stringDropY, 0);
    pHost.add(ball);

    const eqRing = makeMesh(`pendulum_${i + 1}_eq_ring`, eqRingGeo, matAccent, false);
    eqRing.rotation.x = Math.PI * 0.5;
    eqRing.position.set(0, -L.stringDropY, 0);
    pHost.add(eqRing);
  }
  sphereGeo.dispose();
  eqRingGeo.dispose();
  lugGeo.dispose();
  eyeletGeo.dispose();

  // 4. Optional Front Formula Plaque, Rear Calibration Plate & Corner Bumpers
  if (hasPlaqueAndBumpers) {
    const plaqueW = Math.min(0.42 * S, L.plinthW * 0.44);
    const plaqueH = 0.072 * S;
    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.028 * S, 0.008 * S, 2, 2.5));
    const plaqueBezel = markNamedPart(makeMesh('cradle_plaque_bezel', plaqueBezelGeo, matAccent));
    mountOnBounds(plaqueBezel, plinthLower, '+z', 0.008 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    mountSurfaceDecal('cradle_plaque_face', plaqueBezel, matPlaqueDecal, [plaqueW - 0.026 * S, plaqueH - 0.018 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.056 * S, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }));
    const rearPlate = markNamedPart(makeMesh('cradle_rear_spec_plate', rearPlateGeo, matAccent));
    mountOnBounds(rearPlate, plinthLower, '-z', 0.008 * S, [0, 0, 0], animGroup);
    rearPlateGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.020 * S, 10);
    for (const sx of [-1, 1]) {
      const screw = makeMesh(`cradle_rear_thumbscrew_${sx > 0 ? 'l' : 'r'}`, screwGeo, matFrame);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * 0.22 * S, L.footH + L.plinthLowerH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
      animGroup.add(screw);
    }
    screwGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.plinthLowerH * 0.78, 0.064 * S, 0.012 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bumper = makeMesh(`cradle_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matAccent);
        bumper.position.set(sx * (L.plinthW * 0.5 - 0.018 * S), L.footH + L.plinthLowerH * 0.5, sz * (L.plinthD * 0.5 - 0.018 * S));
        animGroup.add(bumper);
      }
    }
    bumperGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.railY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_cradle_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}