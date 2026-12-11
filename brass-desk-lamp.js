// Asset: brass_desk_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated brass desk lamp with banker/dome/draftsman shades, toggle switch & Edison bulb.

export const meta = {
  id: 'brass_desk_lamp',
  name: 'Brass Desk Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'articulated_lamp', 'toggle_light', 'customizable_colorway'],
  sceneTags: ['lamp', 'brass', 'desk', 'lighting', 'vintage', 'study', 'office', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front desk base tray slot for small stationery, keys, or pocket props',
    interior_socket: 'Under-shade bulb focus zone for warm light VFX or status emitters',
    top_stack: 'Top finial anchor of the articulated lamp shade'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'burnished_copper', 'obsidian_studio']
    },
    armHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    shadeStyle: {
      type: 'select',
      group: 'structure',
      default: 'dome_bell',
      options: ['dome_bell', 'banker_cowl', 'conical_draft']
    },
    hasPenTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armPose: {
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
      label: 'Antique Brass Dome Lamp',
      values: { colorway: 'antique_brass', armHeight: 0.46, shadeStyle: 'dome_bell', hasPenTray: true, armPose: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Draftsman',
      values: { colorway: 'obsidian_studio', armHeight: 0.36, shadeStyle: 'conical_draft', hasPenTray: false, armPose: 0.20, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Executive Banker',
      values: { colorway: 'burnished_copper', armHeight: 0.56, shadeStyle: 'banker_cowl', hasPenTray: true, armPose: 0.50, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Reading Glow',
      values: { colorway: 'antique_brass', armHeight: 0.48, shadeStyle: 'banker_cowl', hasPenTray: true, armPose: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Copper Draftsman Lamp',
      values: { colorway: 'burnished_copper', armHeight: 0.52, shadeStyle: 'conical_draft', hasPenTray: true, armPose: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_wall_sconce',
    'standing_brass_floor_lamp',
    'vintage_desk_clock',
    'leather_desk_blotter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'burnished_copper', 'obsidian_studio'], 'antique_brass');
  const armHeight = clamp(options.armHeight, 0.36, 0.56, 0.46);
  const shadeStyle = pick(options.shadeStyle, ['dome_bell', 'banker_cowl', 'conical_draft'], 'dome_bell');
  const hasPenTray = options.hasPenTray !== undefined ? Boolean(options.hasPenTray) : true;
  const armPose = clamp(options.armPose, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, armHeight, shadeStyle, hasPenTray, armPose, nightMode, scale: scaleVal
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
    antique_brass: {
      brass: '#D4A24C',
      shade: '#2E6F40',
      darkMetal: '#3E362C',
      wood: '#6E4726',
      felt: '#3B423D',
      reflector: '#FFF6E5',
      glow: '#FF9E2C'
    },
    burnished_copper: {
      brass: '#C97F4B',
      shade: '#EDE0C8',
      darkMetal: '#3D2E27',
      wood: '#5A3A22',
      felt: '#463832',
      reflector: '#FFF8EB',
      glow: '#FFB347'
    },
    obsidian_studio: {
      brass: '#DEB052',
      shade: '#2C495E',
      darkMetal: '#3A414A',
      wood: '#4B3A2E',
      felt: '#2D3238',
      reflector: '#F5F2EA',
      glow: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const rBase = 0.095 * S;
  const feltH = 0.005 * S;
  const baseH = 0.044 * S;
  const stemH = 0.044 * S;
  const rStem = 0.018 * S;
  const lowerJointY = feltH + baseH + stemH;
  const lowerJointZ = -0.024 * S;
  const lowerArmLen = armHeight * 0.50 * S;
  const upperArmLen = armHeight * 0.44 * S;
  const rRod = 0.0068 * S;
  const rShade = 0.088 * S;
  const shadeH = 0.095 * S;
  const rBulb = 0.024 * S;
  const rCord = 0.0052 * S;
  const trayW = 0.148 * S;
  const trayD = 0.056 * S;
  const trayH = 0.022 * S;
  const lowerRotX = -(0.28 + armPose * 0.12);
  const upperRotX = 0.92 + armPose * 0.24;
  const shadeRotX = -(lowerRotX + upperRotX) - 0.14;

  const L = strictLayout({
    S, smooth, rBase, feltH, baseH, stemH, rStem,
    lowerJointY, lowerJointZ, lowerArmLen, upperArmLen,
    rRod, rShade, shadeH, rBulb, rCord, trayW, trayD, trayH,
    lowerRotX, upperRotX, shadeRotX, hasPenTray
  });

  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
    color: pal.shade, roughness: 0.24, metalness: 0.22, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.16,
    weathering: 'subtle'
  });
  const matDarkMetal = makeMat('mat_lamp_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matFelt = makeMat('mat_lamp_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matReflector = makeMat('mat_lamp_reflector', 'secondary_trim', {
    color: pal.reflector, roughness: 0.44, metalness: 0.06,
    emissive: pal.glow, emissiveIntensity: nightMode ? 0.42 : 0.0,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.glow, nightEmissiveIntensity: 0.42
  });
  const matBulbGlass = makeMat('mat_lamp_bulb_glass', 'glass_clear', {
    color: '#FFF6E5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matFilament = makeMat('mat_lamp_filament', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.75 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.75
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_lamp_dark_metal) matByName.mat_lamp_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_felt) matByName.mat_lamp_felt.color.set(p.felt);
    if (matByName.mat_lamp_reflector) {
      matByName.mat_lamp_reflector.color.set(p.reflector);
      setDayEmissive(matByName.mat_lamp_reflector, p.glow, 0.0);
      setNightEmissive(matByName.mat_lamp_reflector, p.glow, 0.42);
    }
    if (matByName.mat_lamp_filament) {
      matByName.mat_lamp_filament.color.set(p.glow);
      setDayEmissive(matByName.mat_lamp_filament, p.glow, 0.22);
      setNightEmissive(matByName.mat_lamp_filament, p.glow, 1.75);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Stepped Cast-Brass Base & Felt Pad
  const feltGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.96, L.feltH * 0.5],
    [L.rBase * 0.94, L.feltH], [0, L.feltH]
  ], radialSeg);
  const feltMesh = makeMesh('lamp_felt_pad', feltGeo, matFelt);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const baseGeo = makeLatheProfile([
    [0, L.feltH],
    [L.rBase, L.feltH],
    [L.rBase, L.feltH + 0.011 * S],
    [L.rBase * 0.94, L.feltH + 0.016 * S],
    [L.rBase * 0.87, L.feltH + 0.025 * S],
    [L.rBase * 0.84, L.feltH + 0.036 * S],
    [L.rBase * 0.78, L.feltH + L.baseH],
    [0, L.feltH + L.baseH]
  ], radialSeg);
  const baseMesh = markNamedPart(makeMesh('lamp_base_plinth', baseGeo, matBrass));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const woodRingGeo = makeLatheProfile([
    [0, L.feltH + L.baseH],
    [L.rBase * 0.74, L.feltH + L.baseH],
    [L.rBase * 0.72, L.feltH + L.baseH + 0.0055 * S],
    [0, L.feltH + L.baseH + 0.0055 * S]
  ], radialSeg);
  const woodRingMesh = makeMesh('lamp_base_wood_inlay', woodRingGeo, matWood);
  animGroup.add(woodRingMesh);
  woodRingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const stud = makeMesh(`lamp_base_rivet_${i + 1}`, rivetGeo, matBrass);
    stud.position.set(
      Math.cos(ang) * L.rBase * 0.89,
      L.feltH + 0.022 * S,
      Math.sin(ang) * L.rBase * 0.89
    );
    animGroup.add(stud);
  }
  rivetGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_lamp_medallion_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2B14';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B85C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7D98C';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUX 1928', w * 0.5, h * 0.44, w * 0.56);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BRASS WORKS', w * 0.5, h * 0.62, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.42 });

  mountSurfaceDecal('lamp_maker_medallion', woodRingMesh, matMedallion, [0.056 * S, 0.056 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [-0.018 * S, -0.024 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Toggle Power Switch & lever_pivot (Asymmetric Right-Front Focal Affordance)
  const swX = 0.036 * S;
  const swZ = 0.036 * S;
  const swBaseY = L.feltH + L.baseH + 0.0055 * S;
  const swBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.034 * S, 0.004 * S, 2, L.smooth));
  const swBezel = markNamedPart(makeMesh('lamp_switch_housing', swBezelGeo, matDarkMetal));
  swBezel.position.set(swX, swBaseY + 0.004 * S, swZ);
  animGroup.add(swBezel);
  swBezelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [swX, swBaseY + 0.010 * S, swZ], {
    role: 'power_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: nightMode ? 1 : 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', {
    rot: [nightMode ? -0.44 : 0.44, 0, 0]
  });
  const toggleBatGeo = makeLatheProfile([
    [0, -0.004 * S], [0.0042 * S, -0.004 * S], [0.0036 * S, 0.014 * S],
    [0.0065 * S, 0.022 * S], [0.0052 * S, 0.027 * S], [0, 0.029 * S]
  ], 12);
  const toggleBat = makeMesh('lamp_switch_bat', toggleBatGeo, matBrass);
  leverOffset.add(toggleBat);
  toggleBatGeo.dispose();

  const pilotGem = makeMesh('lamp_switch_pilot', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0058 * S, 0))), matFilament, false);
  pilotGem.position.set(swX, swBaseY + 0.012 * S, swZ + 0.012 * S);
  animGroup.add(pilotGem);

  // 3. Rear Strain-Relief Grommet & Braided Power Cord (Back-3/4 Detail)
  const grommetGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S],
    [0.0075 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const grommetMesh = makeMesh('lamp_cord_grommet', grommetGeo, matDarkMetal);
  grommetMesh.rotation.x = -Math.PI / 2;
  grommetMesh.position.set(0, L.feltH + 0.014 * S, -L.rBase + 0.006 * S);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const cordPts = [
    [0, L.feltH + 0.014 * S, -L.rBase - 0.006 * S],
    [-0.018 * S, L.rCord + 0.003 * S, -L.rBase - 0.036 * S],
    [-0.068 * S, L.rCord, -L.rBase - 0.044 * S],
    [-0.118 * S, L.rCord, -L.rBase * 0.72],
    [-0.128 * S, L.rCord, -L.rBase * 0.16]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 18, 8, { capEnds: true });
  const cordMesh = makeMesh('lamp_power_cord', cordGeo, matFelt);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 4. Optional Front Desk Pen Tray & Brass Fountain Pen (Structure Knob)
  if (L.hasPenTray) {
    const trayZ = L.rBase * 0.86 + L.trayD * 0.34;
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.009 * S, L.trayH * 0.56, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('lamp_pen_tray', trayGeo, matBrass));
    trayMesh.position.set(0, L.trayH * 0.5, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const linerGeo = makeRoundedBox(L.trayW - 0.022 * S, 0.004 * S, L.trayD - 0.022 * S, 0.002 * S, 1, L.smooth);
    const linerMesh = makeMesh('lamp_tray_liner', linerGeo, matWood);
    linerMesh.position.set(0, L.trayH * 0.48, trayZ);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const penGeo = makeLatheProfile([
      [0, -0.056 * S], [0.0032 * S, -0.052 * S], [0.0058 * S, -0.024 * S],
      [0.0062 * S, 0.026 * S], [0.0045 * S, 0.048 * S], [0.0016 * S, 0.058 * S], [0, 0.060 * S]
    ], 12);
    const penMesh = makeMesh('lamp_desk_pen', penGeo, matDarkMetal);
    penMesh.rotation.set(0, 0.08, -Math.PI / 2);
    penMesh.position.set(-0.004 * S, L.trayH * 0.54 + 0.0065 * S, trayZ + 0.002 * S);
    animGroup.add(penMesh);
    penGeo.dispose();

    const penBandGeo = makeRoundedBox(0.012 * S, 0.0135 * S, 0.0135 * S, 0.003 * S, 1, L.smooth);
    const penBand = makeMesh('lamp_pen_band', penBandGeo, matBrass);
    penBand.rotation.y = 0.08;
    penBand.position.set(-0.016 * S, L.trayH * 0.54 + 0.0065 * S, trayZ + 0.003 * S);
    animGroup.add(penBand);
    penBandGeo.dispose();
  }

  // 5. Rear Stem Pedestal & Lower Articulated Knuckle
  const stemGeo = makeLatheProfile([
    [0, L.feltH + L.baseH - 0.006 * S],
    [L.rStem * 1.45, L.feltH + L.baseH - 0.006 * S],
    [L.rStem * 1.38, L.feltH + L.baseH + 0.008 * S],
    [L.rStem * 1.05, L.feltH + L.baseH + 0.018 * S],
    [L.rStem * 0.92, L.lowerJointY - 0.014 * S],
    [L.rStem * 1.12, L.lowerJointY - 0.006 * S],
    [0, L.lowerJointY - 0.006 * S]
  ], 16);
  const stemMesh = markNamedPart(makeMesh('lamp_stem_pedestal', stemGeo, matBrass));
  stemMesh.position.set(0, 0, L.lowerJointZ);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const clevisPts = [
    [-0.014 * S, -0.016 * S], [0.014 * S, -0.016 * S],
    [0.016 * S, 0.008 * S], [0.008 * S, 0.018 * S],
    [-0.008 * S, 0.018 * S], [-0.016 * S, 0.008 * S]
  ];
  const clevisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clevisPts, 0.008 * S, 0.002 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const ear = makeMesh(`lamp_lower_clevis_${side}`, clevisGeo, matBrass);
    ear.position.set(sx * 0.014 * S, L.lowerJointY, L.lowerJointZ);
    animGroup.add(ear);
  }
  clevisGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.013 * S, 0.006 * S],
    [0.013 * S, 0.014 * S], [0.010 * S, 0.017 * S], [0, 0.017 * S]
  ], 14);
  const lowerKnob = makeMesh('lamp_lower_thumbscrew', knobGeo, matDarkMetal);
  lowerKnob.rotation.z = Math.PI / 2;
  lowerKnob.position.set(-0.017 * S, L.lowerJointY, L.lowerJointZ);
  animGroup.add(lowerKnob);

  // 6. Articulated Lower Arm (arm_lower_pivot)
  const armLowerPivot = markNamedPart(mountPivotAtLocal('arm_lower_pivot', animGroup, [0, L.lowerJointY, L.lowerJointZ], {
    role: 'arm_lower_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 25] }
  }));
  const armLowerOffset = makeOffsetGroup(armLowerPivot, 'arm_lower_offset', { rot: [L.lowerRotX, 0, 0] });

  const lowerPinGeo = makeLatheProfile([
    [0, -0.020 * S], [0.009 * S, -0.020 * S], [0.009 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  const lowerPin = makeMesh('lamp_lower_axle', lowerPinGeo, matDarkMetal);
  lowerPin.rotation.z = -Math.PI / 2;
  armLowerOffset.add(lowerPin);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `lamp_lower_rod_${side}`,
      [sx * 0.011 * S, 0, 0],
      [sx * 0.011 * S, L.lowerArmLen, 0],
      L.rRod,
      matBrass,
      { embed: 0.006 * S, radialSeg: 10, parent: armLowerOffset }
    );
  }

  const tieBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.020 * S, 0.004 * S, 2, L.smooth));
  const tieBar = makeMesh('lamp_lower_tie_bar', tieBarGeo, matDarkMetal);
  tieBar.position.set(0, L.lowerArmLen * 0.52, 0);
  armLowerOffset.add(tieBar);
  tieBarGeo.dispose();

  makeStrutBetween(
    'lamp_lower_tension_rod',
    [0, 0.016 * S, -0.016 * S],
    [0, L.lowerArmLen - 0.018 * S, -0.016 * S],
    0.0038 * S,
    matDarkMetal,
    { embed: 0.006 * S, radialSeg: 8, parent: armLowerOffset }
  );

  const elbowHubGeo = makeLatheProfile([
    [0, -0.023 * S], [0.015 * S, -0.023 * S], [0.017 * S, -0.016 * S],
    [0.017 * S, 0.016 * S], [0.015 * S, 0.023 * S], [0, 0.023 * S]
  ], 16);
  const elbowHub = markNamedPart(makeMesh('lamp_elbow_hub', elbowHubGeo, matBrass));
  elbowHub.rotation.z = -Math.PI / 2;
  elbowHub.position.set(0, L.lowerArmLen, 0);
  armLowerOffset.add(elbowHub);
  elbowHubGeo.dispose();

  const elbowKnob = makeMesh('lamp_elbow_thumbscrew', knobGeo, matDarkMetal);
  elbowKnob.rotation.z = Math.PI / 2;
  elbowKnob.position.set(-0.021 * S, L.lowerArmLen, 0);
  armLowerOffset.add(elbowKnob);

  // 7. Articulated Upper Arm (arm_upper_pivot)
  const armUpperPivot = markNamedPart(mountPivotAtLocal('arm_upper_pivot', armLowerOffset, [0, L.lowerArmLen, 0], {
    role: 'arm_upper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 55] }
  }));
  const armUpperOffset = makeOffsetGroup(armUpperPivot, 'arm_upper_offset', { rot: [L.upperRotX, 0, 0] });

  const upperBoomGeo = makeTaperedTube(
    [[0, -0.006 * S, 0], [0, L.upperArmLen * 0.5, 0], [0, L.upperArmLen + 0.006 * S, 0]],
    [0.0105 * S, 0.0092 * S, 0.0082 * S],
    12, 12, { capEnds: true }
  );
  const upperBoom = markNamedPart(makeMesh('lamp_upper_boom', upperBoomGeo, matBrass));
  armUpperOffset.add(upperBoom);
  upperBoomGeo.dispose();

  const boomCollarGeo = makeLatheProfile([
    [0, -0.012 * S], [0.0135 * S, -0.012 * S], [0.0145 * S, 0], [0.0135 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const boomCollar = makeMesh('lamp_upper_boom_collar', boomCollarGeo, matDarkMetal);
  boomCollar.position.set(0, L.upperArmLen * 0.48, 0);
  armUpperOffset.add(boomCollar);
  boomCollarGeo.dispose();

  const wristHubGeo = makeLatheProfile([
    [0, -0.018 * S], [0.013 * S, -0.018 * S], [0.014 * S, 0], [0.013 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const wristHub = makeMesh('lamp_wrist_knuckle', wristHubGeo, matBrass);
  wristHub.rotation.z = -Math.PI / 2;
  wristHub.position.set(0, L.upperArmLen, 0);
  armUpperOffset.add(wristHub);
  wristHubGeo.dispose();

  const wristKnob = makeMesh('lamp_wrist_thumbscrew', knobGeo, matDarkMetal);
  wristKnob.rotation.z = Math.PI / 2;
  wristKnob.position.set(-0.016 * S, L.upperArmLen, 0);
  armUpperOffset.add(wristKnob);
  knobGeo.dispose();
  lowerPinGeo.dispose();

  // 8. Articulated Lamp Shade & Edison Bulb (shade_pivot)
  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', armUpperOffset, [0, L.upperArmLen, 0], {
    role: 'shade_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 45] }
  }));
  const shadeOffset = makeOffsetGroup(shadePivot, 'shade_tilt_offset', { rot: [L.shadeRotX, 0, 0] });

  const capTopY = 0.038 * S;
  const shadeCapGeo = makeLatheProfile([
    [0, -0.008 * S], [0.026 * S, -0.008 * S], [0.032 * S, 0.008 * S],
    [0.028 * S, 0.022 * S], [0.016 * S, 0.032 * S], [0, capTopY]
  ], radialSeg);
  const shadeCap = markNamedPart(makeMesh('lamp_shade_cap', shadeCapGeo, matBrass));
  shadeOffset.add(shadeCap);
  shadeCapGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, capTopY - 0.004 * S], [0.007 * S, capTopY - 0.004 * S],
    [0.011 * S, capTopY + 0.008 * S], [0.006 * S, capTopY + 0.019 * S], [0, capTopY + 0.023 * S]
  ], 12);
  const finialMesh = makeMesh('lamp_shade_finial', finialGeo, matBrass);
  shadeOffset.add(finialMesh);
  finialGeo.dispose();

  const ventFinGeo = makeRoundedBox(0.005 * S, 0.012 * S, 0.016 * S, 0.0018 * S, 1, L.smooth);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const fin = makeMesh(`lamp_shade_vent_${i + 1}`, ventFinGeo, matDarkMetal);
    fin.position.set(Math.sin(ang) * 0.024 * S, 0.017 * S, Math.cos(ang) * 0.024 * S);
    fin.rotation.y = ang;
    shadeOffset.add(fin);
  }
  ventFinGeo.dispose();

  if (shadeStyle === 'dome_bell') {
    const domeOuterGeo = makeLatheProfile([
      [0, 0.002 * S],
      [0.032 * S, 0.002 * S],
      [0.056 * S, -0.010 * S],
      [0.076 * S, -0.034 * S],
      [L.rShade, -0.072 * S],
      [L.rShade + 0.006 * S, -0.088 * S],
      [L.rShade - 0.002 * S, -0.094 * S],
      [L.rShade - 0.008 * S, -0.086 * S],
      [L.rShade - 0.010 * S, -0.068 * S],
      [0.068 * S, -0.034 * S],
      [0.048 * S, -0.012 * S],
      [0, -0.004 * S]
    ], radialSeg);
    const domeMesh = markNamedPart(makeMesh('lamp_shade_dome', domeOuterGeo, matShade));
    shadeOffset.add(domeMesh);
    domeOuterGeo.dispose();

    const domeReflGeo = makeLatheProfile([
      [0, -0.006 * S],
      [0.044 * S, -0.014 * S],
      [0.064 * S, -0.036 * S],
      [L.rShade - 0.013 * S, -0.070 * S],
      [L.rShade - 0.011 * S, -0.083 * S],
      [L.rShade - 0.016 * S, -0.081 * S],
      [0.060 * S, -0.038 * S],
      [0.040 * S, -0.018 * S],
      [0, -0.011 * S]
    ], radialSeg);
    const domeRefl = makeMesh('lamp_shade_reflector', domeReflGeo, matReflector);
    shadeOffset.add(domeRefl);
    domeReflGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rShade + 0.001 * S, 0.0052 * S, 8, radialSeg);
    const rimMesh = makeMesh('lamp_shade_rim_bead', rimGeo, matBrass);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.set(0, -0.090 * S, 0);
    shadeOffset.add(rimMesh);
    rimGeo.dispose();
  } else if (shadeStyle === 'banker_cowl') {
    const cowlW = 0.21 * S;
    const cowlPts = [
      [-0.068 * S, -0.072 * S],
      [-0.064 * S, -0.022 * S],
      [-0.038 * S, 0.004 * S],
      [0.038 * S, 0.004 * S],
      [0.064 * S, -0.022 * S],
      [0.068 * S, -0.072 * S],
      [0.056 * S, -0.072 * S],
      [0.052 * S, -0.026 * S],
      [0.030 * S, -0.008 * S],
      [-0.030 * S, -0.008 * S],
      [-0.052 * S, -0.026 * S],
      [-0.056 * S, -0.072 * S]
    ];
    const cowlGeo = makeBeveledExtrude(cowlPts, cowlW, 0.004 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    });
    const cowlMesh = markNamedPart(makeMesh('lamp_shade_banker_cowl', cowlGeo, matShade));
    shadeOffset.add(cowlMesh);
    cowlGeo.dispose();

    const reflCowlPts = [
      [-0.053 * S, -0.068 * S], [-0.049 * S, -0.028 * S], [-0.028 * S, -0.011 * S],
      [0.028 * S, -0.011 * S], [0.049 * S, -0.028 * S], [0.053 * S, -0.068 * S],
      [0.048 * S, -0.068 * S], [0.044 * S, -0.030 * S], [0.025 * S, -0.015 * S],
      [-0.025 * S, -0.015 * S], [-0.044 * S, -0.030 * S], [-0.048 * S, -0.068 * S]
    ];
    const reflCowlGeo = makeBeveledExtrude(reflCowlPts, cowlW - 0.016 * S, 0.002 * S, {
      axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
    });
    const reflCowl = makeMesh('lamp_shade_reflector', reflCowlGeo, matReflector);
    shadeOffset.add(reflCowl);
    reflCowlGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.070 * S, -0.074 * S], [-0.066 * S, -0.020 * S], [-0.040 * S, 0.006 * S],
      [0.040 * S, 0.006 * S], [0.066 * S, -0.020 * S], [0.070 * S, -0.074 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const cap = makeMesh(`lamp_cowl_cap_${side}`, endCapGeo, matBrass);
      cap.position.set(sx * (cowlW * 0.5 + 0.004 * S), 0, 0);
      shadeOffset.add(cap);

      makeStrutBetween(
        `lamp_cowl_yoke_${side}`,
        [sx * 0.022 * S, 0.012 * S, 0],
        [sx * (cowlW * 0.5 + 0.006 * S), -0.024 * S, 0],
        0.0048 * S,
        matBrass,
        { embed: 0.006 * S, radialSeg: 8, parent: shadeOffset }
      );
    }
    endCapGeo.dispose();
  } else {
    const coneGeo = makeLatheProfile([
      [0, 0.004 * S],
      [0.034 * S, 0.004 * S],
      [0.042 * S, -0.018 * S],
      [0.098 * S, -0.094 * S],
      [0.103 * S, -0.102 * S],
      [0.094 * S, -0.104 * S],
      [0.088 * S, -0.092 * S],
      [0.035 * S, -0.020 * S],
      [0, -0.004 * S]
    ], radialSeg);
    const coneMesh = markNamedPart(makeMesh('lamp_shade_conical', coneGeo, matShade));
    shadeOffset.add(coneMesh);
    coneGeo.dispose();

    const coneReflGeo = makeLatheProfile([
      [0, -0.007 * S],
      [0.031 * S, -0.022 * S],
      [0.084 * S, -0.090 * S],
      [0.079 * S, -0.092 * S],
      [0.028 * S, -0.025 * S],
      [0, -0.012 * S]
    ], radialSeg);
    const coneRefl = makeMesh('lamp_shade_reflector', coneReflGeo, matReflector);
    shadeOffset.add(coneRefl);
    coneReflGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, -0.020 * S], [0.045 * S, -0.020 * S], [0.045 * S, -0.006 * S],
      [0.036 * S, 0.006 * S], [0, 0.006 * S]
    ], radialSeg);
    const collarMesh = makeMesh('lamp_draft_collar', collarGeo, matBrass);
    shadeOffset.add(collarMesh);
    collarGeo.dispose();

    const handleGeo = makeTaperedTube([
      [-0.020 * S, -0.024 * S, -0.044 * S],
      [-0.018 * S, -0.028 * S, -0.074 * S],
      [0.018 * S, -0.028 * S, -0.074 * S],
      [0.020 * S, -0.024 * S, -0.044 * S]
    ], 0.0045 * S, 14, 8, { capEnds: true });
    const handleMesh = makeMesh('lamp_shade_aim_handle', handleGeo, matBrass);
    shadeOffset.add(handleMesh);
    handleGeo.dispose();
  }

  // 9. E27 Bulb Socket, Core Pivot & Glowing Edison Bulb
  const bulbSocketGeo = makeLatheProfile([
    [0, -0.004 * S], [0.015 * S, -0.004 * S], [0.016 * S, -0.022 * S],
    [0.013 * S, -0.030 * S], [0, -0.030 * S]
  ], 14);
  const bulbSocket = makeMesh('lamp_bulb_socket', bulbSocketGeo, matBrass);
  shadeOffset.add(bulbSocket);
  bulbSocketGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shadeOffset, [0, -0.048 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const filGeo = makeTaperedTube([
    [-0.006 * S, 0.016 * S, 0],
    [-0.009 * S, -0.006 * S, 0],
    [0, -0.016 * S, 0],
    [0.009 * S, -0.006 * S, 0],
    [0.006 * S, 0.016 * S, 0]
  ], 0.0028 * S, 14, 6, { capEnds: true });
  const filamentMesh = markNamedPart(makeMesh('lamp_edison_filament', filGeo, matFilament, false));
  corePivot.add(filamentMesh);
  filGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, 0.020 * S],
    [0.012 * S, 0.018 * S],
    [0.016 * S, 0.006 * S],
    [L.rBulb, -0.010 * S],
    [L.rBulb * 0.88, -0.025 * S],
    [L.rBulb * 0.48, -0.034 * S],
    [0, -0.037 * S]
  ], 16);
  const bulbMesh = makeMesh('lamp_edison_bulb', bulbGeo, matBulbGlass, false);
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  // 10. Strongly-Bound Sockets & Analytical Colliders
  const traySlotZ = L.hasPenTray ? (L.rBase * 0.86 + L.trayD * 0.34) : (L.rBase * 0.45);
  const traySlotY = L.hasPenTray ? (L.trayH * 0.56) : (L.feltH + L.baseH + 0.006 * S);
  addSocket('slot_1', animGroup, [0, traySlotY, traySlotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', shadeOffset, [0, -0.068 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', shadeOffset, [0, capTopY + 0.023 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shadeOffset, {
    name: 'col_lamp_shade',
    type: 'sphere',
    parentNode: shadeOffset,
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