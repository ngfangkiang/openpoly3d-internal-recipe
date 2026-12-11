// Asset: giant_wooden_clothespin | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (zeroed lid_pivot upper jaw + spring torsion arms)
// Features: sculpted dual wooden jaws, helical steel spring coils, brass hardware, wood-burn decals, night studs

export const meta = {
  id: 'giant_wooden_clothespin',
  name: 'Giant Wooden Clothespin',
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
  affordances: ['placeable_floor', 'openable_jaw', 'spring_clamp', 'customizable_colorway'],
  sceneTags: ['clothespin', 'giant', 'wooden', 'prop', 'minigame', 'toy', 'spring', 'clamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front clothesline grip notch between jaws for clamping props, tags, or pickups',
    top_stack: 'Flat upper ridge of the top wooden jaw for stacking small props or tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_birch',
      options: ['natural_birch', 'walnut_workshop', 'painted_toybox']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.30,
      max: 2.10,
      step: 0.05
    },
    hasSideReinforcements: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Birch Clothespin',
      values: {
        colorway: 'natural_birch',
        accentColor: '',
        pinLength: 1.65,
        hasSideReinforcements: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Unbanded Peg',
      values: {
        colorway: 'natural_birch',
        accentColor: '',
        pinLength: 1.30,
        hasSideReinforcements: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Open Walnut Clamp',
      values: {
        colorway: 'walnut_workshop',
        accentColor: '',
        pinLength: 2.10,
        hasSideReinforcements: true,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Workshop Night Clamp',
      values: {
        colorway: 'walnut_workshop',
        accentColor: '#00E5FF',
        pinLength: 1.75,
        hasSideReinforcements: true,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Long Toybox Clothespin',
      values: {
        colorway: 'painted_toybox',
        accentColor: '#FF3B6B',
        pinLength: 1.90,
        hasSideReinforcements: false,
        openAmount: 0.4,
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'giant_safety_pin',
    'wooden_thread_spool',
    'oversized_brass_button',
    'laundry_line_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_birch', 'walnut_workshop', 'painted_toybox'], 'natural_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinLength = clamp(options.pinLength, 1.30, 2.10, 1.65);
  const hasSideReinforcements = options.hasSideReinforcements !== undefined ? Boolean(options.hasSideReinforcements) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    pinLength,
    hasSideReinforcements,
    openAmount,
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
    natural_birch: {
      wood: '#C89962',
      woodDark: '#8F6034',
      grip: '#5A4634',
      spring: '#B8C4D0',
      brass: '#D4A24C',
      gem: '#FF9E2C'
    },
    walnut_workshop: {
      wood: '#734A28',
      woodDark: '#4A2E18',
      grip: '#342A24',
      spring: '#586270',
      brass: '#C9824B',
      gem: '#00E5FF'
    },
    painted_toybox: {
      wood: '#CF4B4B',
      woodDark: '#EBD9B7',
      grip: '#3B4859',
      spring: '#C2CEDB',
      brass: '#E6B84C',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_birch;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const pinL = pinLength * S;
  const halfL = pinL * 0.5;
  const pinW = 0.28 * S;
  const jawMeetY = 0.148 * S;
  const hingeZ = -0.04 * halfL;
  const hingeY = jawMeetY;
  const maxOpenRad = 0.195;
  const rCoil = 0.056 * S;
  const rWire = 0.0155 * S;
  const rAxle = 0.022 * S;
  const rRivet = 0.013 * S;
  const rGem = 0.024 * S;
  const coilOffsetX = pinW * 0.5 + 0.024 * S;
  const notchZ = halfL * 0.64;
  const upperTopLocalY = jawMeetY;
  const L = strictLayout({
    S,
    pinL,
    halfL,
    pinW,
    jawMeetY,
    hingeZ,
    hingeY,
    maxOpenRad,
    rCoil,
    rWire,
    rAxle,
    rRivet,
    rGem,
    coilOffsetX,
    notchZ,
    upperTopLocalY,
    hasSideReinforcements
  });

  const matWood = makeMat('mat_pin_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_pin_wood_dark', 'secondary_trim', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matGrip = makeMat('mat_pin_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSpring = makeMat('mat_pin_spring', 'metal_hardware', {
    color: pal.spring,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_pin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matGem = makeMat('mat_pin_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_birch;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_pin_wood) matByName.mat_pin_wood.color.set(p.wood);
    if (matByName.mat_pin_wood_dark) matByName.mat_pin_wood_dark.color.set(p.woodDark);
    if (matByName.mat_pin_grip) matByName.mat_pin_grip.color.set(p.grip);
    if (matByName.mat_pin_spring) matByName.mat_pin_spring.color.set(p.spring);
    if (matByName.mat_pin_brass) matByName.mat_pin_brass.color.set(p.brass);
    if (matByName.mat_pin_gem) {
      matByName.mat_pin_gem.color.set(gHex);
      setDayEmissive(matByName.mat_pin_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_pin_gem, gHex, 1.45);
    }
  });

  const lowerPts = [
    [-L.halfL, 0.022 * S],
    [-L.halfL * 0.94, 0],
    [L.halfL * 0.92, 0],
    [L.halfL, 0.032 * S],
    [L.halfL, L.jawMeetY - 0.004 * S],
    [L.halfL * 0.80, L.jawMeetY - 0.004 * S],
    [L.halfL * 0.72, L.jawMeetY - 0.052 * S],
    [L.halfL * 0.56, L.jawMeetY - 0.052 * S],
    [L.halfL * 0.48, L.jawMeetY - 0.004 * S],
    [L.halfL * 0.34, L.jawMeetY - 0.004 * S],
    [L.halfL * 0.26, L.jawMeetY - 0.026 * S],
    [L.halfL * 0.08, L.jawMeetY - 0.026 * S],
    [L.hingeZ + 0.06 * L.halfL, L.jawMeetY - 0.008 * S],
    [L.hingeZ + 0.03 * L.halfL, L.jawMeetY - 0.038 * S],
    [L.hingeZ - 0.04 * L.halfL, L.jawMeetY - 0.038 * S],
    [L.hingeZ - 0.08 * L.halfL, L.jawMeetY - 0.018 * S],
    [-L.halfL, 0.068 * S]
  ];
  const lowerJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerPts, L.pinW, 0.012 * S, {
    axis: 'x',
    cornerRadius: 0.005 * S,
    bevelSegments: 2,
    bevelHighlight: 0.12
  }));
  const lowerJawMesh = markNamedPart(makeMesh('lower_jaw_body', lowerJawGeo, matWood));
  animGroup.add(lowerJawMesh);
  lowerJawGeo.dispose();

  const lowerPadGeo = makeRoundedBox(L.pinW * 0.84, 0.014 * S, L.halfL * 0.17, 0.004 * S, 1, 2.5);
  const lowerPad = makeMesh('lower_grip_pad_front', lowerPadGeo, matGrip);
  lowerPad.position.set(0, L.jawMeetY - 0.008 * S, L.halfL * 0.89);
  animGroup.add(lowerPad);
  lowerPadGeo.dispose();

  const lowerInlayGeo = makeRoundedBox(L.pinW * 0.72, 0.014 * S, L.halfL * 0.44, 0.005 * S, 1, 2.4);
  const lowerInlay = makeMesh('lower_handle_inlay', lowerInlayGeo, matWoodDark);
  lowerInlay.position.set(0, 0.092 * S, -L.halfL * 0.56);
  lowerInlay.rotation.x = 0.078;
  animGroup.add(lowerInlay);
  lowerInlayGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.maxOpenRad, 0, 0] });

  const upperPts = [
    [-L.halfL - L.hingeZ, 0.175 * S],
    [-0.08 * L.halfL, 0.018 * S],
    [-0.04 * L.halfL, 0.038 * S],
    [0.03 * L.halfL, 0.038 * S],
    [0.06 * L.halfL, 0.008 * S],
    [L.halfL * 0.08 - L.hingeZ, 0.026 * S],
    [L.halfL * 0.26 - L.hingeZ, 0.026 * S],
    [L.halfL * 0.34 - L.hingeZ, 0.004 * S],
    [L.halfL * 0.48 - L.hingeZ, 0.004 * S],
    [L.halfL * 0.56 - L.hingeZ, 0.052 * S],
    [L.halfL * 0.72 - L.hingeZ, 0.052 * S],
    [L.halfL * 0.80 - L.hingeZ, 0.004 * S],
    [L.halfL - L.hingeZ, 0.004 * S],
    [L.halfL - L.hingeZ, L.jawMeetY - 0.032 * S],
    [L.halfL * 0.92 - L.hingeZ, L.jawMeetY],
    [0.06 * L.halfL, L.jawMeetY],
    [-L.halfL * 0.94 - L.hingeZ, L.jawMeetY + 0.112 * S],
    [-L.halfL - L.hingeZ, L.jawMeetY + 0.088 * S]
  ];
  const upperJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperPts, L.pinW, 0.012 * S, {
    axis: 'x',
    cornerRadius: 0.005 * S,
    bevelSegments: 2,
    bevelHighlight: 0.12
  }));
  const upperJawMesh = markNamedPart(makeMesh('upper_jaw_body', upperJawGeo, matWood));
  lidOffset.add(upperJawMesh);
  upperJawGeo.dispose();

  const upperPadGeo = makeRoundedBox(L.pinW * 0.84, 0.014 * S, L.halfL * 0.17, 0.004 * S, 1, 2.5);
  const upperPad = makeMesh('upper_grip_pad_front', upperPadGeo, matGrip);
  upperPad.position.set(0, 0.008 * S, L.halfL * 0.89 - L.hingeZ);
  lidOffset.add(upperPad);
  upperPadGeo.dispose();

  const upperInlayGeo = makeRoundedBox(L.pinW * 0.72, 0.016 * S, L.halfL * 0.42, 0.005 * S, 1, 2.4);
  const upperInlay = makeMesh('upper_handle_inlay', upperInlayGeo, matWoodDark);
  upperInlay.position.set(0, L.jawMeetY + 0.068 * S, -L.halfL * 0.56 - L.hingeZ);
  upperInlay.rotation.x = 0.145;
  lidOffset.add(upperInlay);
  upperInlayGeo.dispose();

  const axleGeo = new THREE.CylinderGeometry(L.rAxle, L.rAxle, L.pinW + 0.11 * S, 14);
  axleGeo.rotateZ(Math.PI * 0.5);
  const axleMesh = markNamedPart(makeMesh('spring_fulcrum_axle', bakeConvexEdgeHighlight(axleGeo), matSpring));
  axleMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rCoil * 0.66, L.rCoil * 0.72, 0.022 * S, 12));
  capGeo.rotateZ(Math.PI * 0.5);
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const coilPts = [];
    const turns = 2.5;
    const steps = 26;
    const coilSpanX = 0.056 * S;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * Math.PI * 2 * turns;
      const x = sx * (L.pinW * 0.5 + 0.008 * S + t * coilSpanX);
      const y = L.hingeY + Math.sin(ang) * L.rCoil;
      const z = L.hingeZ + Math.cos(ang) * L.rCoil;
      coilPts.push([x, y, z]);
    }
    const coilGeo = bakeConvexEdgeHighlight(makeTaperedTube(coilPts, L.rWire, 34, 8, { capEnds: true }));
    const coilMesh = markNamedPart(makeMesh(`spring_coil_${side}`, coilGeo, matSpring));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const lowerArmPts = [
      [sx * (L.pinW * 0.5 + 0.018 * S), L.hingeY - L.rCoil * 0.85, L.hingeZ + 0.02 * S],
      [sx * (L.pinW * 0.5 + 0.016 * S), 0.048 * S, L.hingeZ + L.halfL * 0.16],
      [sx * (L.pinW * 0.5 + 0.014 * S), 0.014 * S, L.hingeZ + L.halfL * 0.30],
      [sx * (L.pinW * 0.44), 0.010 * S, L.hingeZ + L.halfL * 0.30]
    ];
    const lowerArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(lowerArmPts, L.rWire * 0.92, 16, 8, { capEnds: true }));
    const lowerArm = makeMesh(`spring_arm_lower_${side}`, lowerArmGeo, matSpring);
    animGroup.add(lowerArm);
    lowerArmGeo.dispose();

    const upperArmPts = [
      [sx * (L.pinW * 0.5 + 0.018 * S), L.rCoil * 0.85, 0.02 * S],
      [sx * (L.pinW * 0.5 + 0.016 * S), L.jawMeetY - 0.022 * S, L.halfL * 0.16],
      [sx * (L.pinW * 0.5 + 0.014 * S), L.jawMeetY + 0.008 * S, L.halfL * 0.30],
      [sx * (L.pinW * 0.44), L.jawMeetY + 0.008 * S, L.halfL * 0.30]
    ];
    const upperArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(upperArmPts, L.rWire * 0.92, 16, 8, { capEnds: true }));
    const upperArm = makeMesh(`spring_arm_upper_${side}`, upperArmGeo, matSpring);
    lidOffset.add(upperArm);
    upperArmGeo.dispose();

    const cap = makeMesh(`fulcrum_cap_${side}`, capGeo, matBrass);
    cap.position.set(sx * (L.pinW * 0.5 + 0.068 * S), L.hingeY, L.hingeZ);
    animGroup.add(cap);

    const gem = makeMesh(`fulcrum_gem_${side}`, gemGeo, matGem, false);
    gem.position.set(sx * (L.pinW * 0.5 + 0.084 * S), L.hingeY, L.hingeZ);
    gem.scale.set(0.55, 1.0, 1.0);
    animGroup.add(gem);
  }
  capGeo.dispose();
  gemGeo.dispose();

  const barPtsLower = [
    [-L.pinW * 0.48, 0.010 * S, L.hingeZ + L.halfL * 0.30],
    [L.pinW * 0.48, 0.010 * S, L.hingeZ + L.halfL * 0.30]
  ];
  const lowerBarGeo = bakeConvexEdgeHighlight(makeTaperedTube(barPtsLower, L.rWire * 0.92, 8, 8, { capEnds: true }));
  animGroup.add(makeMesh('spring_bar_lower', lowerBarGeo, matSpring));
  lowerBarGeo.dispose();

  const barPtsUpper = [
    [-L.pinW * 0.48, L.jawMeetY + 0.008 * S, L.halfL * 0.30],
    [L.pinW * 0.48, L.jawMeetY + 0.008 * S, L.halfL * 0.30]
  ];
  const upperBarGeo = bakeConvexEdgeHighlight(makeTaperedTube(barPtsUpper, L.rWire * 0.92, 8, 8, { capEnds: true }));
  lidOffset.add(makeMesh('spring_bar_upper', upperBarGeo, matSpring));
  upperBarGeo.dispose();

  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const stL = makeMesh(`spring_staple_lower_${side}`, stapleGeo, matBrass);
    stL.position.set(sx * L.pinW * 0.28, 0.014 * S, L.hingeZ + L.halfL * 0.30);
    animGroup.add(stL);

    const stU = makeMesh(`spring_staple_upper_${side}`, stapleGeo, matBrass);
    stU.position.set(sx * L.pinW * 0.28, L.jawMeetY + 0.006 * S, L.halfL * 0.30);
    lidOffset.add(stU);
  }
  stapleGeo.dispose();

  if (L.hasSideReinforcements) {
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pinW + 0.018 * S, 0.056 * S, 0.088 * S, 0.008 * S, 1, 3.0));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    const lowerStrapF = markNamedPart(makeMesh('reinforce_band_lower_front', strapGeo, matBrass));
    lowerStrapF.position.set(0, 0.058 * S, L.halfL * 0.42);
    animGroup.add(lowerStrapF);

    const lowerStrapR = makeMesh('reinforce_band_lower_rear', strapGeo, matBrass);
    lowerStrapR.position.set(0, 0.042 * S, -L.halfL * 0.78);
    animGroup.add(lowerStrapR);

    const upperStrapF = markNamedPart(makeMesh('reinforce_band_upper_front', strapGeo, matBrass));
    upperStrapF.position.set(0, L.jawMeetY - 0.048 * S, L.halfL * 0.42 - L.hingeZ);
    lidOffset.add(upperStrapF);

    const upperStrapR = makeMesh('reinforce_band_upper_rear', strapGeo, matBrass);
    upperStrapR.position.set(0, L.jawMeetY + 0.058 * S, -L.halfL * 0.78 - L.hingeZ);
    upperStrapR.rotation.x = 0.145;
    lidOffset.add(upperStrapR);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const r1 = makeMesh(`rivet_lower_f_${side}`, rivetGeo, matSpring);
      r1.position.set(sx * (L.pinW * 0.5 + 0.010 * S), 0.058 * S, L.halfL * 0.42);
      animGroup.add(r1);

      const r2 = makeMesh(`rivet_lower_r_${side}`, rivetGeo, matSpring);
      r2.position.set(sx * (L.pinW * 0.5 + 0.010 * S), 0.042 * S, -L.halfL * 0.78);
      animGroup.add(r2);

      const r3 = makeMesh(`rivet_upper_f_${side}`, rivetGeo, matSpring);
      r3.position.set(sx * (L.pinW * 0.5 + 0.010 * S), L.jawMeetY - 0.048 * S, L.halfL * 0.42 - L.hingeZ);
      lidOffset.add(r3);

      const r4 = makeMesh(`rivet_upper_r_${side}`, rivetGeo, matSpring);
      r4.position.set(sx * (L.pinW * 0.5 + 0.010 * S), L.jawMeetY + 0.058 * S, -L.halfL * 0.78 - L.hingeZ);
      lidOffset.add(r4);
    }

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.8));
    const hangBracket = markNamedPart(makeMesh('rear_hang_bracket', bracketGeo, matBrass));
    hangBracket.position.set(0, 0.042 * S, -L.halfL - 0.006 * S);
    animGroup.add(hangBracket);

    const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, 16));
    ringGeo.rotateX(Math.PI * 0.5);
    const hangRing = markNamedPart(makeMesh('rear_hang_ring', ringGeo, matSpring));
    hangRing.position.set(0, 0.042 * S, -L.halfL - 0.056 * S);
    animGroup.add(hangRing);

    strapGeo.dispose();
    rivetGeo.dispose();
    bracketGeo.dispose();
    ringGeo.dispose();
  }

  const matBrandDecal = makeCanvasDecal('mat_pin_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2311';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#5E3A1E';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#3B2311';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GIANT PIN CO.', w * 0.5, h * 0.39, w - 48);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY SPRING · NO. 7', w * 0.5, h * 0.68, w - 48);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('upper_brand_decal', upperJawMesh, matBrandDecal, [L.pinW * 0.72, L.halfL * 0.34], {
    face: '+y',
    offsetUV: [0, -L.halfL * 0.52],
    surfaceOffset: 0.0045 * S,
    rollDeg: 90,
    parent: lidOffset
  });

  const matSerialDecal = makeCanvasDecal('mat_pin_serial_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2311';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3B2311';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PAT. 1887', w * 0.5, h * 0.52, w - 32);
  }, { width: 192, height: 64, roughness: 0.74, metalness: 0.04 });

  mountSurfaceDecal('lower_serial_decal', lowerJawMesh, matSerialDecal, [L.halfL * 0.34, 0.056 * S], {
    face: '+x',
    offsetUV: [L.halfL * 0.62, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  addSocket('interior_socket', animGroup, [0, L.jawMeetY, L.notchZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.upperTopLocalY + 0.004 * S, L.halfL * 0.54 - L.hingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(lowerJawMesh, {
    name: 'col_clothespin_lower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(upperJawMesh, {
    name: 'col_clothespin_upper',
    type: 'box',
    parentNode: lidOffset,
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