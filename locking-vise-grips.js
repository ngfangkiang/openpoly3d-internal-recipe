// Asset: locking_vise_grips | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Compound-lever locking pliers with articulated upper jaw, lever handle, quick-release trigger & knurled screw.

export const meta = {
  id: 'locking_vise_grips',
  name: 'Locking Vise Grips',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'equippable_tool', 'customizable_colorway'],
  sceneTags: ['tool', 'workshop', 'pliers', 'vise', 'clamp', 'crafting', 'industrial', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Primary hand grip anchor along the fixed lower handle spine',
    interior_socket: 'Clamping throat between upper and lower serrated jaws for bolts, pipes, or small props',
    top_stack: 'Upper lever spine anchor for stacking small workshop tags or indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_chrome',
      options: ['classic_chrome', 'industrial_hazard', 'forged_black']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    toolLength: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    jawStyle: {
      type: 'select',
      group: 'structure',
      default: 'curved_serrated',
      options: ['curved_serrated', 'long_needle', 'wide_clamp']
    },
    hasGripSleeves: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Classic Chrome 10WR',
      values: {
        colorway: 'classic_chrome',
        accentColor: '',
        toolLength: 0.72,
        jawStyle: 'curved_serrated',
        hasGripSleeves: true,
        openAmount: 0.2,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Bare Forged Needle-Nose',
      values: {
        colorway: 'forged_black',
        accentColor: '',
        toolLength: 0.56,
        jawStyle: 'long_needle',
        hasGripSleeves: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Wide-Jaw C-Clamp',
      values: {
        colorway: 'industrial_hazard',
        accentColor: '',
        toolLength: 0.92,
        jawStyle: 'wide_clamp',
        hasGripSleeves: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night-Shift Torque Lock',
      values: {
        colorway: 'forged_black',
        accentColor: '#00E5FF',
        toolLength: 0.76,
        jawStyle: 'curved_serrated',
        hasGripSleeves: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Hazard Long-Reach Pliers',
      values: {
        colorway: 'industrial_hazard',
        accentColor: '#FF9E2C',
        toolLength: 0.80,
        jawStyle: 'long_needle',
        hasGripSleeves: true,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'heavy_bench_vise',
    'adjustable_pipe_wrench',
    'workshop_steel_toolbox',
    'ratchet_socket_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_chrome', 'industrial_hazard', 'forged_black'], 'classic_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const toolLength = clamp(options.toolLength, 0.56, 0.92, 0.72);
  const jawStyle = pick(options.jawStyle, ['curved_serrated', 'long_needle', 'wide_clamp'], 'curved_serrated');
  const hasGripSleeves = options.hasGripSleeves !== undefined ? Boolean(options.hasGripSleeves) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, toolLength, jawStyle, hasGripSleeves, openAmount, nightMode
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
    classic_chrome: {
      steel: '#B8C4D0',
      jaw: '#5B6572',
      brass: '#D4A24C',
      grip: '#2660A4',
      release: '#D94336',
      glow: '#00E5FF'
    },
    industrial_hazard: {
      steel: '#9AA6B2',
      jaw: '#3E454F',
      brass: '#E2AC3E',
      grip: '#E8A317',
      release: '#2B3038',
      glow: '#FF9E2C'
    },
    forged_black: {
      steel: '#49515C',
      jaw: '#2F353E',
      brass: '#C99642',
      grip: '#C93B4B',
      release: '#D4A24C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_chrome;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = toolLength / 0.72;
  const bodyW = 0.062 * S;
  const jawW = 0.042 * S;
  const cheekW = 0.011 * S;
  const baseFloorY = hasGripSleeves ? 0.016 * S : 0.008 * S;
  const screwY = baseFloorY + 0.036 * S;
  const screwTailZ = -0.325 * S;
  const jawPivotY = baseFloorY + 0.078 * S;
  const jawPivotZ = 0.088 * S;
  const leverPivotY = baseFloorY + 0.116 * S;
  const leverPivotZ = 0.024 * S;
  const jawReachZ = jawStyle === 'long_needle' ? 0.375 * S : (jawStyle === 'wide_clamp' ? 0.345 * S : 0.315 * S);
  const rRivet = 0.014 * S;
  const rScrew = 0.016 * S;
  const rKnob = 0.028 * S;
  const rSpring = 0.012 * S;

  const L = strictLayout({
    S, bodyW, jawW, cheekW, baseFloorY, screwY, screwTailZ,
    jawPivotY, jawPivotZ, leverPivotY, leverPivotZ, jawReachZ,
    rRivet, rScrew, rKnob, rSpring,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matSteel = makeMat('mat_vise_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matJaw = makeMat('mat_vise_jaw', 'metal_hardware', {
    color: pal.jaw, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_vise_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'knurled_grip'
  });
  const matGrip = makeMat('mat_vise_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matRelease = makeMat('mat_vise_release', 'secondary_trim', {
    color: pal.release, roughness: 0.44, metalness: 0.08, microKind: 'knurled_grip'
  });
  const matIndicator = makeMat('mat_vise_indicator', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_chrome;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vise_steel) matByName.mat_vise_steel.color.set(p.steel);
    if (matByName.mat_vise_jaw) matByName.mat_vise_jaw.color.set(p.jaw);
    if (matByName.mat_vise_brass) matByName.mat_vise_brass.color.set(p.brass);
    if (matByName.mat_vise_grip) matByName.mat_vise_grip.color.set(p.grip);
    if (matByName.mat_vise_release) matByName.mat_vise_release.color.set(p.release);
    if (matByName.mat_vise_indicator) {
      matByName.mat_vise_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_vise_indicator, gHex, 0.22);
      setNightEmissive(matByName.mat_vise_indicator, gHex, 1.45);
    }
  });

  // 1. Fixed Lower Handle Spine (stamped steel channel resting cleanly on bottom)
  const fixedHandlePts = [
    [-0.325 * S, L.baseFloorY + 0.012 * S],
    [-0.180 * S, L.baseFloorY],
    [0.020 * S, L.baseFloorY + 0.004 * S],
    [0.145 * S, L.baseFloorY + 0.024 * S],
    [0.155 * S, L.baseFloorY + 0.068 * S],
    [0.080 * S, L.baseFloorY + 0.088 * S],
    [-0.035 * S, L.baseFloorY + 0.068 * S],
    [-0.210 * S, L.baseFloorY + 0.056 * S],
    [-0.325 * S, L.baseFloorY + 0.060 * S]
  ];
  const fixedHandleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    fixedHandlePts, L.bodyW, 0.005 * S,
    { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ), 0.12);
  const fixedHandleMesh = markNamedPart(makeMesh('vise_fixed_handle', fixedHandleGeo, matSteel));
  animGroup.add(fixedHandleMesh);
  fixedHandleGeo.dispose();

  // Side cheek reinforcement plates framing the jaw pivot throat
  const cheekPts = [
    [-0.020 * S, L.baseFloorY + 0.026 * S],
    [0.135 * S, L.baseFloorY + 0.030 * S],
    [0.142 * S, L.jawPivotY + 0.030 * S],
    [0.072 * S, L.jawPivotY + 0.036 * S],
    [-0.015 * S, L.baseFloorY + 0.076 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    cheekPts, L.cheekW, 0.003 * S,
    { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ), 0.14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`vise_cheek_${tag}`, cheekGeo, matSteel);
    cheek.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.42), 0, 0);
    animGroup.add(cheek);

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.020 * S, 0.044 * S, 0.003 * S, 1, 2.6));
    const bezel = makeMesh(`vise_torque_bezel_${tag}`, bezelGeo, matJaw);
    bezel.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.90), L.baseFloorY + 0.056 * S, 0.038 * S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const pipGeo = makeRoundedBox(0.006 * S, 0.010 * S, 0.026 * S, 0.002 * S, 1, 2.4);
    const pip = makeMesh(`vise_torque_pip_${tag}`, pipGeo, matIndicator, false);
    pip.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.90 + 0.003 * S), L.baseFloorY + 0.056 * S, 0.038 * S);
    animGroup.add(pip);
    pipGeo.dispose();
  }
  cheekGeo.dispose();

  // Embossed industrial spec plate decal on both flanks of fixed handle
  const specDecalMat = makeCanvasDecal('mat_vise_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VISE-LOCK', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CR-V 10WR  MAX-GRIP', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30 });

  for (const face of ['+x', '-x']) {
    mountSurfaceDecal(`vise_spec_decal_${face === '+x' ? 'l' : 'r'}`, fixedHandleMesh, specDecalMat, [0.13 * S, 0.036 * S], {
      face,
      offsetUV: [0.06 * S, -0.006 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 2. Fixed Lower Jaw (nested cleanly inside cheek plates)
  const lowerJawPts = jawStyle === 'long_needle'
    ? [
        [0.095 * S, L.baseFloorY + 0.022 * S],
        [0.240 * S, L.baseFloorY + 0.032 * S],
        [L.jawReachZ, L.baseFloorY + 0.056 * S],
        [L.jawReachZ - 0.012 * S, L.baseFloorY + 0.072 * S],
        [0.220 * S, L.baseFloorY + 0.068 * S],
        [0.105 * S, L.baseFloorY + 0.068 * S]
      ]
    : jawStyle === 'wide_clamp'
      ? [
          [0.095 * S, L.baseFloorY + 0.018 * S],
          [0.245 * S, L.baseFloorY + 0.006 * S],
          [L.jawReachZ, L.baseFloorY + 0.028 * S],
          [L.jawReachZ, L.baseFloorY + 0.062 * S],
          [0.295 * S, L.baseFloorY + 0.064 * S],
          [0.235 * S, L.baseFloorY + 0.036 * S],
          [0.145 * S, L.baseFloorY + 0.044 * S],
          [0.100 * S, L.baseFloorY + 0.066 * S]
        ]
      : [
          [0.095 * S, L.baseFloorY + 0.020 * S],
          [0.235 * S, L.baseFloorY + 0.020 * S],
          [L.jawReachZ, L.baseFloorY + 0.046 * S],
          [L.jawReachZ - 0.010 * S, L.baseFloorY + 0.074 * S],
          [0.258 * S, L.baseFloorY + 0.068 * S],
          [0.205 * S, L.baseFloorY + 0.052 * S],
          [0.155 * S, L.baseFloorY + 0.066 * S],
          [0.102 * S, L.baseFloorY + 0.072 * S]
        ];

  const lowerJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    lowerJawPts, L.jawW, 0.004 * S,
    { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }
  ), 0.15);
  const lowerJawMesh = markNamedPart(makeMesh('vise_fixed_jaw', lowerJawGeo, matJaw));
  animGroup.add(lowerJawMesh);
  lowerJawGeo.dispose();

  if (jawStyle === 'wide_clamp') {
    const padGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.024 * S, 0.014 * S],
      [0.010 * S, 0.016 * S], [0.010 * S, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const lowerPad = markNamedPart(makeMesh('vise_lower_swivel_pad', padGeo, matBrass));
    lowerPad.rotation.x = Math.PI;
    lowerPad.position.set(0, L.baseFloorY + 0.076 * S, L.jawReachZ - 0.026 * S);
    animGroup.add(lowerPad);
    padGeo.dispose();
  } else {
    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.010 * S, -0.006 * S], [0.010 * S, -0.006 * S], [0, 0.010 * S]],
      L.jawW * 0.84, 0.0018 * S, { axis: 'x', cornerRadius: 0.0015 * S, bevelSegments: 1 }
    ), 0.10);
    const toothCount = jawStyle === 'long_needle' ? 6 : 5;
    const zStart = 0.165 * S;
    const zEnd = L.jawReachZ - 0.032 * S;
    for (let i = 0; i < toothCount; i++) {
      const t = i / (toothCount - 1);
      const tz = zStart + (zEnd - zStart) * t;
      const curveDip = jawStyle === 'curved_serrated' ? Math.sin(t * Math.PI) * 0.012 * S : 0;
      const tooth = makeMesh(`vise_lower_tooth_${i + 1}`, toothGeo, matSteel);
      tooth.position.set(0, L.baseFloorY + 0.068 * S - curveDip, tz);
      animGroup.add(tooth);
    }
    toothGeo.dispose();
  }

  // 3. Tail Threaded Collar & Knurled Tension Adjustment Screw (adjust_screw_pivot)
  const collarGeo = makeLatheProfile([
    [0, -0.018 * S], [0.024 * S, -0.018 * S], [0.026 * S, -0.012 * S],
    [0.026 * S, 0.016 * S], [0.022 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const screwCollar = markNamedPart(makeMesh('vise_screw_collar', collarGeo, matJaw));
  screwCollar.rotation.x = Math.PI * 0.5;
  screwCollar.position.set(0, L.screwY, L.screwTailZ);
  animGroup.add(screwCollar);
  collarGeo.dispose();

  const screwPivot = markNamedPart(mountPivotAtLocal('adjust_screw_pivot', animGroup, [0, L.screwY, L.screwTailZ], {
    role: 'rotary_knob',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const shaftPts = [[0, -0.055 * S], [L.rScrew * 0.85, -0.055 * S]];
  for (let i = 0; i < 6; i++) {
    const y0 = -0.045 * S + i * 0.018 * S;
    shaftPts.push([L.rScrew * 0.78, y0], [L.rScrew, y0 + 0.008 * S], [L.rScrew * 0.78, y0 + 0.016 * S]);
  }
  shaftPts.push([L.rScrew * 0.85, 0.072 * S], [0, 0.072 * S]);
  const shaftGeo = makeLatheProfile(shaftPts, 12);
  const screwShaft = makeMesh('adjust_screw_shaft', shaftGeo, matBrass);
  screwShaft.rotation.x = -Math.PI * 0.5;
  screwPivot.add(screwShaft);
  shaftGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.78, 0], [L.rKnob, 0.008 * S],
    [L.rKnob, 0.046 * S], [L.rKnob * 0.88, 0.056 * S],
    [L.rKnob * 0.45, 0.056 * S], [L.rKnob * 0.42, 0.046 * S], [0, 0.046 * S]
  ], 16);
  const screwKnob = markNamedPart(makeMesh('adjust_screw_knob', knobGeo, matBrass));
  screwKnob.rotation.x = -Math.PI * 0.5;
  screwKnob.position.set(0, 0, -0.050 * S);
  screwPivot.add(screwKnob);
  knobGeo.dispose();

  const hexCapGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.46, 0], [L.rKnob * 0.46, 0.012 * S], [0, 0.012 * S]
  ], 6);
  const screwHex = makeMesh('adjust_screw_hex', hexCapGeo, matJaw);
  screwHex.rotation.x = -Math.PI * 0.5;
  screwHex.position.set(0, 0, -0.098 * S);
  screwPivot.add(screwHex);
  hexCapGeo.dispose();

  // 4. Heavy Main Rivets & Internal Coil Tension Spring
  const rivetHalfW = L.bodyW * 0.5 + L.cheekW + 0.008 * S;
  const rivetGeo = makeLatheProfile([
    [0, -rivetHalfW], [L.rRivet * 1.15, -rivetHalfW + 0.004 * S], [L.rRivet * 1.25, -rivetHalfW + 0.010 * S],
    [L.rRivet * 0.88, -rivetHalfW + 0.014 * S], [L.rRivet * 0.88, rivetHalfW - 0.014 * S],
    [L.rRivet * 1.25, rivetHalfW - 0.010 * S], [L.rRivet * 1.15, rivetHalfW - 0.004 * S], [0, rivetHalfW]
  ], 12);
  const mainRivet = markNamedPart(makeMesh('vise_main_rivet', rivetGeo, matBrass));
  mainRivet.rotation.z = Math.PI * 0.5;
  mainRivet.position.set(0, L.jawPivotY, L.jawPivotZ);
  animGroup.add(mainRivet);

  const leverRivet = makeMesh('vise_lever_rivet', rivetGeo, matBrass);
  leverRivet.rotation.z = Math.PI * 0.5;
  leverRivet.position.set(0, L.leverPivotY, L.leverPivotZ);
  animGroup.add(leverRivet);
  rivetGeo.dispose();

  const springPts = [];
  const springTurns = 6;
  const springSamples = 36;
  for (let i = 0; i <= springSamples; i++) {
    const t = i / springSamples;
    const ang = t * springTurns * Math.PI * 2;
    const sx = Math.cos(ang) * L.rSpring;
    const sy = L.baseFloorY + 0.056 * S + t * 0.044 * S + Math.sin(ang) * L.rSpring;
    const sz = -0.105 * S + t * 0.140 * S;
    springPts.push([sx, sy, sz]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0042 * S, 36, 6, { profile: 'round' });
  const coilSpring = markNamedPart(makeMesh('vise_coil_spring', springGeo, matBrass));
  animGroup.add(coilSpring);
  springGeo.dispose();

  // 5. Articulated Upper Jaw (jaw_upper_pivot -> jaw_upper_offset, opens UPWARD around -X)
  const jawUpperPivot = markNamedPart(mountPivotAtLocal('jaw_upper_pivot', animGroup, [0, L.jawPivotY, L.jawPivotZ], {
    role: 'jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 0] },
    defaultOpenRatio: openAmount
  }));
  const jawUpperOffset = makeOffsetGroup(jawUpperPivot, 'jaw_upper_offset', { rot: [-openAmount * 0.54, 0, 0] });

  const relReachZ = L.jawReachZ - L.jawPivotZ;
  const upperJawPts = jawStyle === 'long_needle'
    ? [
        [-0.048 * S, -0.022 * S],
        [0.045 * S, -0.012 * S],
        [relReachZ, -0.008 * S],
        [relReachZ - 0.008 * S, 0.012 * S],
        [0.095 * S, 0.036 * S],
        [-0.035 * S, 0.048 * S],
        [-0.068 * S, 0.034 * S]
      ]
    : jawStyle === 'wide_clamp'
      ? [
          [-0.048 * S, -0.020 * S],
          [0.055 * S, 0.022 * S],
          [0.155 * S, 0.036 * S],
          [relReachZ - 0.035 * S, 0.002 * S],
          [relReachZ, 0.004 * S],
          [relReachZ - 0.004 * S, 0.048 * S],
          [0.160 * S, 0.078 * S],
          [0.025 * S, 0.064 * S],
          [-0.068 * S, 0.040 * S]
        ]
      : [
          [-0.048 * S, -0.020 * S],
          [0.055 * S, -0.004 * S],
          [0.115 * S, 0.014 * S],
          [0.175 * S, -0.002 * S],
          [relReachZ, -0.004 * S],
          [relReachZ - 0.008 * S, 0.032 * S],
          [0.140 * S, 0.054 * S],
          [0.015 * S, 0.050 * S],
          [-0.068 * S, 0.038 * S]
        ];

  const upperJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    upperJawPts, L.jawW, 0.004 * S,
    { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }
  ), 0.15);
  const upperJawMesh = markNamedPart(makeMesh('vise_upper_jaw', upperJawGeo, matJaw));
  jawUpperOffset.add(upperJawMesh);
  upperJawGeo.dispose();

  if (jawStyle === 'wide_clamp') {
    const upPadGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.024 * S, 0.014 * S],
      [0.010 * S, 0.016 * S], [0.010 * S, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const upperPad = markNamedPart(makeMesh('vise_upper_swivel_pad', upPadGeo, matBrass));
    upperPad.position.set(0, -0.010 * S, relReachZ - 0.024 * S);
    jawUpperOffset.add(upperPad);
    upPadGeo.dispose();
  } else {
    const upToothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.010 * S, 0.006 * S], [0.010 * S, 0.006 * S], [0, -0.010 * S]],
      L.jawW * 0.84, 0.0018 * S, { axis: 'x', cornerRadius: 0.0015 * S, bevelSegments: 1 }
    ), 0.10);
    const upCount = jawStyle === 'long_needle' ? 6 : 5;
    const uzStart = 0.078 * S;
    const uzEnd = relReachZ - 0.028 * S;
    for (let i = 0; i < upCount; i++) {
      const t = i / (upCount - 1);
      const tz = uzStart + (uzEnd - uzStart) * t;
      const archLift = jawStyle === 'curved_serrated' ? Math.sin(t * Math.PI) * 0.014 * S : 0;
      const tooth = makeMesh(`vise_upper_tooth_${i + 1}`, upToothGeo, matSteel);
      tooth.position.set(0, -0.002 * S + archLift, tz);
      jawUpperOffset.add(tooth);
    }
    upToothGeo.dispose();
  }

  // 6. Articulated Upper Lever Handle (lever_pivot -> lever_offset, opens UPWARD around +X)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverPivotY, L.leverPivotZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 48] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.64, 0, 0] });

  const leverPts = [
    [0.022 * S, -0.016 * S],
    [0.026 * S, 0.022 * S],
    [-0.065 * S, 0.044 * S],
    [-0.220 * S, 0.062 * S],
    [-0.355 * S, 0.056 * S],
    [-0.365 * S, 0.022 * S],
    [-0.220 * S, 0.016 * S],
    [-0.085 * S, 0.004 * S]
  ];
  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    leverPts, L.bodyW * 0.94, 0.005 * S,
    { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ), 0.13);
  const leverMesh = markNamedPart(makeMesh('vise_upper_lever', leverGeo, matSteel));
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  // Internal compound toggle link bar bridging lever handle to fixed screw channel
  const toggleLink = markNamedPart(makeStrutBetween(
    'vise_toggle_link',
    [0, 0.014 * S, -0.105 * S],
    [0, -0.064 * S, -0.255 * S],
    [0.012 * S, 0.010 * S],
    matJaw,
    { embed: 0.012 * S, radialSeg: 8, parent: leverOffset }
  ));

  const togglePinGeo = makeLatheProfile([
    [0, -(L.bodyW * 0.56)], [0.009 * S, -(L.bodyW * 0.56)],
    [0.009 * S, L.bodyW * 0.56], [0, L.bodyW * 0.56]
  ], 10);
  const togglePin = makeMesh('vise_toggle_rivet', togglePinGeo, matBrass);
  togglePin.rotation.z = Math.PI * 0.5;
  togglePin.position.set(0, 0.014 * S, -0.105 * S);
  leverOffset.add(togglePin);
  togglePinGeo.dispose();

  // 7. Quick-Release Trigger Lever (nested under leverOffset)
  const releasePivot = markNamedPart(mountPivotAtLocal('release_lever_pivot', leverOffset, [0, 0.012 * S, -0.155 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 14] }
  }));
  const releaseOffset = makeOffsetGroup(releasePivot, 'release_lever_offset', { rot: [-openAmount * 0.18, 0, 0] });

  const releasePts = [
    [0.020 * S, -0.006 * S],
    [0.022 * S, 0.012 * S],
    [-0.085 * S, 0.006 * S],
    [-0.145 * S, -0.016 * S],
    [-0.152 * S, -0.032 * S],
    [-0.105 * S, -0.026 * S],
    [-0.040 * S, -0.012 * S]
  ];
  const releaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    releasePts, L.bodyW * 0.56, 0.0035 * S,
    { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }
  ), 0.14);
  const releaseMesh = markNamedPart(makeMesh('vise_release_lever', releaseGeo, matRelease));
  releaseOffset.add(releaseMesh);
  releaseGeo.dispose();

  const padThumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, 0.016 * S, 0.036 * S, 0.004 * S, 2, 2.5));
  const releasePad = makeMesh('vise_release_pad', padThumbGeo, matRelease);
  releasePad.position.set(0, -0.024 * S, -0.132 * S);
  releasePad.rotation.x = 0.28;
  releaseOffset.add(releasePad);
  padThumbGeo.dispose();

  const relPinGeo = makeLatheProfile([
    [0, -(L.bodyW * 0.54)], [0.007 * S, -(L.bodyW * 0.54)],
    [0.007 * S, L.bodyW * 0.54], [0, L.bodyW * 0.54]
  ], 10);
  const relPin = makeMesh('vise_release_rivet', relPinGeo, matBrass);
  relPin.rotation.z = Math.PI * 0.5;
  leverOffset.add(relPin);
  relPin.position.set(0, 0.012 * S, -0.155 * S);
  relPinGeo.dispose();

  // 8. Optional Cushioned Ergonomic Rubber Grip Sleeves (hasGripSleeves)
  if (hasGripSleeves) {
    const lowerSleevePts = [
      [-0.298 * S, L.baseFloorY - 0.006 * S],
      [-0.165 * S, L.baseFloorY - 0.010 * S],
      [-0.048 * S, L.baseFloorY - 0.006 * S],
      [-0.042 * S, L.baseFloorY + 0.056 * S],
      [-0.175 * S, L.baseFloorY + 0.050 * S],
      [-0.298 * S, L.baseFloorY + 0.052 * S]
    ];
    const lowerSleeveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      lowerSleevePts, L.bodyW + 0.018 * S, 0.007 * S,
      { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
    ), 0.08);
    const lowerSleeve = markNamedPart(makeMesh('vise_lower_grip_sleeve', lowerSleeveGeo, matGrip));
    animGroup.add(lowerSleeve);
    lowerSleeveGeo.dispose();

    const upperSleevePts = [
      [-0.082 * S, 0.004 * S],
      [-0.220 * S, 0.012 * S],
      [-0.368 * S, 0.016 * S],
      [-0.376 * S, 0.062 * S],
      [-0.220 * S, 0.072 * S],
      [-0.082 * S, 0.052 * S]
    ];
    const upperSleeveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      upperSleevePts, L.bodyW * 0.94 + 0.018 * S, 0.007 * S,
      { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
    ), 0.08);
    const upperSleeve = markNamedPart(makeMesh('vise_upper_grip_sleeve', upperSleeveGeo, matGrip));
    leverOffset.add(upperSleeve);
    upperSleeveGeo.dispose();

    const ribGeo = makeRoundedBox(L.bodyW + 0.024 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.6);
    for (const [idx, rz] of [-0.115 * S, -0.175 * S, -0.235 * S].entries()) {
      const lowRib = makeMesh(`vise_lower_rib_${idx + 1}`, ribGeo, matRelease);
      lowRib.position.set(0, L.baseFloorY - 0.008 * S, rz);
      animGroup.add(lowRib);

      const upRib = makeMesh(`vise_upper_rib_${idx + 1}`, ribGeo, matRelease);
      upRib.position.set(0, 0.068 * S, rz - 0.035 * S);
      leverOffset.add(upRib);
    }
    ribGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
    const lanyardRing = makeMesh('vise_lanyard_ring', lanyardGeo, matBrass);
    lanyardRing.rotation.y = Math.PI * 0.5;
    lanyardRing.position.set(0, 0.038 * S, -0.378 * S);
    leverOffset.add(lanyardRing);
    lanyardGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('grip', animGroup, [0, L.baseFloorY + 0.034 * S, -0.165 * S], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('interior_socket', animGroup, [0, L.baseFloorY + 0.086 * S, L.jawReachZ - 0.075 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, 0.074 * S, -0.210 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([fixedHandleMesh, lowerJawMesh, screwKnob], {
    name: 'col_vise_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([leverMesh, toggleLink], {
    name: 'col_vise_lever',
    type: 'box',
    parentNode: leverOffset,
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