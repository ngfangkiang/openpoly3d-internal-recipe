// Asset: reading_desk_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Articulated vinyl-chibi reading desk lamp with weighted base, toggle switch, optional catch-all tray, twin-rail parallelogram arm, and warm Edison bulb.

export const meta = {
  id: 'reading_desk_lamp',
  name: 'Reading Desk Lamp',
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
  affordances: [
    'placeable_tabletop',
    'articulated_arm',
    'light_source',
    'interactive_switch',
    'customizable_colorway'
  ],
  sceneTags: ['lamp', 'desk', 'reading', 'lighting', 'study', 'office', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Base tray nook for holding small desk stationery or miniature props',
    vfx_emitter: 'Edison bulb tip inside the lamp shade for light-cone or dust-mote VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_sage',
      options: ['cozy_sage', 'classic_banker', 'studio_matte']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    hasAccessoryTray: {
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
      label: 'Cozy Sage Reading Lamp',
      values: {
        colorway: 'cozy_sage',
        accentColor: '',
        armReach: 0.48,
        hasAccessoryTray: true,
        armPose: 0.35,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Minimalist Lamp',
      values: {
        colorway: 'studio_matte',
        accentColor: '',
        armReach: 0.36,
        hasAccessoryTray: false,
        armPose: 0.15,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Tall Architect Studio Lamp',
      values: {
        colorway: 'classic_banker',
        accentColor: '',
        armReach: 0.64,
        hasAccessoryTray: true,
        armPose: 0.65,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Warm Late-Night Study',
      values: {
        colorway: 'classic_banker',
        accentColor: '#FF9E2C',
        armReach: 0.52,
        hasAccessoryTray: true,
        armPose: 0.45,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Sleek Draftsman Lamp',
      values: {
        colorway: 'studio_matte',
        accentColor: '#00E5FF',
        armReach: 0.56,
        hasAccessoryTray: false,
        armPose: 0.80,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_study_desk',
    'hardcover_book_stack',
    'ceramic_coffee_mug',
    'vintage_desk_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_sage', 'classic_banker', 'studio_matte'], 'cozy_sage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.36, 0.64, 0.48);
  const hasAccessoryTray = options.hasAccessoryTray !== undefined ? Boolean(options.hasAccessoryTray) : true;
  const armPose = clamp(options.armPose, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armReach, hasAccessoryTray, armPose, nightMode, scale: scaleVal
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
    cozy_sage: {
      enamel: '#4E7A66',
      wood: '#9C6B3F',
      brass: '#D4A24C',
      dark: '#323842',
      reflector: '#FFF6E5',
      bulb: '#FF9E2C'
    },
    classic_banker: {
      enamel: '#276348',
      wood: '#6E4726',
      brass: '#E2B254',
      dark: '#2A2F38',
      reflector: '#FFF2D6',
      bulb: '#FFB347'
    },
    studio_matte: {
      enamel: '#3B4350',
      wood: '#B88B5A',
      brass: '#B8C4D0',
      dark: '#242931',
      reflector: '#F2F6FA',
      bulb: '#FFD27D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_sage;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const rBase = 0.105 * S;
  const basePadH = 0.008 * S;
  const baseTotalH = 0.042 * S;
  const lowerLen = armReach * 0.54 * S;
  const upperLen = armReach * 0.48 * S;
  const rStrut = 0.0085 * S;
  const rKnuckle = 0.018 * S;
  const rShadeTop = 0.036 * S;
  const rShadeRim = 0.092 * S;
  const shadeH = 0.128 * S;
  const rBulb = 0.024 * S;
  const rCord = 0.0052 * S;
  const baseJointZ = -rBase * 0.28;
  const baseJointY = baseTotalH + 0.034 * S;
  const switchY = baseTotalH * 0.88;
  const switchZ = rBase * 0.54;
  const trayW = 0.095 * S;
  const trayH = 0.024 * S;
  const trayD = 0.145 * S;
  const trayX = rBase + trayW * 0.36;
  const trayZ = 0.012 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);
  const bevSeg = Math.max(2, roleProfile.bevelSegments || 2);

  const L = strictLayout({
    S, rBase, basePadH, baseTotalH, lowerLen, upperLen,
    rStrut, rKnuckle, rShadeTop, rShadeRim, shadeH, rBulb, rCord,
    baseJointZ, baseJointY, switchY, switchZ,
    trayW, trayH, trayD, trayX, trayZ, smooth, bevSeg
  });

  const matEnamel = makeMat('mat_lamp_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.42,
    metalness: 0.10,
    hdrClearcoat: 0.45,
    hdrClearcoatRoughness: 0.24,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_lamp_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matReflector = makeMat('mat_lamp_reflector', 'cloth_accent', {
    color: pal.reflector,
    roughness: 0.52,
    metalness: 0.02,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 0.42 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matBulbCore = makeMat('mat_lamp_bulb_core', 'emissive_core', {
    color: bulbHex,
    roughness: 0.12,
    metalness: 0.05,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.85 : 0.20,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matIndicator = makeMat('mat_lamp_indicator', 'emissive_core', {
    color: bulbHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.35 : 0.08,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#FFF9EE',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_sage;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_lamp_enamel) matByName.mat_lamp_enamel.color.set(p.enamel);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_dark) matByName.mat_lamp_dark.color.set(p.dark);
    if (matByName.mat_lamp_reflector) {
      matByName.mat_lamp_reflector.color.set(p.reflector);
      setDayEmissive(matByName.mat_lamp_reflector, '#000000', 0.0);
      setNightEmissive(matByName.mat_lamp_reflector, bHex, 0.42);
    }
    if (matByName.mat_lamp_bulb_core) {
      matByName.mat_lamp_bulb_core.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb_core, bHex, 0.20);
      setNightEmissive(matByName.mat_lamp_bulb_core, bHex, 1.85);
    }
    if (matByName.mat_lamp_indicator) {
      matByName.mat_lamp_indicator.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_indicator, bHex, 0.08);
      setNightEmissive(matByName.mat_lamp_indicator, bHex, 1.35);
    }
  });

  // ---- Primary Massing: Weighted Base & Non-Slip Pad ----
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase * 0.96, L.basePadH * 0.55],
    [L.rBase * 0.92, L.basePadH],
    [0, L.basePadH]
  ], 24);
  const basePad = markNamedPart(makeMesh('lamp_base_pad', padGeo, matDark));
  animGroup.add(basePad);
  padGeo.dispose();

  const baseBodyGeo = makeLatheProfile([
    [0, L.basePadH * 0.75],
    [L.rBase * 0.98, L.basePadH * 0.75],
    [L.rBase, L.basePadH + 0.008 * S],
    [L.rBase * 0.98, L.basePadH + 0.019 * S],
    [L.rBase * 0.88, L.baseTotalH * 0.86],
    [L.rBase * 0.76, L.baseTotalH],
    [0, L.baseTotalH]
  ], 28);
  const baseBody = markNamedPart(makeMesh('lamp_base_body', baseBodyGeo, matEnamel));
  animGroup.add(baseBody);
  baseBodyGeo.dispose();

  const waistRingGeo = new THREE.TorusGeometry(L.rBase * 0.975, 0.0042 * S, 8, 28);
  const waistRing = makeMesh('lamp_base_brass_ring', waistRingGeo, matBrass);
  waistRing.rotation.x = Math.PI * 0.5;
  waistRing.position.set(0, L.basePadH + 0.011 * S, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  const woodInlayGeo = makeLatheProfile([
    [0, L.baseTotalH - 0.004 * S],
    [L.rBase * 0.72, L.baseTotalH - 0.004 * S],
    [L.rBase * 0.70, L.baseTotalH + 0.005 * S],
    [0, L.baseTotalH + 0.005 * S]
  ], 24);
  const woodInlay = markNamedPart(makeMesh('lamp_base_wood_inlay', woodInlayGeo, matWood));
  animGroup.add(woodInlay);
  woodInlayGeo.dispose();

  // ---- Front Power Switch Escutcheon & Tactile Toggle Lever ----
  const switchPlateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.056 * S, 0.012 * S, 0.032 * S, 0.004 * S, { segments: L.bevSeg, smoothness: L.smooth })
  );
  const switchPlate = markNamedPart(makeMesh('lamp_switch_plate', switchPlateGeo, matBrass));
  switchPlate.position.set(0, L.switchY + 0.003 * S, L.switchZ);
  animGroup.add(switchPlate);
  switchPlateGeo.dispose();

  const switchCollarGeo = makeLatheProfile([
    [0, 0],
    [0.0085 * S, 0],
    [0.0075 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 12);
  const switchCollar = makeMesh('lamp_switch_collar', switchCollarGeo, matDark);
  switchCollar.position.set(-0.006 * S, L.switchY + 0.006 * S, L.switchZ);
  animGroup.add(switchCollar);
  switchCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.006 * S, L.switchY + 0.010 * S, L.switchZ], {
    role: 'power_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', {
    rot: [nightMode ? 0.42 : -0.42, 0, 0]
  });
  const leverBatGeo = makeLatheProfile([
    [0, -0.003 * S],
    [0.0032 * S, -0.003 * S],
    [0.0048 * S, 0.014 * S],
    [0.0056 * S, 0.019 * S],
    [0.0036 * S, 0.022 * S],
    [0, 0.023 * S]
  ], 12);
  const leverBat = markNamedPart(makeMesh('lamp_toggle_lever', leverBatGeo, matBrass));
  leverOffset.add(leverBat);
  leverBatGeo.dispose();

  const indBezelGeo = makeLatheProfile([
    [0, 0],
    [0.0065 * S, 0],
    [0.0058 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 12);
  const indBezel = makeMesh('lamp_indicator_bezel', indBezelGeo, matDark);
  indBezel.position.set(0.015 * S, L.switchY + 0.006 * S, L.switchZ);
  animGroup.add(indBezel);
  indBezelGeo.dispose();

  const indJewelGeo = new THREE.SphereGeometry(0.0044 * S, 10, 8);
  const indJewel = markNamedPart(makeMesh('lamp_power_indicator', indJewelGeo, matIndicator, false));
  indJewel.position.set(0.015 * S, L.switchY + 0.0115 * S, L.switchZ);
  animGroup.add(indJewel);
  indJewelGeo.dispose();

  // ---- Maker Medallion Plaque & Surface Decal ----
  const rBadge = 0.017 * S;
  const badgeGeo = makeLatheProfile([
    [0, 0],
    [rBadge, 0],
    [rBadge, 0.004 * S],
    [rBadge * 0.92, 0.0055 * S],
    [0, 0.0055 * S]
  ], 18);
  const badgeMesh = makeMesh('lamp_maker_badge', badgeGeo, matBrass);
  badgeMesh.position.set(-L.rBase * 0.42, L.baseTotalH + 0.003 * S, L.rBase * 0.22);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_lamp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUX', w * 0.5, h * 0.43, w * 0.68);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.fillText('NO.04', w * 0.5, h * 0.65, w * 0.64);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('lamp_badge_decal', badgeMesh, matBadgeDecal, [rBadge * 1.65, rBadge * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0022 * S,
    parent: animGroup
  });

  // ---- Rear Power Cord & Strain-Relief Grommet (Back-3/4 Polish) ----
  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.009 * S, 0.010 * S],
    [0.007 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  const grommet = makeMesh('lamp_cord_grommet', grommetGeo, matBrass);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.basePadH + 0.012 * S, -L.rBase * 0.90);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [0, L.basePadH + 0.012 * S, -L.rBase * 0.96],
    [-0.012 * S, L.rCord + 0.008 * S, -L.rBase - 0.028 * S],
    [-0.058 * S, L.rCord, -L.rBase - 0.052 * S],
    [-0.108 * S, L.rCord, -L.rBase - 0.024 * S],
    [-0.128 * S, L.rCord, -L.rBase + 0.026 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 18, 8, { profile: 'round', capEnds: true });
  const cordMesh = markNamedPart(makeMesh('lamp_power_cord', cordGeo, matDark));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.022 * S, 0.016 * S, 0.028 * S, 0.004 * S, { segments: 1, smoothness: L.smooth })
  );
  const plugMesh = makeMesh('lamp_cord_plug', plugGeo, matDark);
  plugMesh.position.set(-0.130 * S, 0.008 * S, -L.rBase + 0.036 * S);
  plugMesh.rotation.y = 0.22;
  animGroup.add(plugMesh);
  plugGeo.dispose();

  // ---- Structural Knob: Optional Side Catch-All Tray, Pencil & Rotary Dimmer ----
  if (hasAccessoryTray) {
    const trayPadGeo = makeRoundedBox(L.trayW * 0.92, L.basePadH, L.trayD * 0.92, 0.004 * S, { segments: 1, smoothness: L.smooth });
    const trayPad = makeMesh('lamp_tray_pad', trayPadGeo, matDark);
    trayPad.position.set(L.trayX, L.basePadH * 0.5, L.trayZ);
    animGroup.add(trayPad);
    trayPadGeo.dispose();

    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.58, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('lamp_accessory_tray', trayGeo, matWood));
    trayMesh.position.set(L.trayX, L.basePadH * 0.8 + L.trayH * 0.5, L.trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.034 * S, 0.014 * S, 0.044 * S, 0.003 * S, { segments: 1, smoothness: L.smooth })
    );
    const trayBridge = makeMesh('lamp_tray_bridge', bridgeGeo, matBrass);
    trayBridge.position.set(L.rBase * 0.88, L.basePadH + 0.010 * S, L.trayZ);
    animGroup.add(trayBridge);
    bridgeGeo.dispose();

    const rPencil = 0.0048 * S;
    const pencilLen = L.trayD * 0.68;
    const pencilGeo = makeLatheProfile([
      [0, -pencilLen * 0.5],
      [rPencil, -pencilLen * 0.5],
      [rPencil, pencilLen * 0.34],
      [rPencil * 0.22, pencilLen * 0.48],
      [0, pencilLen * 0.5]
    ], 8);
    const pencilMesh = markNamedPart(makeMesh('lamp_tray_pencil', pencilGeo, matEnamel));
    pencilMesh.rotation.x = Math.PI * 0.5;
    pencilMesh.rotation.z = (rand() - 0.5) * 0.14;
    pencilMesh.position.set(L.trayX - 0.010 * S, L.basePadH * 0.8 + L.trayH * 0.42 + rPencil, L.trayZ + 0.004 * S);
    animGroup.add(pencilMesh);
    pencilGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [rPencil * 1.08, 0],
      [rPencil * 1.08, 0.014 * S],
      [0, 0.014 * S]
    ], 8);
    const ferrule = makeMesh('lamp_pencil_ferrule', ferruleGeo, matBrass);
    ferrule.rotation.x = Math.PI * 0.5;
    ferrule.rotation.z = pencilMesh.rotation.z;
    ferrule.position.set(
      L.trayX - 0.010 * S + Math.sin(pencilMesh.rotation.z) * (pencilLen * 0.48),
      L.basePadH * 0.8 + L.trayH * 0.42 + rPencil,
      L.trayZ + 0.004 * S - Math.cos(pencilMesh.rotation.z) * (pencilLen * 0.48)
    );
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    const rDial = 0.015 * S;
    const dialGeo = makeLatheProfile([
      [0, 0],
      [rDial * 1.08, 0],
      [rDial, 0.006 * S],
      [rDial * 0.92, 0.016 * S],
      [rDial * 0.78, 0.019 * S],
      [0, 0.019 * S]
    ], 16);
    const dialMesh = markNamedPart(makeMesh('lamp_dimmer_dial', dialGeo, matBrass));
    dialMesh.position.set(-L.rBase * 0.48, L.baseTotalH + 0.001 * S, -L.rBase * 0.12);
    animGroup.add(dialMesh);
    dialGeo.dispose();
  }

  // ---- Base Swivel Pedestal & Yoke Clevis ----
  const pedGeo = makeLatheProfile([
    [0, L.baseTotalH - 0.005 * S],
    [0.028 * S, L.baseTotalH - 0.005 * S],
    [0.026 * S, L.baseTotalH + 0.008 * S],
    [0.020 * S, L.baseTotalH + 0.018 * S],
    [0.018 * S, L.baseTotalH + 0.026 * S],
    [0, L.baseTotalH + 0.026 * S]
  ], 18);
  const pedMesh = markNamedPart(makeMesh('lamp_swivel_pedestal', pedGeo, matBrass));
  pedMesh.position.set(0, 0, L.baseJointZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.009 * S, 0.028 * S, 0.026 * S, 0.003 * S, { segments: 1, smoothness: L.smooth })
  );
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`lamp_base_clevis_${sx > 0 ? 'l' : 'r'}`, earGeo, matBrass);
    ear.position.set(sx * 0.016 * S, L.baseJointY - 0.004 * S, L.baseJointZ);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const thumbGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.013 * S, 0.007 * S],
    [0.009 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  const lowerThumb = makeMesh('lamp_lower_thumbscrew', thumbGeo, matBrass);
  lowerThumb.rotation.z = -Math.PI * 0.5;
  lowerThumb.position.set(0.022 * S, L.baseJointY, L.baseJointZ);
  animGroup.add(lowerThumb);

  // ---- Articulated Arm Chain: Lower Parallelogram Arm ----
  const lowerTilt = -0.34 + (armPose - 0.35) * 0.28;
  const upperTilt = 1.14 - (armPose - 0.35) * 0.44;
  const desiredShadeWorldX = -0.28 - (armPose - 0.35) * 0.14;
  const shadeTilt = desiredShadeWorldX - (lowerTilt + upperTilt);

  const armLowerPivot = markNamedPart(mountPivotAtLocal('arm_lower_pivot', animGroup, [0, L.baseJointY, L.baseJointZ], {
    role: 'lower_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 35] },
    defaultOpenRatio: armPose
  }));
  const armLowerOffset = makeOffsetGroup(armLowerPivot, 'arm_lower_offset', { rot: [lowerTilt, 0, 0] });

  const lowerHubGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rKnuckle * 0.85, -0.022 * S],
    [L.rKnuckle * 0.85, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const lowerHub = makeMesh('lamp_lower_hub', lowerHubGeo, matDark);
  lowerHub.rotation.z = Math.PI * 0.5;
  armLowerOffset.add(lowerHub);
  lowerHubGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `lamp_lower_rail_${tag}`,
      [sx * 0.014 * S, 0, 0],
      [sx * 0.014 * S, L.lowerLen, 0],
      [L.rStrut, L.rStrut * 0.92],
      matEnamel,
      { embed: 0.008 * S, radialSeg: 10, parent: armLowerOffset }
    );
    makeStrutBetween(
      `lamp_lower_spring_${tag}`,
      [sx * 0.022 * S, 0.014 * S, -0.014 * S],
      [sx * 0.022 * S, L.lowerLen * 0.54, -0.012 * S],
      0.0052 * S,
      matBrass,
      { embed: 0.006 * S, radialSeg: 10, parent: armLowerOffset }
    );
  }

  const braceGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.044 * S, 0.014 * S, 0.024 * S, 0.004 * S, { segments: 1, smoothness: L.smooth })
  );
  const lowerBrace = makeMesh('lamp_lower_brace', braceGeo, matBrass);
  lowerBrace.position.set(0, L.lowerLen * 0.54, -0.004 * S);
  armLowerOffset.add(lowerBrace);
  braceGeo.dispose();

  // ---- Articulated Arm Chain: Elbow Knuckle & Upper Boom ----
  const armUpperPivot = markNamedPart(mountPivotAtLocal('arm_upper_pivot', armLowerOffset, [0, L.lowerLen, 0], {
    role: 'elbow_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 55] },
    defaultOpenRatio: armPose
  }));
  const armUpperOffset = makeOffsetGroup(armUpperPivot, 'arm_upper_offset', { rot: [upperTilt, 0, 0] });

  const elbowDrumGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rKnuckle, -0.024 * S],
    [L.rKnuckle * 1.06, -0.018 * S],
    [L.rKnuckle * 1.06, 0.018 * S],
    [L.rKnuckle, 0.024 * S],
    [0, 0.024 * S]
  ], 18);
  const elbowDrum = markNamedPart(makeMesh('lamp_elbow_knuckle', elbowDrumGeo, matBrass));
  elbowDrum.rotation.z = Math.PI * 0.5;
  armUpperOffset.add(elbowDrum);
  elbowDrumGeo.dispose();

  const elbowThumb = makeMesh('lamp_elbow_thumbscrew', thumbGeo, matDark);
  elbowThumb.rotation.z = Math.PI * 0.5;
  elbowThumb.position.set(-0.024 * S, 0, 0);
  armUpperOffset.add(elbowThumb);

  makeStrutBetween(
    'lamp_upper_boom',
    [0, 0, 0],
    [0, L.upperLen, 0],
    [L.rStrut * 1.25, L.rStrut * 0.95],
    matEnamel,
    { embed: 0.010 * S, radialSeg: 12, parent: armUpperOffset }
  );

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `lamp_upper_tie_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.013 * S, 0.012 * S, -0.012 * S],
      [sx * 0.011 * S, L.upperLen * 0.78, -0.010 * S],
      0.0036 * S,
      matBrass,
      { embed: 0.006 * S, radialSeg: 8, parent: armUpperOffset }
    );
  }

  const clipGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.026 * S, 0.003 * S, { segments: 1, smoothness: L.smooth });
  const upperClip = makeMesh('lamp_upper_cable_clip', clipGeo, matBrass);
  upperClip.position.set(0, L.upperLen * 0.78, -0.004 * S);
  armUpperOffset.add(upperClip);
  clipGeo.dispose();

  const elbowLoopGeo = makeTaperedTube([
    [0, 0.006 * S, -0.016 * S],
    [0.010 * S, -0.014 * S, -0.032 * S],
    [0, -0.022 * S, -0.018 * S]
  ], L.rCord * 0.85, 10, 8, { profile: 'round', capEnds: true });
  const elbowLoop = makeMesh('lamp_elbow_cord_loop', elbowLoopGeo, matDark);
  armUpperOffset.add(elbowLoop);
  elbowLoopGeo.dispose();

  // ---- Articulated Shade Pivot, Bell Shade, Vent Cap & Edison Bulb ----
  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', armUpperOffset, [0, L.upperLen, 0], {
    role: 'shade_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 45] },
    defaultOpenRatio: armPose
  }));
  const shadeOffset = makeOffsetGroup(shadePivot, 'shade_tilt_offset', { rot: [shadeTilt, 0, 0] });

  const shadeKnuckleGeo = makeLatheProfile([
    [0, -0.017 * S],
    [0.013 * S, -0.017 * S],
    [0.013 * S, 0.017 * S],
    [0, 0.017 * S]
  ], 14);
  const shadeKnuckle = markNamedPart(makeMesh('lamp_shade_knuckle', shadeKnuckleGeo, matBrass));
  shadeKnuckle.rotation.z = Math.PI * 0.5;
  shadeOffset.add(shadeKnuckle);
  shadeKnuckleGeo.dispose();

  const shadeThumb = makeMesh('lamp_shade_thumbscrew', thumbGeo, matBrass);
  shadeThumb.rotation.z = -Math.PI * 0.5;
  shadeThumb.position.set(0.017 * S, 0, 0);
  shadeOffset.add(shadeThumb);
  thumbGeo.dispose();

  const shadeCenterZ = 0.030 * S;
  const shadeTopY = 0.010 * S;
  const shadeRimY = shadeTopY - L.shadeH;

  makeStrutBetween(
    'lamp_shade_gooseneck',
    [0, 0, 0],
    [0, shadeTopY + 0.016 * S, shadeCenterZ],
    [0.0085 * S, 0.011 * S],
    matBrass,
    { embed: 0.008 * S, radialSeg: 10, parent: shadeOffset }
  );

  // Double-walled watertight enameled bell shade
  const shadeOuterGeo = makeLatheProfile([
    [0, shadeTopY + 0.012 * S],
    [L.rShadeTop * 0.86, shadeTopY + 0.012 * S],
    [L.rShadeTop, shadeTopY - 0.004 * S],
    [L.rShadeTop * 1.18, shadeTopY - L.shadeH * 0.24],
    [L.rShadeRim * 0.80, shadeTopY - L.shadeH * 0.62],
    [L.rShadeRim, shadeRimY + 0.008 * S],
    [L.rShadeRim * 0.99, shadeRimY],
    [L.rShadeRim * 0.92, shadeRimY],
    [L.rShadeRim * 0.74, shadeTopY - L.shadeH * 0.62],
    [L.rShadeTop * 1.04, shadeTopY - L.shadeH * 0.24],
    [L.rShadeTop * 0.78, shadeTopY - 0.012 * S],
    [0, shadeTopY - 0.012 * S]
  ], 28);
  const shadeOuter = markNamedPart(makeMesh('lamp_shade_bell', shadeOuterGeo, matEnamel));
  shadeOuter.position.set(0, 0, shadeCenterZ);
  shadeOffset.add(shadeOuter);
  shadeOuterGeo.dispose();

  // Inner warm cream reflector liner (offset inward by 0.006 * S to prevent Z-fighting)
  const reflectorGeo = makeLatheProfile([
    [0, shadeTopY - 0.016 * S],
    [L.rShadeTop * 0.72, shadeTopY - 0.016 * S],
    [L.rShadeTop * 0.96, shadeTopY - L.shadeH * 0.28],
    [L.rShadeRim * 0.68, shadeTopY - L.shadeH * 0.65],
    [L.rShadeRim * 0.87, shadeRimY + 0.006 * S],
    [L.rShadeRim * 0.84, shadeRimY + 0.006 * S],
    [L.rShadeRim * 0.65, shadeTopY - L.shadeH * 0.65],
    [L.rShadeTop * 0.90, shadeTopY - L.shadeH * 0.28],
    [L.rShadeTop * 0.66, shadeTopY - 0.020 * S],
    [0, shadeTopY - 0.020 * S]
  ], 24);
  const reflectorMesh = markNamedPart(makeMesh('lamp_shade_reflector', reflectorGeo, matReflector, false));
  reflectorMesh.position.set(0, 0, shadeCenterZ);
  shadeOffset.add(reflectorMesh);
  reflectorGeo.dispose();

  // Brass rolled rim lip on the bottom mouth of the shade
  const shadeRimGeo = new THREE.TorusGeometry(L.rShadeRim * 0.96, 0.0052 * S, 8, 28);
  const shadeRim = markNamedPart(makeMesh('lamp_shade_brass_rim', shadeRimGeo, matBrass));
  shadeRim.rotation.x = Math.PI * 0.5;
  shadeRim.position.set(0, shadeRimY + 0.001 * S, shadeCenterZ);
  shadeOffset.add(shadeRim);
  shadeRimGeo.dispose();

  // Perforated brass heat-vent cap + cooling fins + finial nut (Top-Down Polish)
  const ventCapGeo = makeLatheProfile([
    [0, shadeTopY + 0.008 * S],
    [L.rShadeTop * 0.94, shadeTopY + 0.008 * S],
    [L.rShadeTop * 0.88, shadeTopY + 0.032 * S],
    [L.rShadeTop * 0.62, shadeTopY + 0.044 * S],
    [0.008 * S, shadeTopY + 0.048 * S],
    [0.011 * S, shadeTopY + 0.056 * S],
    [0, shadeTopY + 0.060 * S]
  ], 20);
  const ventCap = markNamedPart(makeMesh('lamp_vent_cap', ventCapGeo, matBrass));
  ventCap.position.set(0, 0, shadeCenterZ);
  shadeOffset.add(ventCap);
  ventCapGeo.dispose();

  const ventSlotGeo = makeRoundedBox(0.005 * S, 0.014 * S, 0.005 * S, 0.0015 * S, { segments: 1, smoothness: 2.2 });
  for (let vi = 0; vi < 6; vi++) {
    const ang = (vi / 6) * Math.PI * 2;
    const slot = makeMesh(`lamp_vent_slot_${vi + 1}`, ventSlotGeo, matDark, false);
    slot.position.set(
      Math.cos(ang) * L.rShadeTop * 0.88,
      shadeTopY + 0.022 * S,
      shadeCenterZ + Math.sin(ang) * L.rShadeTop * 0.88
    );
    slot.rotation.y = -ang;
    shadeOffset.add(slot);
  }
  ventSlotGeo.dispose();

  // ---- Standard Energy Core Node (`core_pivot`): Edison Bulb ----
  const bulbMountY = shadeTopY - 0.028 * S;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shadeOffset, [0, bulbMountY, shadeCenterZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const socketBaseGeo = makeLatheProfile([
    [0, 0.012 * S],
    [0.014 * S, 0.012 * S],
    [0.013 * S, -0.010 * S],
    [0, -0.010 * S]
  ], 14);
  const bulbSocket = makeMesh('lamp_bulb_socket', socketBaseGeo, matBrass);
  corePivot.add(bulbSocket);
  socketBaseGeo.dispose();

  const bulbCoreGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rBulb * 0.36, -0.014 * S],
    [L.rBulb * 0.68, -0.036 * S],
    [L.rBulb * 0.62, -0.056 * S],
    [L.rBulb * 0.30, -0.066 * S],
    [0, -0.068 * S]
  ], 16);
  const bulbCore = markNamedPart(makeMesh('lamp_bulb_core', bulbCoreGeo, matBulbCore, false));
  corePivot.add(bulbCore);
  bulbCoreGeo.dispose();

  const bulbGlassGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rBulb * 0.56, -0.014 * S],
    [L.rBulb, -0.038 * S],
    [L.rBulb * 0.94, -0.062 * S],
    [L.rBulb * 0.48, -0.076 * S],
    [0, -0.079 * S]
  ], 18);
  const bulbGlass = markNamedPart(makeMesh('lamp_bulb_glass', bulbGlassGeo, matGlass, false));
  corePivot.add(bulbGlass);
  bulbGlassGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket(
    'slot_1',
    animGroup,
    hasAccessoryTray
      ? [L.trayX + 0.014 * S, L.basePadH * 0.8 + L.trayH * 0.44, L.trayZ]
      : [0, L.baseTotalH + 0.005 * S, L.rBase * 0.12],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('vfx_emitter', corePivot, [0, -0.082 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([basePad, baseBody], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shadeOuter, {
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