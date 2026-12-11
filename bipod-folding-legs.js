// Asset: bipod_folding_legs | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mechanical folding-leg bipod with quick-release rail saddle, hinged detent knuckles,
// prismatic telescopic inner legs, live helical tension springs, and level-indicator pod.

export const meta = {
  id: 'bipod_folding_legs',
  name: 'Folding-Leg Mechanical Bipod',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'articulated_folding_legs',
    'telescopic_extension',
    'rail_mount_ready',
    'customizable_colorway'
  ],
  sceneTags: ['bipod', 'folding', 'legs', 'mount', 'hardware', 'stand', 'mechanical', 'support'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top quick-release rail saddle for mounting optics, cameras, or field instruments',
    interior_socket: 'Under-yoke swivel stud for attaching a counterweight hook or lanyard'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_anodized',
      options: ['matte_anodized', 'desert_tan', 'titanium_pro']
    },
    legLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.24,
      max: 0.52,
      step: 0.02
    },
    hasTensionSprings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Anodized Field Bipod',
      values: {
        colorway: 'matte_anodized',
        legLength: 0.36,
        hasTensionSprings: true,
        foldAmount: 0.0,
        extendAmount: 0.35,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Folded Titanium Compact',
      values: {
        colorway: 'titanium_pro',
        legLength: 0.24,
        hasTensionSprings: false,
        foldAmount: 0.85,
        extendAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Extended Desert Tall Bipod',
      values: {
        colorway: 'desert_tan',
        legLength: 0.52,
        hasTensionSprings: true,
        foldAmount: 0.0,
        extendAmount: 1.0,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night-Level Illuminated',
      values: {
        colorway: 'matte_anodized',
        legLength: 0.38,
        hasTensionSprings: true,
        foldAmount: 0.15,
        extendAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Springless Long-Leg Stand',
      values: {
        colorway: 'desert_tan',
        legLength: 0.44,
        hasTensionSprings: false,
        foldAmount: 0.0,
        extendAmount: 0.75,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'spotting_scope_mount',
    'quick_release_rail_clamp',
    'field_tripod_head',
    'hard_equipment_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_anodized', 'desert_tan', 'titanium_pro'], 'matte_anodized');
  const legLength = clamp(options.legLength, 0.24, 0.52, 0.36);
  const hasTensionSprings = options.hasTensionSprings !== undefined ? Boolean(options.hasTensionSprings) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    legLength,
    hasTensionSprings,
    foldAmount,
    extendAmount,
    nightMode,
    scale: scaleVal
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
    matte_anodized: {
      body: '#3A414A',
      trim: '#262B32',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      rubber: '#2B3038',
      led: '#00E5FF'
    },
    desert_tan: {
      body: '#A88E68',
      trim: '#5C4D3B',
      steel: '#A6B0BA',
      brass: '#D8A24A',
      rubber: '#34302B',
      led: '#FF9E2C'
    },
    titanium_pro: {
      body: '#6E7885',
      trim: '#3D444E',
      steel: '#CFD8E2',
      brass: '#E2B455',
      rubber: '#252A30',
      led: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_anodized;

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const outerLen = legLength * 0.58 * S;
  const innerLen = legLength * 0.52 * S;
  const maxExtend = legLength * 0.36 * S;
  const extOffset = extendAmount * maxExtend;
  const footH = 0.044 * S;
  const baseSplayRad = (19 * Math.PI) / 180;
  const activeSplayRad = baseSplayRad * (1 - foldAmount * 0.72);
  const foldAngleRad = foldAmount * (88 * Math.PI) / 180;

  const yokeW = 0.145 * S;
  const yokeH = 0.056 * S;
  const yokeD = 0.095 * S;
  const saddleW = 0.088 * S;
  const saddleH = 0.036 * S;
  const saddleD = 0.135 * S;
  const trunnionX = 0.058 * S;
  const trunnionZ = 0.008 * S;
  const rOuter = 0.0175 * S;
  const rInner = 0.0122 * S;
  const rFoot = 0.024 * S;
  const rPin = 0.0085 * S;
  const rWheel = 0.022 * S;

  const deployedDrop = (outerLen + extOffset + footH) * Math.cos(activeSplayRad) * Math.cos(foldAngleRad);
  const yokeCenterY = Math.max(0.08 * S, deployedDrop + 0.02 * S);
  const saddleCenterY = yokeCenterY + yokeH * 0.5 + saddleH * 0.42;

  const L = strictLayout({
    S, smooth, outerLen, innerLen, maxExtend, extOffset, footH,
    baseSplayRad, activeSplayRad, foldAngleRad,
    yokeW, yokeH, yokeD, saddleW, saddleH, saddleD,
    trunnionX, trunnionZ, rOuter, rInner, rFoot, rPin, rWheel,
    yokeCenterY, saddleCenterY
  });

  const matBody = makeMat('mat_bipod_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.46,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bipod_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.32,
    hdrMetalness: 0.55,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bipod_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_bipod_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bipod_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_bipod_glass', 'glass_clear', {
    color: '#A8E4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.54,
    depthWrite: false
  });
  const matLed = makeMat('mat_bipod_led', 'emissive_core', {
    color: pal.led,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.led,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.led,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.led,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_anodized;
    if (matByName.mat_bipod_body) matByName.mat_bipod_body.color.set(p.body);
    if (matByName.mat_bipod_trim) matByName.mat_bipod_trim.color.set(p.trim);
    if (matByName.mat_bipod_steel) matByName.mat_bipod_steel.color.set(p.steel);
    if (matByName.mat_bipod_brass) matByName.mat_bipod_brass.color.set(p.brass);
    if (matByName.mat_bipod_rubber) matByName.mat_bipod_rubber.color.set(p.rubber);
    if (matByName.mat_bipod_led) {
      matByName.mat_bipod_led.color.set(p.led);
      setDayEmissive(matByName.mat_bipod_led, p.led, 0.16);
      setNightEmissive(matByName.mat_bipod_led, p.led, 1.45);
    }
  });

  // --- Primary: Top Quick-Release Rail Saddle ---
  const saddleProfile = [
    [-L.saddleW * 0.46, -L.saddleH * 0.5],
    [L.saddleW * 0.46, -L.saddleH * 0.5],
    [L.saddleW * 0.52, L.saddleH * 0.15],
    [L.saddleW * 0.44, L.saddleH * 0.5],
    [L.saddleW * 0.24, L.saddleH * 0.5],
    [L.saddleW * 0.20, L.saddleH * 0.18],
    [-L.saddleW * 0.20, L.saddleH * 0.18],
    [-L.saddleW * 0.24, L.saddleH * 0.5],
    [-L.saddleW * 0.44, L.saddleH * 0.5],
    [-L.saddleW * 0.52, L.saddleH * 0.15]
  ];
  const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddleProfile, L.saddleD, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  }));
  const saddleMesh = markNamedPart(makeMesh('bipod_rail_saddle', saddleGeo, matBody));
  saddleMesh.position.set(0, L.saddleCenterY, 0);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  // Rubberized anti-slip rail bed pads + cross-recoil lug
  const padGeo = makeRoundedBox(L.saddleW * 0.34, 0.009 * S, L.saddleD * 0.84, 0.003 * S, 2, L.smooth);
  const railPad = makeMesh('bipod_rail_pad', padGeo, matRubber);
  railPad.position.set(0, L.saddleCenterY + L.saddleH * 0.22, 0);
  animGroup.add(railPad);
  padGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW * 0.42, 0.014 * S, 0.018 * S, 0.003 * S, 2, L.smooth));
  const recoilLug = makeMesh('bipod_recoil_lug', lugGeo, matSteel);
  recoilLug.position.set(0, L.saddleCenterY + L.saddleH * 0.26, 0.016 * S);
  animGroup.add(recoilLug);
  lugGeo.dispose();

  // Clamp jaw cheek plates + hex bolts on right side (-X)
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.saddleH * 0.78, L.saddleD * 0.76, 0.004 * S, 2, L.smooth));
  const jawMesh = makeMesh('bipod_clamp_jaw', jawGeo, matTrim);
  jawMesh.position.set(-L.saddleW * 0.52, L.saddleCenterY + 0.002 * S, 0);
  animGroup.add(jawMesh);
  jawGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.012 * S, 6)));
  for (const [bi, bz] of [-0.036 * S, 0.036 * S].entries()) {
    const bolt = makeMesh(`bipod_clamp_bolt_${bi + 1}`, boltGeo, matBrass);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.position.set(-L.saddleW * 0.58, L.saddleCenterY + 0.002 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Articulated Quick-Release Cam Lever on left side (+X)
  const leverPivot = markNamedPart(mountPivotAtLocal('clamp_lever_pivot', animGroup, [L.saddleW * 0.52, L.saddleCenterY, 0.022 * S], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'clamp_lever_offset', { rot: [0, -0.18, 0] });

  const camDrumGeo = makeLatheProfile([
    [0, -0.014 * S], [0.012 * S, -0.014 * S], [0.014 * S, -0.008 * S],
    [0.014 * S, 0.008 * S], [0.012 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const camDrum = makeMesh('clamp_lever_cam', camDrumGeo, matBrass);
  leverOffset.add(camDrum);
  camDrumGeo.dispose();

  const leverPts = [
    [0, -0.008 * S], [0.016 * S, -0.009 * S], [0.022 * S, -0.056 * S],
    [0.015 * S, -0.074 * S], [0.004 * S, -0.068 * S], [0.006 * S, -0.018 * S]
  ];
  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.014 * S, 0.003 * S, {
    axis: 'y',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  }));
  const leverArm = markNamedPart(makeMesh('clamp_lever_arm', leverArmGeo, matTrim));
  leverArm.position.set(0.006 * S, 0, -0.004 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  // --- Primary: Central Cant/Swivel Yoke Bridge ---
  const yokeProfile = [
    [-L.yokeW * 0.52, -L.yokeH * 0.36],
    [-L.yokeW * 0.34, -L.yokeH * 0.50],
    [L.yokeW * 0.34, -L.yokeH * 0.50],
    [L.yokeW * 0.52, -L.yokeH * 0.36],
    [L.yokeW * 0.48, L.yokeH * 0.24],
    [L.yokeW * 0.28, L.yokeH * 0.50],
    [-L.yokeW * 0.28, L.yokeH * 0.50],
    [-L.yokeW * 0.48, L.yokeH * 0.24]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeProfile, L.yokeD, 0.007 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  }));
  const yokeMesh = markNamedPart(makeMesh('bipod_yoke_body', yokeGeo, matBody));
  yokeMesh.position.set(0, L.yokeCenterY, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  // Flat front badge plate for crisp laser-etched scale decal
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW * 0.54, L.yokeH * 0.62, 0.012 * S, 0.004 * S, 2, L.smooth));
  const badgePlate = makeMesh('bipod_front_badge_plate', badgePlateGeo, matTrim);
  badgePlate.position.set(0, L.yokeCenterY + 0.002 * S, L.yokeD * 0.5 + 0.003 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_bipod_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 3;
    for (let i = 0; i <= 6; i++) {
      const tx = 28 + (i * (w - 56)) / 6;
      const th = i % 3 === 0 ? 22 : 13;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h - 18);
      ctx2d.lineTo(tx, h - 18 - th);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BIPOD-M2', w * 0.5, h * 0.38, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.20, transparent: false });

  mountSurfaceDecal('bipod_scale_decal', badgePlate, matScaleDecal, [L.yokeW * 0.46, L.yokeH * 0.46], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Hero Detail: Rear Knurled Cant-Tension Knob & Swivel Stud
  const cantWheelGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rWheel * 0.55, -0.016 * S], [L.rWheel * 0.65, -0.010 * S],
    [L.rWheel, -0.008 * S], [L.rWheel, 0.008 * S], [L.rWheel * 0.82, 0.014 * S],
    [L.rWheel * 0.42, 0.016 * S], [0, 0.016 * S]
  ], 18);
  const cantWheel = markNamedPart(makeMesh('bipod_cant_wheel', cantWheelGeo, matSteel));
  cantWheel.rotation.x = Math.PI * 0.5;
  cantWheel.position.set(0, L.yokeCenterY - 0.002 * S, -L.yokeD * 0.5 - 0.016 * S);
  animGroup.add(cantWheel);
  cantWheelGeo.dispose();

  const cantCapGeo = makeLatheProfile([
    [0, 0], [L.rWheel * 0.44, 0], [L.rWheel * 0.44, 0.008 * S], [L.rWheel * 0.28, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const cantCap = makeMesh('bipod_cant_cap', cantCapGeo, matBrass);
  cantCap.rotation.x = -Math.PI * 0.5;
  cantCap.position.set(0, L.yokeCenterY - 0.002 * S, -L.yokeD * 0.5 - 0.028 * S);
  animGroup.add(cantCap);
  cantCapGeo.dispose();

  const swivelStudGeo = new THREE.TorusGeometry(0.012 * S, 0.0038 * S, 8, 14);
  const swivelStud = makeMesh('bipod_swivel_stud', swivelStudGeo, matSteel);
  swivelStud.position.set(0, L.yokeCenterY - L.yokeH * 0.52, -0.006 * S);
  animGroup.add(swivelStud);
  swivelStudGeo.dispose();

  // Top-Down & Night Hero Detail: Recessed Bubble-Level & Alignment LED Pod
  const levelPodGeo = makeRecessedPanel(0.056 * S, 0.018 * S, 0.028 * S, 0.006 * S, 0.009 * S, 0.003 * S, { upAxis: '+y' });
  const levelPod = markNamedPart(makeMesh('bipod_level_pod', levelPodGeo, matTrim));
  levelPod.position.set(0, L.saddleCenterY + L.saddleH * 0.16, -L.saddleD * 0.5 - 0.008 * S);
  animGroup.add(levelPod);
  levelPodGeo.dispose();

  const vialCoreGeo = makeRoundedBox(0.036 * S, 0.007 * S, 0.011 * S, 0.003 * S, 2, L.smooth);
  const vialCore = makeMesh('bipod_level_led', vialCoreGeo, matLed, false);
  vialCore.position.set(0, L.saddleCenterY + L.saddleH * 0.19, -L.saddleD * 0.5 - 0.008 * S);
  animGroup.add(vialCore);
  vialCoreGeo.dispose();

  const vialGlassGeo = makeRoundedBox(0.042 * S, 0.010 * S, 0.015 * S, 0.004 * S, 2, L.smooth);
  const vialGlass = makeMesh('bipod_level_glass', vialGlassGeo, matGlass, false);
  vialGlass.position.set(0, L.saddleCenterY + L.saddleH * 0.21, -L.saddleD * 0.5 - 0.008 * S);
  animGroup.add(vialGlass);
  vialGlassGeo.dispose();

  // --- Shared Leg Geometries ---
  const detentArcGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, 0.016 * S], [0.022 * S, 0.014 * S], [0.030 * S, -0.004 * S],
    [0.022 * S, -0.024 * S], [-0.016 * S, -0.022 * S]
  ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }));

  const hingePinGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rPin, -0.024 * S], [L.rPin * 1.18, -0.019 * S],
    [L.rPin * 1.18, 0.019 * S], [L.rPin, 0.024 * S], [0, 0.024 * S]
  ], 14);

  const outerTubeGeo = makeLatheProfile([
    [0, -L.outerLen], [L.rOuter * 1.08, -L.outerLen],
    [L.rOuter * 1.16, -L.outerLen + 0.018 * S], [L.rOuter * 1.04, -L.outerLen + 0.028 * S],
    [L.rOuter, -L.outerLen * 0.18], [L.rOuter * 1.14, -0.018 * S],
    [L.rOuter * 1.14, 0.006 * S], [0, 0.006 * S]
  ], 18);

  const lockCollarGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rOuter * 1.24, -0.022 * S], [L.rOuter * 1.32, -0.014 * S],
    [L.rOuter * 1.32, 0.014 * S], [L.rOuter * 1.24, 0.022 * S], [0, 0.022 * S]
  ], 16);

  const innerShaftGeo = makeLatheProfile([
    [0, -L.innerLen], [L.rInner, -L.innerLen],
    [L.rInner, 0.048 * S], [0, 0.048 * S]
  ], 14);

  const notchRingGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rInner * 1.16, -0.004 * S],
    [L.rInner * 1.16, 0.004 * S], [0, 0.004 * S]
  ], 12);

  const footGeo = makeLatheProfile([
    [0, -L.footH], [L.rFoot * 0.92, -L.footH], [L.rFoot, -L.footH * 0.72],
    [L.rFoot * 0.88, -L.footH * 0.48], [L.rFoot * 0.96, -L.footH * 0.32],
    [L.rFoot * 0.74, -L.footH * 0.12], [L.rInner * 1.25, 0.008 * S], [0, 0.008 * S]
  ], 18);

  const clevisLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.036 * S, 0.038 * S, 0.006 * S, 2, L.smooth));
  const releaseBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, L.smooth));
  const studGeo = makeLatheProfile([
    [0, -0.012 * S], [0.0065 * S, -0.012 * S], [0.0085 * S, -0.006 * S],
    [0.0085 * S, 0.006 * S], [0.0065 * S, 0.012 * S], [0, 0.012 * S]
  ], 10);

  // --- Articulated Left (+X) & Right (-X) Folding & Telescoping Legs ---
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    // Stationary detent quadrant on yoke cheek
    const detentArc = makeMesh(`bipod_detent_arc_${sideTag}`, detentArcGeo, matTrim);
    detentArc.position.set(sgn * (L.trunnionX - 0.018 * S), L.yokeCenterY - 0.004 * S, L.trunnionZ);
    animGroup.add(detentArc);

    // Zeroed folding hinge pivot
    const legPivot = markNamedPart(mountPivotAtLocal(`leg_${sideTag}_pivot`, animGroup, [sgn * L.trunnionX, L.yokeCenterY, L.trunnionZ], {
      role: 'leg_fold_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 5] },
      defaultOpenRatio: foldAmount
    }));

    const legFoldOffset = makeOffsetGroup(legPivot, `leg_${sideTag}_fold_offset`, {
      rot: [-L.foldAngleRad, 0, sgn * L.activeSplayRad]
    });

    // Upper clevis knuckle & brass pivot pin
    const clevisLug = makeMesh(`leg_clevis_${sideTag}`, clevisLugGeo, matBody);
    clevisLug.position.set(0, -0.004 * S, 0);
    legFoldOffset.add(clevisLug);

    const hingePin = makeMesh(`leg_hinge_pin_${sideTag}`, hingePinGeo, matBrass);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, 0, 0);
    legFoldOffset.add(hingePin);

    // Outer anodized upper leg tube + knurled lower lock collar
    const outerTube = markNamedPart(makeMesh(`leg_outer_${sideTag}`, outerTubeGeo, matBody));
    outerTube.position.set(0, -0.012 * S, 0);
    legFoldOffset.add(outerTube);

    const lockCollar = makeMesh(`leg_lock_collar_${sideTag}`, lockCollarGeo, matSteel);
    lockCollar.position.set(0, -L.outerLen - 0.004 * S, 0);
    legFoldOffset.add(lockCollar);

    // Zeroed prismatic telescopic inner-leg pivot
    const extPivot = markNamedPart(mountPivotAtLocal(`leg_${sideTag}_ext_pivot`, legFoldOffset, [0, -L.outerLen, 0], {
      role: 'leg_telescopic_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [-L.maxExtend, 0] },
      defaultOpenRatio: extendAmount
    }));
    const extOffset = makeOffsetGroup(extPivot, `leg_${sideTag}_ext_offset`, [0, 0, 0], [0, -L.extOffset, 0]);

    const innerShaft = markNamedPart(makeMesh(`leg_inner_${sideTag}`, innerShaftGeo, matSteel));
    innerShaft.position.set(0, 0.012 * S, 0);
    extOffset.add(innerShaft);

    // Machined height-index notch rings along inner shaft
    for (let ni = 1; ni <= 4; ni++) {
      const notch = makeMesh(`leg_notch_${sideTag}_${ni}`, notchRingGeo, matTrim);
      notch.position.set(0, -L.innerLen * (0.18 * ni), 0);
      extOffset.add(notch);
    }

    // Chunky rubberized treaded foot pad
    const footMesh = markNamedPart(makeMesh(`leg_foot_${sideTag}`, footGeo, matRubber));
    footMesh.position.set(0, -L.innerLen + 0.006 * S, 0);
    extOffset.add(footMesh);

    const ferruleGeo = makeLatheProfile([
      [0, -0.008 * S], [L.rInner * 1.38, -0.008 * S],
      [L.rInner * 1.38, 0.008 * S], [0, 0.008 * S]
    ], 14);
    const ferrule = makeMesh(`leg_foot_ferrule_${sideTag}`, ferruleGeo, matBrass);
    ferrule.position.set(0, -L.innerLen + 0.010 * S, 0);
    extOffset.add(ferrule);
    ferruleGeo.dispose();

    // Structural toggle: External helical tension springs, anchor studs & release paddles
    if (hasTensionSprings) {
      const releaseBtn = makeMesh(`leg_release_btn_${sideTag}`, releaseBtnGeo, matBrass);
      releaseBtn.position.set(sgn * 0.019 * S, -0.004 * S, 0.012 * S);
      legFoldOffset.add(releaseBtn);

      const qLeg = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(-L.foldAngleRad, 0, sgn * L.activeSplayRad, 'XYZ')
      );
      const localLegAnchor = new THREE.Vector3(sgn * (L.rOuter + 0.006 * S), -L.outerLen * 0.54, 0.010 * S);
      const pLegAnchor = localLegAnchor.clone().applyQuaternion(qLeg).add(
        new THREE.Vector3(sgn * L.trunnionX, L.yokeCenterY, L.trunnionZ)
      );
      const pYokeAnchor = new THREE.Vector3(
        sgn * (L.trunnionX + 0.016 * S),
        L.yokeCenterY + 0.020 * S,
        L.trunnionZ + 0.032 * S
      );

      const upperStud = makeMesh(`spring_stud_top_${sideTag}`, studGeo, matBrass);
      upperStud.rotation.z = Math.PI * 0.5;
      upperStud.position.copy(pYokeAnchor);
      animGroup.add(upperStud);

      const lowerStud = makeMesh(`spring_stud_bot_${sideTag}`, studGeo, matBrass);
      lowerStud.rotation.z = Math.PI * 0.5;
      lowerStud.position.copy(localLegAnchor);
      legFoldOffset.add(lowerStud);

      // Build live helical coil spring embedded between upperStud and lowerStud
      const dir = pLegAnchor.clone().sub(pYokeAnchor);
      const dirN = dir.clone().normalize();
      const refAxis = Math.abs(dirN.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
      const basisU = new THREE.Vector3().crossVectors(dirN, refAxis).normalize();
      const basisV = new THREE.Vector3().crossVectors(dirN, basisU).normalize();

      const springPts = [];
      const coils = 8;
      const samples = 44;
      const rHelix = 0.0085 * S;
      for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        let env = 0;
        if (t > 0.08 && t < 0.92) {
          const rampIn = Math.min(1, (t - 0.08) / 0.10);
          const rampOut = Math.min(1, (0.92 - t) / 0.10);
          env = Math.sin(rampIn * Math.PI * 0.5) * Math.sin(rampOut * Math.PI * 0.5);
        }
        const ang = t * coils * Math.PI * 2;
        const pt = pYokeAnchor.clone().addScaledVector(dir, t)
          .addScaledVector(basisU, Math.cos(ang) * rHelix * env)
          .addScaledVector(basisV, Math.sin(ang) * rHelix * env);
        springPts.push([pt.x, pt.y, pt.z]);
      }

      const springGeo = makeTaperedTube(springPts, 0.0026 * S, 44, 6, { capEnds: true });
      const springMesh = markNamedPart(makeMesh(`leg_tension_spring_${sideTag}`, springGeo, matSteel));
      animGroup.add(springMesh);
      springGeo.dispose();
    }
  }

  detentArcGeo.dispose();
  hingePinGeo.dispose();
  outerTubeGeo.dispose();
  lockCollarGeo.dispose();
  innerShaftGeo.dispose();
  notchRingGeo.dispose();
  footGeo.dispose();
  clevisLugGeo.dispose();
  releaseBtnGeo.dispose();
  studGeo.dispose();

  // --- Standard Sockets & Analytical Collider ---
  addSocket('top_stack', animGroup, [0, L.saddleCenterY + L.saddleH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.yokeCenterY - L.yokeH * 0.56, -0.006 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bipod_assembly',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}