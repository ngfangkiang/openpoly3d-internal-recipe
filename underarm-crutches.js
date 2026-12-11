// Asset: underarm_crutches | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Pair of ergonomic telescoping underarm (axillary) crutches with contoured cushions,
// twin S-curved bows, height-adjustable prismatic slides, safety reflectors, and optional carry pouch.

export const meta = {
  id: 'underarm_crutches',
  name: 'Underarm Crutches',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'height_adjustable', 'medical_mobility_aid', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'crutches', 'mobility', 'rehab', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    grip_l: 'Left crutch ergonomic handgrip center for character hand or hanging tag attachment',
    grip_r: 'Right crutch ergonomic handgrip center for character hand or hanging tag attachment',
    pouch_slot: 'Outer side rail accessory mount on the left crutch for pouches or clinic tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_alu',
      options: ['clinical_alu', 'classic_oak', 'pediatric_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crutchHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.95,
      max: 1.45,
      step: 0.05
    },
    hasCarryPouch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extensionAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Aluminum Pair',
      values: {
        colorway: 'clinical_alu',
        accentColor: '',
        crutchHeight: 1.22,
        hasCarryPouch: true,
        extensionAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Youth Compact Crutches',
      values: {
        colorway: 'pediatric_teal',
        accentColor: '',
        crutchHeight: 0.95,
        hasCarryPouch: false,
        extensionAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Tall Extended Oak Pair',
      values: {
        colorway: 'classic_oak',
        accentColor: '',
        crutchHeight: 1.45,
        hasCarryPouch: true,
        extensionAmount: 0.8,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night Safety Reflectors',
      values: {
        colorway: 'clinical_alu',
        accentColor: '#00E5FF',
        crutchHeight: 1.25,
        hasCarryPouch: true,
        extensionAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Classic Bare Wood Pair',
      values: {
        colorway: 'classic_oak',
        accentColor: '#FF9E2C',
        crutchHeight: 1.15,
        hasCarryPouch: false,
        extensionAmount: 0.6,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'hospital_wheelchair',
    'clinic_iv_drip_stand',
    'hospital_bedside_cabinet',
    'medical_first_aid_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_alu', 'classic_oak', 'pediatric_teal'], 'clinical_alu');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crutchHeight = clamp(options.crutchHeight, 0.95, 1.45, 1.22);
  const hasCarryPouch = options.hasCarryPouch !== undefined ? Boolean(options.hasCarryPouch) : true;
  const extensionAmount = clamp(options.extensionAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, crutchHeight, hasCarryPouch, extensionAmount, nightMode, scale: scaleVal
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
    clinical_alu: {
      frame: '#C4CFD9', frameRough: 0.30, frameMetal: 0.52, frameHdrMetal: 0.86,
      pad: '#4B5966', trim: '#2B8EAD', hardware: '#DCE4EC', cloth: '#2F6FD6', glow: '#00E5FF'
    },
    classic_oak: {
      frame: '#9C6B3F', frameRough: 0.70, frameMetal: 0.04, frameHdrMetal: 0.08,
      pad: '#4E3424', trim: '#6E4726', hardware: '#D4A24C', cloth: '#3B6E5C', glow: '#FF9E2C'
    },
    pediatric_teal: {
      frame: '#3BA99C', frameRough: 0.34, frameMetal: 0.44, frameHdrMetal: 0.78,
      pad: '#D95B5B', trim: '#EEF4F8', hardware: '#C4CFD9', cloth: '#F2B83B', glow: '#4CE0B3'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_alu;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = crutchHeight * S;
  const extStroke = 0.14 * S;
  const tipH = 0.068 * S;
  const yJunctionY = Math.max(0.32 * S, totalH * 0.28);
  const sleeveH = 0.21 * S;
  const lowerTubeTopY = yJunctionY + extStroke + 0.055 * S;
  const upperH = totalH - yJunctionY;
  const padCoreLocalY = upperH - 0.046 * S;
  const gripLocalY = Math.max(sleeveH + 0.14 * S, upperH - 0.41 * S);
  const L = strictLayout({
    S,
    totalH,
    extStroke,
    tipH,
    yJunctionY,
    sleeveH,
    lowerTubeTopY,
    upperH,
    padCoreLocalY,
    gripLocalY,
    pairHalfSpan: 0.155 * S,
    bowHalfZ: 0.086 * S,
    topHalfZ: 0.102 * S,
    padHalfZ: 0.118 * S,
    rTipBase: 0.032 * S,
    rLowerTube: 0.0135 * S,
    rSleeve: 0.0195 * S,
    rBow: 0.0108 * S,
    rGripMid: 0.022 * S,
    rGripFlange: 0.026 * S,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matFrame = makeMat('mat_crutch_frame', 'primary_surface', {
    color: pal.frame,
    roughness: pal.frameRough,
    metalness: pal.frameMetal,
    hdrMetalness: pal.frameHdrMetal,
    weathering: 'subtle'
  });
  const matPad = makeMat('mat_crutch_pad', 'secondary_trim', {
    color: pal.pad,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matTrim = makeMat('mat_crutch_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.08
  });
  const matHardware = makeMat('mat_crutch_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_crutch_pouch', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_crutch_reflector', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_crutch_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B8EAD';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D93B4B';
    ctx2d.fillRect(w * 0.5 - 10, 26, 20, 56);
    ctx2d.fillRect(w * 0.5 - 28, 44, 56, 20);
    ctx2d.fillStyle = '#2E3440';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLINIC AID', w * 0.5, 118, w - 28);
    ctx2d.fillStyle = '#526070';
    for (let i = 0; i < 5; i++) {
      ctx2d.fillRect(28, 140 + i * 18, i % 2 === 0 ? 52 : 34, 6);
    }
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('ADJ-H', w * 0.68, 224, w * 0.45);
  }, { width: 160, height: 256, roughness: 0.36, metalness: 0.10 });

  const matPouchCrossDecal = makeCanvasDecal('mat_pouch_cross_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w * 0.5 - 12, h * 0.5 - 34, 24, 68);
    ctx2d.fillRect(w * 0.5 - 34, h * 0.5 - 12, 68, 24);
  }, { width: 160, height: 160, clipCircle: true, roughness: 0.68, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_alu;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crutch_frame) {
      matByName.mat_crutch_frame.color.set(p.frame);
      setBasePbr(matByName.mat_crutch_frame, {
        roughness: p.frameRough,
        metalness: p.frameMetal,
        hdrMetalness: p.frameHdrMetal
      });
    }
    if (matByName.mat_crutch_pad) matByName.mat_crutch_pad.color.set(p.pad);
    if (matByName.mat_crutch_trim) matByName.mat_crutch_trim.color.set(p.trim);
    if (matByName.mat_crutch_hardware) matByName.mat_crutch_hardware.color.set(p.hardware);
    if (matByName.mat_crutch_pouch) matByName.mat_crutch_pouch.color.set(p.cloth);
    if (matByName.mat_crutch_reflector) {
      matByName.mat_crutch_reflector.color.set(gHex);
      setDayEmissive(matByName.mat_crutch_reflector, gHex, 0.18);
      setNightEmissive(matByName.mat_crutch_reflector, gHex, 1.35);
    }
  });

  // Shared watertight parametric geometries
  const tipGeo = makeLatheProfile([
    [0, 0],
    [L.rTipBase, 0],
    [L.rTipBase * 1.02, 0.009 * S],
    [L.rTipBase * 0.84, 0.018 * S],
    [L.rTipBase * 0.90, 0.025 * S],
    [L.rTipBase * 0.72, 0.036 * S],
    [L.rTipBase * 0.64, 0.054 * S],
    [L.rTipBase * 0.58, L.tipH],
    [0, L.tipH]
  ], 16);

  const tipCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rTipBase * 0.62, 0],
    [L.rTipBase * 0.64, 0.014 * S],
    [L.rLowerTube * 1.24, 0.018 * S],
    [0, 0.018 * S]
  ], 14);

  const lowerTubeGeo = makeLatheProfile([
    [0, 0.048 * S],
    [L.rLowerTube, 0.048 * S],
    [L.rLowerTube, L.lowerTubeTopY],
    [0, L.lowerTubeTopY]
  ], 12);

  const sleeveGeo = makeLatheProfile([
    [0, 0],
    [L.rSleeve * 1.18, 0],
    [L.rSleeve * 1.22, 0.026 * S],
    [L.rSleeve * 1.02, 0.034 * S],
    [L.rSleeve, L.sleeveH - 0.016 * S],
    [L.rSleeve * 1.12, L.sleeveH],
    [0, L.sleeveH]
  ], 14);

  const gripGeo = makeLatheProfile([
    [0, -L.bowHalfZ + 0.008 * S],
    [L.rGripFlange, -L.bowHalfZ + 0.008 * S],
    [L.rGripFlange, -L.bowHalfZ + 0.018 * S],
    [L.rGripMid * 0.92, -L.bowHalfZ + 0.024 * S],
    [L.rGripMid * 1.06, 0],
    [L.rGripMid * 0.92, L.bowHalfZ - 0.024 * S],
    [L.rGripFlange, L.bowHalfZ - 0.018 * S],
    [L.rGripFlange, L.bowHalfZ - 0.008 * S],
    [0, L.bowHalfZ - 0.008 * S]
  ], 14);

  const wingNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.022 * S, 0.012 * S],
    [-0.007 * S, 0.008 * S],
    [0.007 * S, 0.008 * S],
    [0.022 * S, 0.012 * S],
    [0.024 * S, -0.006 * S],
    [0.008 * S, -0.009 * S],
    [-0.008 * S, -0.009 * S],
    [-0.024 * S, -0.006 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));

  const boltHeadGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.006 * S],
    [0.007 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 10);

  const detentPinGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const grommetGeo = new THREE.TorusGeometry(0.0055 * S, 0.0022 * S, 6, 10);

  const padSpine = [
    [0, L.padCoreLocalY + 0.024 * S, -L.padHalfZ],
    [0, L.padCoreLocalY + 0.020 * S, -L.padHalfZ * 0.65],
    [0, L.padCoreLocalY + 0.017 * S, -L.padHalfZ * 0.30],
    [0, L.padCoreLocalY + 0.016 * S, 0],
    [0, L.padCoreLocalY + 0.017 * S, L.padHalfZ * 0.30],
    [0, L.padCoreLocalY + 0.020 * S, L.padHalfZ * 0.65],
    [0, L.padCoreLocalY + 0.024 * S, L.padHalfZ]
  ];
  const padRadii = [
    0.017 * S, 0.024 * S, 0.026 * S, 0.025 * S, 0.026 * S, 0.024 * S, 0.017 * S
  ];
  const axillaryPadGeo = makeTaperedTube(padSpine, padRadii, 16, 12, {
    profile: 'round',
    aspect: 1.25,
    normalHint: [1, 0, 0],
    capEnds: true
  });

  const saddleCorePts = [
    [0, L.padCoreLocalY - 0.006 * S, -L.topHalfZ - 0.006 * S],
    [0, L.padCoreLocalY - 0.002 * S, 0],
    [0, L.padCoreLocalY - 0.006 * S, L.topHalfZ + 0.006 * S]
  ];
  const saddleCoreGeo = makeTaperedTube(saddleCorePts, 0.0155 * S, 10, 10, {
    profile: 'round',
    aspect: 1.15,
    normalHint: [1, 0, 0],
    capEnds: true
  });

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.054 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const reflectorCollarGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rBow * 1.24, -0.016 * S],
    [L.rBow * 1.24, 0.016 * S],
    [0, 0.016 * S]
  ], 10);

  const bowMidY = L.sleeveH * 0.55;
  const bowSpans = [-1, 1].map((sz) => {
    const pts = [
      [0, 0.025 * S, sz * 0.014 * S],
      [0, bowMidY, sz * 0.032 * S],
      [0, L.sleeveH + 0.06 * S, sz * (L.bowHalfZ * 0.78)],
      [0, L.gripLocalY, sz * L.bowHalfZ],
      [0, (L.gripLocalY + L.padCoreLocalY) * 0.52, sz * ((L.bowHalfZ + L.topHalfZ) * 0.50)],
      [0, L.padCoreLocalY + 0.002 * S, sz * L.topHalfZ]
    ];
    return {
      sz,
      geo: makeTaperedTube(pts, [L.rBow * 0.96, L.rBow, L.rBow, L.rBow, L.rBow, L.rBow * 0.96], 16, 10, {
        profile: 'round',
        capEnds: true
      })
    };
  });

  const extOffsetBySide = {};

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const crutchRoot = markNamedPart(makeGroup(`crutch_${tag}_root`));
    crutchRoot.position.set(sgn * L.pairHalfSpan, 0, 0);
    crutchRoot.rotation.y = sgn * -0.14;
    animGroup.add(crutchRoot);

    // Lower stationary floor-planted column
    const tipMesh = markNamedPart(makeMesh(`crutch_tip_${tag}`, tipGeo, matPad));
    const tipCollar = makeMesh(`crutch_tip_collar_${tag}`, tipCollarGeo, matHardware);
    tipCollar.position.set(0, L.tipH - 0.012 * S, 0);
    const lowerTube = markNamedPart(makeMesh(`crutch_lower_tube_${tag}`, lowerTubeGeo, matFrame));
    crutchRoot.add(tipMesh, tipCollar, lowerTube);

    for (let hIdx = 0; hIdx < 4; hIdx++) {
      const hy = 0.14 * S + hIdx * 0.042 * S;
      if (hy < L.yJunctionY - 0.02 * S) {
        const pin = makeMesh(`crutch_hole_pip_${tag}_${hIdx}`, detentPinGeo, matHardware);
        pin.position.set(sgn * (L.rLowerTube - 0.001 * S), hy, 0);
        crutchRoot.add(pin);
      }
    }

    // Upper sliding frame via prismatic_slide pivot (Zeroed Rest Pose)
    const extPivot = markNamedPart(mountPivotAtLocal(`crutch_ext_${tag}_pivot`, crutchRoot, [0, L.yJunctionY, 0], {
      role: 'height_extension',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [0, L.extStroke] },
      defaultOpenRatio: extensionAmount
    }));
    const extOffset = makeOffsetGroup(extPivot, `crutch_ext_${tag}_offset`, {
      pos: [0, extensionAmount * L.extStroke, 0]
    });
    extOffsetBySide[tag] = extOffset;

    const sleeve = markNamedPart(makeMesh(`crutch_sleeve_${tag}`, sleeveGeo, matTrim));
    extOffset.add(sleeve);

    for (const psgn of [-1, 1]) {
      const lockBtn = makeMesh(`crutch_lock_pin_${tag}_${psgn > 0 ? 'a' : 'b'}`, detentPinGeo, matHardware);
      lockBtn.position.set(psgn * (L.rSleeve * 1.04), 0.058 * S, 0);
      extOffset.add(lockBtn);
    }

    const badgePlate = makeMesh(`crutch_badge_${tag}`, badgePlateGeo, matTrim);
    badgePlate.position.set(0, 0.115 * S, L.rSleeve + 0.003 * S);
    extOffset.add(badgePlate);
    mountSurfaceDecal(`crutch_badge_decal_${tag}`, badgePlate, matBadgeDecal, [0.028 * S, 0.046 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: extOffset
    });

    for (const { sz, geo } of bowSpans) {
      const bTag = sz > 0 ? 'f' : 'b';
      const bow = markNamedPart(makeMesh(`crutch_bow_${bTag}_${tag}`, geo, matFrame));
      extOffset.add(bow);

      const refY = Math.min(L.padCoreLocalY - 0.08 * S, L.gripLocalY + 0.15 * S);
      const refT = (refY - L.gripLocalY) / Math.max(0.01, L.padCoreLocalY - L.gripLocalY);
      const refZ = sz * (L.bowHalfZ + (L.topHalfZ - L.bowHalfZ) * refT);
      const reflector = makeMesh(`crutch_reflector_${bTag}_${tag}`, reflectorCollarGeo, matGlow, false);
      reflector.position.set(0, refY, refZ);
      extOffset.add(reflector);

      for (const dy of [-0.045 * S, 0.045 * S]) {
        const holeRing = makeMesh(`crutch_grip_hole_${bTag}_${tag}_${dy > 0 ? 'u' : 'd'}`, grommetGeo, matHardware);
        holeRing.position.set(0, L.gripLocalY + dy, sz * (L.bowHalfZ + L.rBow * 0.82));
        extOffset.add(holeRing);
      }
    }

    // Ergonomic Handgrip + Bolt & Wing-Nut
    const gripMesh = markNamedPart(makeMesh(`crutch_grip_${tag}`, gripGeo, matPad));
    gripMesh.rotation.x = Math.PI / 2;
    gripMesh.position.set(0, L.gripLocalY, 0);
    extOffset.add(gripMesh);

    const boltHead = makeMesh(`crutch_bolt_${tag}`, boltHeadGeo, matHardware);
    boltHead.rotation.x = Math.PI / 2;
    boltHead.position.set(0, L.gripLocalY, L.bowHalfZ + L.rBow * 0.85);
    const wingNut = markNamedPart(makeMesh(`crutch_wingnut_${tag}`, wingNutGeo, matHardware));
    wingNut.position.set(0, L.gripLocalY, -(L.bowHalfZ + L.rBow + 0.008 * S));
    extOffset.add(boltHead, wingNut);

    // Top Saddle Core + Plush Axillary Cushion Pad
    const saddleCore = makeMesh(`crutch_saddle_core_${tag}`, saddleCoreGeo, matTrim);
    const axillaryPad = markNamedPart(makeMesh(`crutch_axillary_pad_${tag}`, axillaryPadGeo, matPad));
    extOffset.add(saddleCore, axillaryPad);

    addSocket(`grip_${tag}`, extOffset, [0, L.gripLocalY, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup'],
      provides: 'tool'
    });
    addAutoCollider(crutchRoot, {
      name: `col_crutch_${tag}`,
      type: 'box',
      parentNode: crutchRoot,
      layer: 'prop'
    });
  }

  // Optional Structure Feature: Clip-On Medical Carry Pouch (Left) + Wrist Lanyard (Right)
  if (hasCarryPouch) {
    const pouchY = L.gripLocalY - 0.135 * S;
    const pouchBodyGeo = makeRoundedBox(0.046 * S, 0.148 * S, 0.118 * S, 0.012 * S, 2, L.smoothness);
    const pouchBody = markNamedPart(makeMesh('crutch_carry_pouch', pouchBodyGeo, matCloth));
    pouchBody.position.set(0.032 * S, pouchY, 0);
    extOffsetBySide.l.add(pouchBody);
    pouchBodyGeo.dispose();

    const flapGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.122 * S, 0.010 * S, 2, 2.3);
    const pouchFlap = makeMesh('crutch_pouch_flap', flapGeo, matCloth);
    pouchFlap.position.set(0.033 * S, pouchY + 0.058 * S, 0);
    extOffsetBySide.l.add(pouchFlap);
    flapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.024 * S, 0.026 * S, 0.004 * S, 1, 2.8));
    const pouchBuckle = makeMesh('crutch_pouch_buckle', buckleGeo, matHardware);
    pouchBuckle.position.set(0.058 * S, pouchY + 0.038 * S, 0);
    extOffsetBySide.l.add(pouchBuckle);
    buckleGeo.dispose();

    for (const sz of [-1, 1]) {
      const strapPts = [
        [0.014 * S, pouchY + 0.024 * S, sz * 0.056 * S],
        [-0.012 * S, pouchY + 0.024 * S, sz * 0.072 * S],
        [-0.014 * S, pouchY + 0.024 * S, sz * 0.088 * S],
        [0.014 * S, pouchY + 0.024 * S, sz * 0.084 * S]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.006 * S, 10, 6, {
        profile: 'strap',
        aspect: 1.8,
        normalHint: [0, 1, 0],
        capEnds: true
      });
      const strap = makeMesh(`crutch_pouch_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matPad);
      extOffsetBySide.l.add(strap);
      strapGeo.dispose();
    }

    mountSurfaceDecal('crutch_pouch_cross', pouchBody, matPouchCrossDecal, [0.064 * S, 0.064 * S], {
      face: '+x',
      shape: 'circle',
      offsetUV: [0, -0.016 * S],
      surfaceOffset: 0.004 * S,
      parent: extOffsetBySide.l
    });

    const dRingGeo = new THREE.TorusGeometry(0.012 * S, 0.003 * S, 6, 12);
    const dRing = makeMesh('crutch_lanyard_ring', dRingGeo, matHardware);
    dRing.position.set(-0.012 * S, L.gripLocalY + 0.022 * S, L.bowHalfZ);
    extOffsetBySide.r.add(dRing);
    dRingGeo.dispose();

    const lanyardPts = [
      [-0.014 * S, L.gripLocalY + 0.016 * S, L.bowHalfZ + 0.004 * S],
      [-0.042 * S, L.gripLocalY - 0.045 * S, L.bowHalfZ + 0.028 * S],
      [-0.036 * S, L.gripLocalY - 0.115 * S, L.bowHalfZ + 0.012 * S],
      [-0.016 * S, L.gripLocalY - 0.055 * S, L.bowHalfZ - 0.008 * S],
      [-0.014 * S, L.gripLocalY + 0.012 * S, L.bowHalfZ + 0.002 * S]
    ];
    const lanyardGeo = makeTaperedTube(lanyardPts, 0.0045 * S, 14, 6, {
      profile: 'strap',
      aspect: 1.6,
      normalHint: [1, 0, 0],
      capEnds: true
    });
    const lanyard = markNamedPart(makeMesh('crutch_wrist_lanyard', lanyardGeo, matCloth));
    extOffsetBySide.r.add(lanyard);
    lanyardGeo.dispose();
  }

  addSocket('pouch_slot', extOffsetBySide.l, [0.056 * S, L.gripLocalY - 0.135 * S, 0], [0, Math.PI / 2, 0], {
    accepts: ['pickup', 'prop_small']
  });

  // Dispose temporary shared geometries
  tipGeo.dispose();
  tipCollarGeo.dispose();
  lowerTubeGeo.dispose();
  sleeveGeo.dispose();
  gripGeo.dispose();
  wingNutGeo.dispose();
  boltHeadGeo.dispose();
  detentPinGeo.dispose();
  grommetGeo.dispose();
  axillaryPadGeo.dispose();
  saddleCoreGeo.dispose();
  badgePlateGeo.dispose();
  reflectorCollarGeo.dispose();
  for (const { geo } of bowSpans) geo.dispose();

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