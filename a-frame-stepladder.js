// Asset: a_frame_stepladder | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | A-frame folding stepladder with spreader locks & paint tray

export const meta = {
  id: 'a_frame_stepladder',
  name: 'A-Frame Stepladder',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'climbable_prop', 'foldable_mechanism', 'tool_tray_surface', 'customizable_colorway'],
  sceneTags: ['ladder', 'stepladder', 'workshop', 'construction', 'industrial', 'foldable', 'prop', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top molded tool cap recess for resting paint cans, drills, or small toolboxes',
    slot_1: 'Fold-out rear paint pail shelf for holding paint buckets or hardware trays',
    slot_2: 'Upper climbing step tread for resting a small prop or work caddy'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_fiberglass',
      options: ['safety_fiberglass', 'brushed_aluminum', 'artisan_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stepCount: {
      type: 'integer',
      group: 'proportion',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasPaintTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 0.85,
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
      label: 'Safety Fiberglass 4-Step',
      values: { colorway: 'safety_fiberglass', accentColor: '', stepCount: 4, hasPaintTray: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Aluminum 3-Step',
      values: { colorway: 'brushed_aluminum', accentColor: '', stepCount: 3, hasPaintTray: false, foldAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Industrial 6-Step',
      values: { colorway: 'safety_fiberglass', accentColor: '#FF9E2C', stepCount: 6, hasPaintTray: true, foldAmount: 0.0, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Worksite Half-Folded',
      values: { colorway: 'brushed_aluminum', accentColor: '#00E5FF', stepCount: 5, hasPaintTray: true, foldAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Folded Timber Workshop',
      values: { colorway: 'artisan_timber', accentColor: '#D4A24C', stepCount: 4, hasPaintTray: false, foldAmount: 0.75, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'paint_bucket_roller',
    'workshop_tool_caddy',
    'folding_sawhorse',
    'caution_floor_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_fiberglass', 'brushed_aluminum', 'artisan_timber'], 'safety_fiberglass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stepCount = clampInt(options.stepCount, 3, 6, 4);
  const hasPaintTray = options.hasPaintTray !== undefined ? Boolean(options.hasPaintTray) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 0.85, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stepCount, hasPaintTray, foldAmount, nightMode, scale: scaleVal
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
    safety_fiberglass: {
      rail: '#E69B1E',
      cap: '#2D343E',
      metal: '#B8C4D0',
      hardware: '#3E4652',
      rubber: '#232830',
      beacon: '#FF9E2C',
      railRough: 0.48,
      railMetal: 0.04,
      railMicro: 'panel_lines'
    },
    brushed_aluminum: {
      rail: '#B4C0CC',
      cap: '#D94B2B',
      metal: '#CED8E2',
      hardware: '#3A424D',
      rubber: '#22262E',
      beacon: '#00E5FF',
      railRough: 0.30,
      railMetal: 0.54,
      railMicro: 'metal'
    },
    artisan_timber: {
      rail: '#9C6B3F',
      cap: '#6E4726',
      metal: '#A6B0BA',
      hardware: '#463C34',
      rubber: '#282522',
      beacon: '#FFAE38',
      railRough: 0.72,
      railMetal: 0.02,
      railMicro: 'wood'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_fiberglass;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const stepPitch = 0.285 * S;
  const topCapY = (stepCount + 0.82) * stepPitch;
  const topCapH = 0.048 * S;
  const topCapD = 0.205 * S;
  const topHalfW = 0.195 * S;
  const topCapW = topHalfW * 2 + 0.088 * S;
  const splayPerM = 0.072;
  const frontAngle = 0.21;
  const rearAngle = 0.165;
  const topFrontZ = 0.056 * S;
  const topRearZ = 0.056 * S;
  const footH = 0.036 * S;
  const railThickX = 0.034 * S;
  const frontRailD = 0.076 * S;
  const rearRailD = 0.058 * S;
  const stepH = 0.028 * S;
  const stepD = 0.094 * S;
  const hingeY = topCapY - 0.016 * S;
  const hingeZ = -topRearZ;
  const maxFoldRad = frontAngle + rearAngle - 0.05;
  const foldRad = foldAmount * maxFoldRad;
  const spreaderY = topCapY * 0.47;
  const trayHingeY = topCapY - 0.23 * S;
  const trayD = 0.24 * S;
  const trayH = 0.030 * S;
  const smooth = roleProfile.smoothness || 2.45;
  const bevelSeg = roleProfile.bevelSegments || 2;
  const rRivet = 0.0085 * S;
  const rPin = 0.012 * S;
  const rLamp = 0.024 * S;

  const L = strictLayout({
    S, stepCount, hasPaintTray, stepPitch, topCapY, topCapH, topCapD, topHalfW, topCapW,
    splayPerM, frontAngle, rearAngle, topFrontZ, topRearZ, footH,
    railThickX, frontRailD, rearRailD, stepH, stepD, hingeY, hingeZ,
    maxFoldRad, foldRad, spreaderY, trayHingeY, trayD, trayH,
    smooth, bevelSeg, rRivet, rPin, rLamp
  });

  const halfWAtY = (y) => L.topHalfW + (L.topCapY - y) * L.splayPerM;
  const frontZAtY = (y) => L.topFrontZ + (L.topCapY - y) * Math.tan(L.frontAngle);
  const rearZAtY = (y) => -L.topRearZ - (L.topCapY - y) * Math.tan(L.rearAngle);

  const orientAlongSegment = (mesh, pA, pB) => {
    const vA = new THREE.Vector3(pA[0], pA[1], pA[2]);
    const vB = new THREE.Vector3(pB[0], pB[1], pB[2]);
    const mid = vA.clone().add(vB).multiplyScalar(0.5);
    const dir = vB.clone().sub(vA).normalize();
    mesh.position.copy(mid);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  };

  const matRail = makeMat('mat_ladder_rail', colorway === 'artisan_timber' ? 'wood_natural' : 'primary_surface', {
    color: pal.rail,
    roughness: pal.railRough,
    metalness: pal.railMetal,
    hdrMetalness: colorway === 'brushed_aluminum' ? 0.86 : 0.08,
    microTexture: true,
    microKind: pal.railMicro,
    weathering: roleProfile.weatheringPreset
  });
  const matCap = makeMat('mat_ladder_cap', 'secondary_trim', {
    color: pal.cap,
    roughness: 0.56,
    metalness: 0.06,
    microTexture: true,
    microKind: 'knurled_grip',
    weathering: 'subtle'
  });
  const matStepMetal = makeMat('mat_ladder_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_ladder_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_ladder_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_ladder_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSafetyDecal = makeCanvasDecal('mat_safety_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h * 0.34);
    ctx2d.strokeStyle = '#1E232B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.18, w - 24);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TYPE IA · 136 KG', w * 0.5, h * 0.58, w - 24);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('LOCK SPREADERS', w * 0.5, h * 0.82, w - 24);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.04, transparent: false });

  const matTopWarningDecal = makeCanvasDecal('mat_top_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E69B1E';
    for (let i = -2; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 36, 0);
      ctx2d.lineTo(i * 36 + 18, 0);
      ctx2d.lineTo(i * 36 - 4, 22);
      ctx2d.lineTo(i * 36 - 22, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E69B1E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOT A STEP', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_fiberglass;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_ladder_rail) {
      matByName.mat_ladder_rail.color.set(p.rail);
      setBasePbr(matByName.mat_ladder_rail, {
        roughness: p.railRough,
        metalness: p.railMetal,
        hdrMetalness: applied.colorway === 'brushed_aluminum' ? 0.86 : 0.08
      });
    }
    if (matByName.mat_ladder_cap) matByName.mat_ladder_cap.color.set(p.cap);
    if (matByName.mat_ladder_metal) matByName.mat_ladder_metal.color.set(p.metal);
    if (matByName.mat_ladder_hardware) matByName.mat_ladder_hardware.color.set(p.hardware);
    if (matByName.mat_ladder_rubber) matByName.mat_ladder_rubber.color.set(p.rubber);
    if (matByName.mat_ladder_beacon) {
      matByName.mat_ladder_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_ladder_beacon, bHex, 0.14);
      setNightEmissive(matByName.mat_ladder_beacon, bHex, 1.45);
    }
  });

  // ---- Primary: Front Climbing Frame (Left & Right Rails + Rubber Boots + Steps) ----
  const yRailBot = L.footH * 0.45;
  const yRailTop = L.topCapY - 0.008 * S;
  const frontRailLen = Math.hypot(
    halfWAtY(yRailTop) - halfWAtY(yRailBot),
    yRailTop - yRailBot,
    frontZAtY(yRailTop) - frontZAtY(yRailBot)
  );
  const frontRailGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.railThickX, frontRailLen, L.frontRailD, 0.007 * S, L.bevelSeg, L.smooth)
  );
  const frontChannelGeo = makeRoundedBox(0.009 * S, frontRailLen * 0.90, L.frontRailD * 0.54, 0.003 * S, 1, 2.5);
  const footPadGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.railThickX + 0.022 * S, L.footH, L.frontRailD + 0.030 * S, 0.008 * S, L.bevelSeg, 2.6, 0.92)
  );
  const footTreadGeo = makeRoundedBox(L.railThickX + 0.014 * S, 0.008 * S, L.frontRailD + 0.022 * S, 0.003 * S, 1, 2.4);
  const reflectorGeo = makeRoundedBox(0.008 * S, 0.058 * S, 0.024 * S, 0.003 * S, 1, 2.4);

  let frontLeftRailMesh = null;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pBot = [sx * halfWAtY(yRailBot), yRailBot, frontZAtY(yRailBot)];
    const pTop = [sx * halfWAtY(yRailTop), yRailTop, frontZAtY(yRailTop)];

    const rail = markNamedPart(makeMesh(`front_rail_${tag}`, frontRailGeo, matRail));
    orientAlongSegment(rail, pBot, pTop);
    animGroup.add(rail);
    if (sx > 0) frontLeftRailMesh = rail;

    const chanOffset = sx * (L.railThickX * 0.5 + 0.002 * S);
    const pBotIn = [pBot[0] - chanOffset, pBot[1], pBot[2]];
    const pTopIn = [pTop[0] - chanOffset, pTop[1], pTop[2]];
    const chan = makeMesh(`front_rail_channel_${tag}`, frontChannelGeo, matHardware);
    orientAlongSegment(chan, pBotIn, pTopIn);
    animGroup.add(chan);

    const foot = markNamedPart(makeMesh(`front_foot_${tag}`, footPadGeo, matRubber));
    foot.position.set(sx * halfWAtY(0), L.footH * 0.5, frontZAtY(0));
    animGroup.add(foot);

    const tread = makeMesh(`front_foot_sole_${tag}`, footTreadGeo, matHardware);
    tread.position.set(sx * halfWAtY(0), L.footH + 0.002 * S, frontZAtY(0) - 0.002 * S);
    animGroup.add(tread);

    const reflY = L.footH + 0.085 * S;
    const refl = makeMesh(`front_reflector_${tag}`, reflectorGeo, matBeacon, false);
    refl.position.set(sx * (halfWAtY(reflY) + L.railThickX * 0.5 + 0.002 * S), reflY, frontZAtY(reflY));
    animGroup.add(refl);
  }
  frontRailGeo.dispose();
  frontChannelGeo.dispose();
  footPadGeo.dispose();
  footTreadGeo.dispose();
  reflectorGeo.dispose();

  if (frontLeftRailMesh) {
    mountSurfaceDecal('safety_warning_label', frontLeftRailMesh, matSafetyDecal, [0.062 * S, 0.145 * S], {
      face: '+x',
      offsetUV: [0, 0.12 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // ---- Secondary: Ribbed Climbing Steps, Anti-Slip Grip Bars, Gussets & Side Rivets ----
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const gussetPts = [
    [-0.022 * S, 0.0],
    [0.022 * S, 0.0],
    [0.022 * S, -0.052 * S],
    [-0.006 * S, -0.052 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.014 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 1
  }));

  let upperStepPos = [0, L.stepPitch * (L.stepCount - 1) + L.stepH * 0.5, frontZAtY(L.stepPitch * (L.stepCount - 1))];
  for (let i = 1; i <= L.stepCount; i++) {
    const sy = i * L.stepPitch;
    const sz = frontZAtY(sy);
    const hw = halfWAtY(sy);
    const spanW = hw * 2 - L.railThickX * 0.35;

    const stepGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(spanW, L.stepH, L.stepD, 0.006 * S, L.bevelSeg, L.smooth)
    );
    const stepMesh = markNamedPart(makeMesh(`ladder_step_${i}`, stepGeo, matStepMetal));
    stepMesh.position.set(0, sy, sz);
    animGroup.add(stepMesh);
    stepGeo.dispose();

    if (i === L.stepCount - 1) {
      upperStepPos = [0, sy + L.stepH * 0.5 + 0.006 * S, sz];
    }

    const gripW = spanW - L.railThickX * 1.4;
    const gripGeo = makeRoundedBox(gripW, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    for (const [gIdx, gzOff] of [[-0.026 * S], [0], [0.026 * S]].map((v, idx) => [idx + 1, v[0]])) {
      const grip = makeMesh(`step_${i}_grip_${gIdx}`, gripGeo, matRubber);
      grip.position.set(0, sy + L.stepH * 0.5 + 0.003 * S, sz + gzOff);
      animGroup.add(grip);
    }
    gripGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      for (const [rIdx, rzOff] of [[1, -0.018 * S], [2, 0.018 * S]]) {
        const rv = makeMesh(`step_${i}_rivet_${tag}_${rIdx}`, rivetGeo, matHardware);
        rv.position.set(sx * (hw + L.railThickX * 0.5 + 0.002 * S), sy, sz + rzOff);
        animGroup.add(rv);
      }

      if (i === 1 || i === L.stepCount) {
        const gus = makeMesh(`step_${i}_gusset_${tag}`, gussetGeo, matHardware);
        gus.position.set(sx * (hw - L.railThickX * 0.5 - 0.018 * S), sy - L.stepH * 0.42, sz);
        gus.scale.x = sx > 0 ? 1 : -1;
        animGroup.add(gus);
      }
    }
  }
  gussetGeo.dispose();

  // ---- Primary: Molded Top Tool Cap + Recessed Tray + Asymmetric LED Work Beacon ----
  const capGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.topCapW, L.topCapH, L.topCapD, 0.026 * S, 0.018 * S, 0.009 * S, { upAxis: '+y' })
  );
  const capMesh = markNamedPart(makeMesh('top_tool_cap', capGeo, matCap));
  capMesh.position.set(0, L.topCapY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  mountSurfaceDecal('top_cap_warning', capMesh, matTopWarningDecal, [L.topCapW * 0.52, L.topCapD * 0.54], {
    face: '+y',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const cupRingGeo = makeLatheProfile([
    [0.036 * S, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.014 * S],
    [0.036 * S, 0.014 * S],
    [0.036 * S, 0]
  ], 18);
  const cupRing = makeMesh('top_cap_cup_holder', cupRingGeo, matHardware);
  cupRing.position.set(L.topCapW * 0.34, L.topCapY + L.topCapH * 0.5 - 0.002 * S, 0.012 * S);
  animGroup.add(cupRing);
  cupRingGeo.dispose();

  const toolBossGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.012 * S],
    [0.008 * S, 0.012 * S],
    [0.008 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 10);
  for (const [tIdx, tx] of [[1, -0.05 * S], [2, 0], [3, 0.05 * S]]) {
    const boss = makeMesh(`top_cap_tool_slot_${tIdx}`, toolBossGeo, matHardware);
    boss.position.set(tx, L.topCapY + L.topCapH * 0.5 - 0.002 * S, -L.topCapD * 0.37);
    animGroup.add(boss);
  }
  toolBossGeo.dispose();

  // Asymmetric clip-on rechargeable LED work beacon on -X rim of top cap
  const lampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.044 * S, 0.009 * S, 2, 2.5));
  const lampBody = markNamedPart(makeMesh('work_lamp_housing', lampBodyGeo, matHardware));
  lampBody.position.set(-L.topCapW * 0.38, L.topCapY + L.topCapH * 0.5 + 0.024 * S, 0.020 * S);
  animGroup.add(lampBody);
  lampBodyGeo.dispose();

  const lampLensGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.034 * S, 0.012 * S, 0.005 * S, 1, 2.4));
  const lampLens = makeMesh('work_lamp_lens', lampLensGeo, matBeacon, false);
  lampLens.position.set(-L.topCapW * 0.38, L.topCapY + L.topCapH * 0.5 + 0.026 * S, 0.044 * S);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // Heavy-duty side hinge plates & pivot pins connecting front & rear frames
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, L.topCapD * 0.86, 0.005 * S, 1, 2.6));
  const pinGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rPin, -0.016 * S],
    [L.rPin, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`top_hinge_plate_${tag}`, hingePlateGeo, matStepMetal));
    plate.position.set(sx * (L.topHalfW + L.railThickX * 0.5 + 0.008 * S), L.topCapY - 0.016 * S, 0);
    animGroup.add(plate);

    const pin = makeMesh(`top_hinge_pin_${tag}`, pinGeo, matHardware);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.topHalfW + L.railThickX * 0.5 + 0.012 * S), L.hingeY, L.hingeZ);
    animGroup.add(pin);
  }
  hingePlateGeo.dispose();
  pinGeo.dispose();

  // ---- Articulated Rear Support Frame (Zeroed hinge_mechanism Pivot) ----
  const rearFramePivot = markNamedPart(mountPivotAtLocal('rear_frame_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'ladder_frame_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-Math.round(L.maxFoldRad * 180 / Math.PI), 0] },
    defaultOpenRatio: foldAmount
  }));
  const rearFrameOffset = makeOffsetGroup(rearFramePivot, 'rear_frame_offset', { rot: [-L.foldRad, 0, 0] });

  const toRearLocal = (p) => [p[0], p[1] - L.hingeY, p[2] - L.hingeZ];
  const rearRailLen = Math.hypot(
    halfWAtY(yRailTop) - halfWAtY(yRailBot),
    yRailTop - yRailBot,
    rearZAtY(yRailTop) - rearZAtY(yRailBot)
  );
  const rearRailGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.railThickX * 0.90, rearRailLen, L.rearRailD, 0.006 * S, L.bevelSeg, L.smooth)
  );
  const rearFootGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.railThickX + 0.020 * S, L.footH, L.rearRailD + 0.028 * S, 0.008 * S, L.bevelSeg, 2.6, 0.92)
  );

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pBot = toRearLocal([sx * halfWAtY(yRailBot), yRailBot, rearZAtY(yRailBot)]);
    const pTop = toRearLocal([sx * halfWAtY(yRailTop), yRailTop, rearZAtY(yRailTop)]);
    const rRail = markNamedPart(makeMesh(`rear_rail_${tag}`, rearRailGeo, matRail));
    orientAlongSegment(rRail, pBot, pTop);
    rearFrameOffset.add(rRail);

    const rFoot = markNamedPart(makeMesh(`rear_foot_${tag}`, rearFootGeo, matRubber));
    const pFoot = toRearLocal([sx * halfWAtY(0), L.footH * 0.5, rearZAtY(0)]);
    rFoot.position.set(pFoot[0], pFoot[1], pFoot[2]);
    rearFrameOffset.add(rFoot);
  }
  rearRailGeo.dispose();
  rearFootGeo.dispose();

  // Rear horizontal rungs & diagonal X-bracing (Back-3/4 visual richness)
  const rearRungCount = Math.max(2, L.stepCount - 1);
  for (let r = 1; r <= rearRungCount; r++) {
    const ry = r * (L.topCapY / (rearRungCount + 0.9));
    const rz = rearZAtY(ry);
    const hw = halfWAtY(ry);
    const pL = toRearLocal([hw, ry, rz]);
    const pR = toRearLocal([-hw, ry, rz]);
    makeStrutBetween(`rear_rung_${r}`, pL, pR, [0.011 * S, 0.011 * S], matStepMetal, {
      embed: 0.010 * S,
      radialSeg: 10,
      parent: rearFrameOffset
    });

    for (const sx of [-1, 1]) {
      const rv = makeMesh(`rear_rung_${r}_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
      const pRv = toRearLocal([sx * (hw + L.railThickX * 0.45 + 0.002 * S), ry, rz]);
      rv.position.set(pRv[0], pRv[1], pRv[2]);
      rearFrameOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  // Cross X-bracing between lower and mid rear rungs (offset slightly in Z to prevent coplanar intersection)
  const yBraceBot = L.topCapY * 0.24;
  const yBraceTop = L.topCapY * 0.58;
  const pBL = toRearLocal([halfWAtY(yBraceBot) - 0.01 * S, yBraceBot, rearZAtY(yBraceBot) - 0.006 * S]);
  const pTR = toRearLocal([-(halfWAtY(yBraceTop) - 0.01 * S), yBraceTop, rearZAtY(yBraceTop) - 0.006 * S]);
  const pBR = toRearLocal([-(halfWAtY(yBraceBot) - 0.01 * S), yBraceBot, rearZAtY(yBraceBot) + 0.006 * S]);
  const pTL = toRearLocal([halfWAtY(yBraceTop) - 0.01 * S, yBraceTop, rearZAtY(yBraceTop) + 0.006 * S]);
  makeStrutBetween('rear_xbrace_a', pBL, pTR, [0.007 * S, 0.007 * S], matHardware, {
    embed: 0.012 * S,
    radialSeg: 8,
    parent: rearFrameOffset
  });
  makeStrutBetween('rear_xbrace_b', pBR, pTL, [0.007 * S, 0.007 * S], matHardware, {
    embed: 0.012 * S,
    radialSeg: 8,
    parent: rearFrameOffset
  });

  // ---- Articulated Folding Spreader Locks (Dynamic Kinematics Matched to foldAmount) ----
  const elbowPinGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.009 * S, -0.012 * S],
    [0.009 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 10);
  const cosF = Math.cos(-L.foldRad);
  const sinF = Math.sin(-L.foldRad);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const spX = sx * (halfWAtY(L.spreaderY) - L.railThickX * 0.5 - 0.004 * S);
    const pFront = [spX, L.spreaderY, frontZAtY(L.spreaderY)];

    const rRelY = L.spreaderY - L.hingeY;
    const rRelZ = rearZAtY(L.spreaderY) - L.hingeZ;
    const rRotY = L.hingeY + (rRelY * cosF - rRelZ * sinF);
    const rRotZ = L.hingeZ + (rRelY * sinF + rRelZ * cosF);
    const pRear = [spX, rRotY, rRotZ];

    const spanDist = Math.hypot(pFront[1] - pRear[1], pFront[2] - pRear[2]);
    const restDist = Math.abs(frontZAtY(L.spreaderY) - rearZAtY(L.spreaderY));
    const halfArm = restDist * 0.505;
    const rise = Math.sqrt(Math.max(0.0, halfArm * halfArm - (spanDist * 0.5) * (spanDist * 0.5)));
    const pMid = [
      spX,
      (pFront[1] + pRear[1]) * 0.5 + rise + 0.004 * S,
      (pFront[2] + pRear[2]) * 0.5
    ];

    makeStrutBetween(`spreader_front_${tag}`, pFront, pMid, [0.0085 * S, 0.0085 * S], matStepMetal, {
      embed: 0.012 * S,
      radialSeg: 8,
      parent: animGroup
    });
    makeStrutBetween(`spreader_rear_${tag}`, pRear, pMid, [0.0085 * S, 0.0085 * S], matStepMetal, {
      embed: 0.012 * S,
      radialSeg: 8,
      parent: animGroup
    });

    const ePin = makeMesh(`spreader_pin_${tag}`, elbowPinGeo, matHardware);
    ePin.rotation.z = Math.PI * 0.5;
    ePin.position.set(pMid[0], pMid[1], pMid[2]);
    animGroup.add(ePin);
  }
  elbowPinGeo.dispose();

  // ---- Structure Knob: Articulated Fold-Out Rear Paint / Tool Shelf ----
  let slot1Parent = rearFrameOffset;
  let slot1Pos = toRearLocal([0, L.trayHingeY + 0.02 * S, rearZAtY(L.trayHingeY)]);

  if (L.hasPaintTray) {
    const trayLocal = toRearLocal([0, L.trayHingeY, rearZAtY(L.trayHingeY)]);
    const trayPivot = markNamedPart(mountPivotAtLocal('paint_tray_pivot', rearFrameOffset, trayLocal, {
      role: 'paint_tray_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 86] },
      defaultOpenRatio: foldAmount
    }));
    const trayOffset = makeOffsetGroup(trayPivot, 'paint_tray_offset', { rot: [foldAmount * 1.42, 0, 0] });

    const trayW = halfWAtY(L.trayHingeY) * 2 - L.railThickX * 0.9;
    const trayGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(trayW, L.trayH, L.trayD, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' })
    );
    const trayMesh = markNamedPart(makeMesh('paint_tray_shelf', trayGeo, matStepMetal));
    trayMesh.position.set(0, 0, -L.trayD * 0.5 - 0.006 * S);
    trayOffset.add(trayMesh);
    trayGeo.dispose();

    const canIndentGeo = makeLatheProfile([
      [0.072 * S, 0],
      [0.080 * S, 0],
      [0.080 * S, 0.008 * S],
      [0.072 * S, 0.008 * S],
      [0.072 * S, 0]
    ], 18);
    const canIndent = makeMesh('paint_tray_can_ring', canIndentGeo, matHardware);
    canIndent.position.set(0, L.trayH * 0.5 - 0.008 * S, -L.trayD * 0.5 - 0.006 * S);
    trayOffset.add(canIndent);
    canIndentGeo.dispose();

    const hookPts = [
      [trayW * 0.44, 0, -L.trayD * 0.45],
      [trayW * 0.54, -0.014 * S, -L.trayD * 0.45],
      [trayW * 0.54, -0.048 * S, -L.trayD * 0.45],
      [trayW * 0.48, -0.056 * S, -L.trayD * 0.45]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0055 * S, 12, 8);
    const hookMesh = makeMesh('paint_tray_bucket_hook', hookGeo, matHardware);
    trayOffset.add(hookMesh);
    hookGeo.dispose();

    slot1Parent = trayOffset;
    slot1Pos = [0, L.trayH * 0.5 + 0.002 * S, -L.trayD * 0.5 - 0.006 * S];
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.topCapY + L.topCapH * 0.5 - 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', slot1Parent, slot1Pos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, upperStepPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ladder_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rearFrameOffset, {
    name: 'col_ladder_rear_frame',
    type: 'box',
    parentNode: rearFramePivot,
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