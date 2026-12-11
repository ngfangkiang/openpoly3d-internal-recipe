// Asset: articulated_desk_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Articulated studio architect desk lamp with nested hinge arms, tension springs, toggle switch, and 3 shade silhouettes.

export const meta = {
  id: 'articulated_desk_lamp',
  name: 'Articulated Desk Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'articulated_light', 'toggleable_lamp', 'customizable_colorway'],
  sceneTags: ['lamp', 'desk', 'lighting', 'studio', 'architect', 'articulated', 'interior', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    light_emitter: 'Lamp bulb emitter center oriented along the downward-forward beam direction for lighting VFX',
    slot_1: 'Front base tray resting zone for tiny desk items like paperclips, coins, or trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_cream',
      options: ['atelier_cream', 'matte_charcoal', 'cobalt_studio', 'sage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    shadeStyle: {
      type: 'select',
      group: 'structure',
      default: 'classic_dome',
      options: ['classic_dome', 'architect_cone', 'industrial_cage']
    },
    poseTilt: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Cream Dome',
      values: { colorway: 'atelier_cream', accentColor: '', armReach: 1.0, shadeStyle: 'classic_dome', poseTilt: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Architect',
      values: { colorway: 'sage_brass', accentColor: '', armReach: 0.75, shadeStyle: 'architect_cone', poseTilt: 0.15, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Charcoal Cage',
      values: { colorway: 'matte_charcoal', accentColor: '', armReach: 1.25, shadeStyle: 'industrial_cage', poseTilt: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cobalt Night Studio',
      values: { colorway: 'cobalt_studio', accentColor: '#FF9E2C', armReach: 1.05, shadeStyle: 'classic_dome', poseTilt: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Extended Cyan Architect',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', armReach: 1.15, shadeStyle: 'architect_cone', poseTilt: 0.80, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_banker_lamp',
    'wall_mounted_sconce',
    'studio_ring_light',
    'drafting_desk_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_cream', 'matte_charcoal', 'cobalt_studio', 'sage_brass'], 'atelier_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.75, 1.30, 1.0);
  const shadeStyle = pick(options.shadeStyle, ['classic_dome', 'architect_cone', 'industrial_cage'], 'classic_dome');
  const poseTilt = clamp(options.poseTilt, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armReach, shadeStyle, poseTilt, nightMode, scale: scaleVal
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
    atelier_cream:  { enamel: '#EFE5D1', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#333840', reflector: '#FFF8EB', bulb: '#FFB85C' },
    matte_charcoal: { enamel: '#383E47', steel: '#9AA6B4', brass: '#D8A852', rubber: '#22262C', reflector: '#FFF4DF', bulb: '#FFAA44' },
    cobalt_studio:  { enamel: '#2F63B8', steel: '#C2CCD6', brass: '#DFB054', rubber: '#29303B', reflector: '#FBF7EE', bulb: '#FFAE42' },
    sage_brass:     { enamel: '#5E846C', steel: '#AEB9B2', brass: '#D9A74E', rubber: '#2E3631', reflector: '#FFF7E8', bulb: '#FFBA60' }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_cream;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const rBase = 0.118 * S;
  const basePadH = 0.010 * S;
  const baseH = 0.042 * S;
  const turretZ = -0.030 * S;
  const turretH = 0.044 * S;
  const lowerArmLen = 0.235 * armReach * S;
  const upperArmLen = 0.220 * armReach * S;
  const armSepX = 0.016 * S;
  const railW = 0.010 * S;
  const railD = 0.015 * S;
  const rDisc = 0.022 * S;
  const rKnob = 0.018 * S;
  const rCord = 0.0055 * S;
  const rShadeTop = (shadeStyle === 'architect_cone' ? 0.036 : 0.044) * S;
  const rShadeBot = (shadeStyle === 'industrial_cage' ? 0.098 : shadeStyle === 'architect_cone' ? 0.092 : 0.088) * S;
  const shadeH = (shadeStyle === 'architect_cone' ? 0.132 : shadeStyle === 'industrial_cage' ? 0.105 : 0.118) * S;
  const neckH = 0.048 * S;
  const rBulb = 0.026 * S;

  const lowerTiltRad = -0.44 + poseTilt * 0.24;
  const upperTiltRad = 1.06 + poseTilt * 0.36;
  const worldUpperAngle = lowerTiltRad + upperTiltRad;
  const targetHeadWorldAngle = -0.44 + poseTilt * 0.30;
  const headTiltRad = targetHeadWorldAngle - worldUpperAngle;
  const switchTiltRad = nightMode ? 0.32 : -0.32;

  const L = strictLayout({
    S, smooth, rBase, basePadH, baseH, turretZ, turretH,
    lowerArmLen, upperArmLen, armSepX, railW, railD,
    rDisc, rKnob, rCord, rShadeTop, rShadeBot, shadeH, neckH, rBulb,
    lowerTiltRad, upperTiltRad, headTiltRad, switchTiltRad
  });

  const matEnamel = makeMat('mat_lamp_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.42,
    metalness: 0.08,
    clearcoat: 0.22,
    hdrClearcoat: 0.46,
    hdrClearcoatRoughness: 0.20,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_lamp_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matReflector = makeMat('mat_lamp_reflector', 'secondary_trim', {
    color: pal.reflector,
    roughness: 0.38,
    metalness: 0.04,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 0.36 : 0.0,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 0.36,
    nightUseAccent: true
  });
  const matBulbCore = makeMat('mat_lamp_bulb_core', 'emissive_core', {
    color: bulbHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.75 : 0.22,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matBulbGlass = makeMat('mat_lamp_bulb_glass', 'glass_clear', {
    color: '#FFFDF7',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });

  const matBadgeDecal = makeCanvasDecal('mat_lamp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5E9D0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER 01', w * 0.5, h * 0.42, w - 40);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('STUDIO LAMP', w * 0.5, h * 0.74, w - 44);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_cream;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_lamp_enamel) matByName.mat_lamp_enamel.color.set(p.enamel);
    if (matByName.mat_lamp_steel) matByName.mat_lamp_steel.color.set(p.steel);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_reflector) {
      matByName.mat_lamp_reflector.color.set(p.reflector);
      setDayEmissive(matByName.mat_lamp_reflector, bHex, 0.0);
      setNightEmissive(matByName.mat_lamp_reflector, bHex, 0.36);
    }
    if (matByName.mat_lamp_bulb_core) {
      matByName.mat_lamp_bulb_core.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb_core, bHex, 0.22);
      setNightEmissive(matByName.mat_lamp_bulb_core, bHex, 1.75);
    }
  });

  // 1. Weighted Stepped Base, Switch Console, Maker Plaque & Rear Power Cord
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 0.98, L.basePadH * 0.45],
    [L.rBase * 0.94, L.basePadH],
    [0, L.basePadH]
  ], 24);
  const padMesh = makeMesh('lamp_base_pad', padGeo, matRubber);
  animGroup.add(padMesh);
  padGeo.dispose();

  const baseBodyGeo = makeLatheProfile([
    [0, L.basePadH * 0.65],
    [L.rBase * 0.95, L.basePadH * 0.65],
    [L.rBase, L.basePadH + L.baseH * 0.22],
    [L.rBase * 0.96, L.basePadH + L.baseH * 0.64],
    [L.rBase * 0.84, L.basePadH + L.baseH * 0.92],
    [L.rBase * 0.72, L.basePadH + L.baseH],
    [0, L.basePadH + L.baseH]
  ], 28);
  const baseBodyMesh = markNamedPart(makeMesh('lamp_base_body', baseBodyGeo, matEnamel));
  animGroup.add(baseBodyMesh);
  baseBodyGeo.dispose();

  const trimRingGeo = makeLatheProfile([
    [L.rBase * 0.73, L.basePadH + L.baseH * 0.88],
    [L.rBase * 0.87, L.basePadH + L.baseH * 0.88],
    [L.rBase * 0.89, L.basePadH + L.baseH * 0.94],
    [L.rBase * 0.84, L.basePadH + L.baseH * 1.01],
    [L.rBase * 0.73, L.basePadH + L.baseH * 1.01],
    [L.rBase * 0.73, L.basePadH + L.baseH * 0.88]
  ], 28);
  const trimRingMesh = makeMesh('lamp_base_trim_ring', trimRingGeo, matBrass);
  animGroup.add(trimRingMesh);
  trimRingGeo.dispose();

  const switchHousingGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(0.056 * S, 0.018 * S, 0.044 * S, 0.008 * S, 0.007 * S, 0.004 * S, { upAxis: '+y' })
  );
  const switchHousing = markNamedPart(makeMesh('lamp_switch_console', switchHousingGeo, matBrass));
  switchHousing.position.set(0, L.basePadH + L.baseH + 0.003 * S, L.rBase * 0.42);
  animGroup.add(switchHousing);
  switchHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -0.008 * S, L.basePadH + L.baseH + 0.009 * S, L.rBase * 0.42
  ], {
    role: 'power_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 30] },
    defaultOpenRatio: nightMode ? 1 : 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', { rot: [L.switchTiltRad, 0, 0] });
  const toggleGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.0045 * S, -0.004 * S],
    [0.0038 * S, 0.014 * S],
    [0.0062 * S, 0.020 * S],
    [0.0048 * S, 0.024 * S],
    [0, 0.025 * S]
  ], 12);
  const toggleMesh = makeMesh('lamp_toggle_bat', toggleGeo, matSteel);
  leverOffset.add(toggleMesh);
  toggleGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.0052 * S, 10, 8);
  const statusLed = makeMesh('lamp_status_led', statusLedGeo, matBulbCore, false);
  statusLed.position.set(0.014 * S, L.basePadH + L.baseH + 0.011 * S, L.rBase * 0.42);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const plaqueHost = makeMesh('lamp_nameplate_bezel', plaqueHostGeo, matBrass);
  plaqueHost.position.set(0, L.basePadH + L.baseH * 0.48, L.rBase * 0.94);
  plaqueHost.rotation.x = -0.26;
  animGroup.add(plaqueHost);
  plaqueHostGeo.dispose();

  mountSurfaceDecal('lamp_brand_plaque', plaqueHost, matBadgeDecal, [0.048 * S, 0.017 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: plaqueHost
  });

  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.010 * S, 0.016 * S],
    [0.0075 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  const grommet = makeMesh('lamp_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.basePadH + 0.012 * S, -L.rBase * 0.92);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.basePadH + 0.011 * S, -L.rBase * 0.96],
    [0.008 * S, L.rCord + 0.002 * S, -L.rBase - 0.036 * S],
    [0.042 * S, L.rCord, -L.rBase - 0.068 * S],
    [0.088 * S, L.rCord, -L.rBase - 0.054 * S],
    [0.118 * S, L.rCord, -L.rBase - 0.078 * S]
  ], L.rCord, 18, 8, { capEnds: true });
  const cordMesh = makeMesh('lamp_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 2. Base Swivel Turret & Clevis
  const baseSwivelPivot = markNamedPart(mountPivotAtLocal('base_swivel_pivot', animGroup, [
    0, L.basePadH + L.baseH - 0.006 * S, L.turretZ
  ], {
    role: 'turret_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-165, 165] }
  }));

  const turretCollarGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.030 * S, 0.012 * S],
    [0.024 * S, 0.024 * S],
    [0.022 * S, L.turretH * 0.72],
    [0, L.turretH * 0.72]
  ], 20);
  const turretCollar = makeMesh('lamp_turret_collar', turretCollarGeo, matBrass);
  baseSwivelPivot.add(turretCollar);
  turretCollarGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.034 * S, 0.028 * S, 0.004 * S, 2, L.smooth));
  for (const [eIdx, sx] of [-1, 1].entries()) {
    const ear = makeMesh(`lamp_turret_ear_${eIdx === 0 ? 'r' : 'l'}`, earGeo, matSteel);
    ear.position.set(sx * (L.armSepX + 0.009 * S), L.turretH * 0.85, 0);
    baseSwivelPivot.add(ear);
  }
  earGeo.dispose();

  const axleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, (L.armSepX * 2 + 0.042 * S), 12);
  axleGeo.rotateZ(Math.PI * 0.5);
  const baseAxle = makeMesh('lamp_base_joint_bolt', axleGeo, matBrass);
  baseAxle.position.set(0, L.turretH, 0);
  baseSwivelPivot.add(baseAxle);

  // 3. Lower Articulated Arm Chain
  const armLowerPivot = markNamedPart(mountPivotAtLocal('arm_lower_pivot', baseSwivelPivot, [0, L.turretH, 0], {
    role: 'lower_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] },
    defaultOpenRatio: poseTilt
  }));
  const armLowerOffset = makeOffsetGroup(armLowerPivot, 'arm_lower_offset', { rot: [L.lowerTiltRad, 0, 0] });

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.lowerArmLen + 0.014 * S, L.railD, 0.0032 * S, 2, L.smooth));
  for (const [rIdx, sx] of [-1, 1].entries()) {
    const rail = makeMesh(`lamp_lower_rail_${rIdx === 0 ? 'r' : 'l'}`, lowerRailGeo, matSteel);
    rail.position.set(sx * L.armSepX, L.lowerArmLen * 0.5, 0);
    armLowerOffset.add(rail);
  }
  lowerRailGeo.dispose();

  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armSepX * 2 + 0.006 * S, 0.014 * S, L.railD * 1.15, 0.003 * S, 1, L.smooth));
  for (const [bIdx, frac] of [0.22, 0.56, 0.82].entries()) {
    const brace = makeMesh(`lamp_lower_brace_${bIdx + 1}`, braceGeo, matBrass);
    brace.position.set(0, L.lowerArmLen * frac, 0);
    armLowerOffset.add(brace);
  }

  // Twin external tension springs along lower arm
  const springCoilGeo = makeLatheProfile([
    [0, -0.042 * S],
    [0.0055 * S, -0.042 * S],
    [0.0085 * S, -0.034 * S],
    [0.0060 * S, -0.026 * S],
    [0.0085 * S, -0.018 * S],
    [0.0060 * S, -0.010 * S],
    [0.0085 * S, -0.002 * S],
    [0.0060 * S, 0.006 * S],
    [0.0085 * S, 0.014 * S],
    [0.0060 * S, 0.022 * S],
    [0.0085 * S, 0.030 * S],
    [0.0055 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 10);

  for (const [sIdx, sx] of [-1, 1].entries()) {
    const tag = sIdx === 0 ? 'r' : 'l';
    const xSpring = sx * (L.armSepX + 0.012 * S);
    const pBot = [xSpring, 0.022 * S, -0.016 * S];
    const pTop = [xSpring, L.lowerArmLen * 0.58, -0.004 * S];
    makeStrutBetween(`lamp_lower_spring_rod_${tag}`, pBot, pTop, 0.0028 * S, matBrass, {
      embed: 0.006 * S, radialSeg: 8, parent: armLowerOffset
    });
    const springCoil = makeMesh(`lamp_lower_spring_coil_${tag}`, springCoilGeo, matSteel);
    springCoil.position.set(xSpring, (pBot[1] + pTop[1]) * 0.5, (pBot[2] + pTop[2]) * 0.5);
    springCoil.rotation.x = Math.atan2(pTop[2] - pBot[2], pTop[1] - pBot[1]);
    armLowerOffset.add(springCoil);
  }
  springCoilGeo.dispose();

  const lowerCableGeo = makeTaperedTube([
    [0, 0.015 * S, -0.012 * S],
    [0, L.lowerArmLen * 0.5, -0.016 * S],
    [0, L.lowerArmLen - 0.008 * S, -0.014 * S]
  ], L.rCord * 0.85, 10, 6, { capEnds: true });
  const lowerCable = makeMesh('lamp_lower_cable', lowerCableGeo, matRubber);
  armLowerOffset.add(lowerCable);
  lowerCableGeo.dispose();

  // 4. Elbow Friction Joint & Upper Articulated Arm
  const armUpperPivot = markNamedPart(mountPivotAtLocal('arm_upper_pivot', armLowerOffset, [0, L.lowerArmLen, 0], {
    role: 'elbow_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 110] },
    defaultOpenRatio: poseTilt
  }));

  const discGeo = makeLatheProfile([
    [0, -0.005 * S],
    [L.rDisc, -0.005 * S],
    [L.rDisc, 0.004 * S],
    [L.rDisc * 0.86, 0.007 * S],
    [0, 0.007 * S]
  ], 18);
  discGeo.rotateZ(Math.PI * 0.5);
  for (const [dIdx, sx] of [-1, 1].entries()) {
    const disc = makeMesh(`lamp_elbow_disc_${dIdx === 0 ? 'r' : 'l'}`, discGeo, matBrass);
    disc.position.set(sx * (L.armSepX + 0.007 * S), 0, 0);
    armUpperPivot.add(disc);
  }
  discGeo.dispose();

  // Asymmetric chunky brass wing-knob on right side (-X)
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.52, 0],
    [L.rKnob * 0.62, 0.012 * S],
    [L.rKnob, 0.016 * S],
    [L.rKnob * 0.94, 0.026 * S],
    [L.rKnob * 0.65, 0.030 * S],
    [0, 0.030 * S]
  ], 14);
  knobGeo.rotateZ(Math.PI * 0.5);
  const elbowKnob = markNamedPart(makeMesh('lamp_elbow_tension_knob', knobGeo, matBrass));
  elbowKnob.position.set(-(L.armSepX + 0.011 * S), 0, 0);
  armUpperPivot.add(elbowKnob);
  knobGeo.dispose();

  const elbowBolt = makeMesh('lamp_elbow_axle', axleGeo, matSteel);
  armUpperPivot.add(elbowBolt);
  axleGeo.dispose();

  const armUpperOffset = makeOffsetGroup(armUpperPivot, 'arm_upper_offset', { rot: [L.upperTiltRad, 0, 0] });

  const upperRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.92, L.upperArmLen + 0.012 * S, L.railD * 0.92, 0.003 * S, 2, L.smooth));
  for (const [uIdx, sx] of [-1, 1].entries()) {
    const uRail = makeMesh(`lamp_upper_rail_${uIdx === 0 ? 'r' : 'l'}`, upperRailGeo, matSteel);
    uRail.position.set(sx * (L.armSepX * 0.84), L.upperArmLen * 0.5, 0);
    armUpperOffset.add(uRail);
  }
  upperRailGeo.dispose();

  for (const [ubIdx, frac] of [0.34, 0.72].entries()) {
    const uBrace = makeMesh(`lamp_upper_brace_${ubIdx + 1}`, braceGeo, matBrass);
    uBrace.scale.set(0.86, 0.90, 0.90);
    uBrace.position.set(0, L.upperArmLen * frac, 0);
    armUpperOffset.add(uBrace);
  }
  braceGeo.dispose();

  makeStrutBetween('lamp_upper_tension_rod', [0, 0.018 * S, 0.016 * S], [0, L.upperArmLen * 0.82, 0.011 * S], 0.0032 * S, matBrass, {
    embed: 0.006 * S, radialSeg: 8, parent: armUpperOffset
  });

  const upperCableGeo = makeTaperedTube([
    [0, -0.008 * S, -0.018 * S],
    [0, L.upperArmLen * 0.45, -0.016 * S],
    [0, L.upperArmLen - 0.010 * S, -0.012 * S]
  ], L.rCord * 0.82, 10, 6, { capEnds: true });
  const upperCable = makeMesh('lamp_upper_cable', upperCableGeo, matRubber);
  armUpperOffset.add(upperCable);
  upperCableGeo.dispose();

  // 5. Lamp Head Pivot, Swivel Yoke, Hollow Shade, Bulb & Structural Silhouette Variants
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', armUpperOffset, [0, L.upperArmLen, 0], {
    role: 'lamp_head_aim',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-95, 45], y: [-60, 60] },
    defaultOpenRatio: poseTilt
  }));

  const wristJointGeo = new THREE.SphereGeometry(0.016 * S, 12, 10);
  const wristJoint = makeMesh('lamp_head_knuckle', wristJointGeo, matBrass);
  lampHeadPivot.add(wristJoint);
  wristJointGeo.dispose();

  const lampHeadOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [L.headTiltRad, 0, 0] });

  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.042 * S, 0.014 * S, 0.003 * S, 1, L.smooth));
  for (const [yIdx, sx] of [-1, 1].entries()) {
    const yArm = makeMesh(`lamp_head_yoke_${yIdx === 0 ? 'r' : 'l'}`, yokeArmGeo, matBrass);
    yArm.position.set(sx * 0.016 * S, -0.016 * S, 0);
    lampHeadOffset.add(yArm);
  }
  yokeArmGeo.dispose();

  // Ribbed heat-sink neck housing
  const neckGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.022 * S, -0.018 * S],
    [0.028 * S, -0.026 * S],
    [0.024 * S, -0.034 * S],
    [0.030 * S, -0.042 * S],
    [0.026 * S, -0.050 * S],
    [L.rShadeTop * 0.96, -0.018 * S - L.neckH],
    [0, -0.018 * S - L.neckH]
  ], 20);
  const neckMesh = markNamedPart(makeMesh('lamp_head_neck', neckGeo, matBrass));
  lampHeadOffset.add(neckMesh);
  neckGeo.dispose();

  const shadeTopY = -0.014 * S - L.neckH;
  const shadeBotY = shadeTopY - L.shadeH;
  const wallT = 0.006 * S;

  // Watertight double-walled outer shade profile tailored to shadeStyle
  const shadePairs = shadeStyle === 'architect_cone'
    ? [
        [0, shadeTopY + 0.004 * S],
        [L.rShadeTop, shadeTopY],
        [L.rShadeTop * 1.38, shadeTopY - L.shadeH * 0.28],
        [L.rShadeBot * 0.84, shadeTopY - L.shadeH * 0.72],
        [L.rShadeBot, shadeBotY + 0.008 * S],
        [L.rShadeBot * 1.02, shadeBotY + 0.002 * S],
        [L.rShadeBot - wallT, shadeBotY],
        [L.rShadeBot * 0.82 - wallT, shadeTopY - L.shadeH * 0.72],
        [L.rShadeTop - wallT, shadeTopY - 0.008 * S],
        [0, shadeTopY - 0.008 * S]
      ]
    : shadeStyle === 'industrial_cage'
    ? [
        [0, shadeTopY + 0.004 * S],
        [L.rShadeTop * 1.05, shadeTopY],
        [L.rShadeTop * 1.42, shadeTopY - L.shadeH * 0.22],
        [L.rShadeBot * 0.92, shadeTopY - L.shadeH * 0.65],
        [L.rShadeBot, shadeBotY + 0.012 * S],
        [L.rShadeBot * 1.03, shadeBotY + 0.003 * S],
        [L.rShadeBot - wallT, shadeBotY],
        [L.rShadeBot * 0.88 - wallT, shadeTopY - L.shadeH * 0.65],
        [L.rShadeTop - wallT, shadeTopY - 0.008 * S],
        [0, shadeTopY - 0.008 * S]
      ]
    : [
        [0, shadeTopY + 0.005 * S],
        [L.rShadeTop, shadeTopY],
        [L.rShadeBot * 0.74, shadeTopY - L.shadeH * 0.24],
        [L.rShadeBot * 0.94, shadeTopY - L.shadeH * 0.62],
        [L.rShadeBot, shadeBotY + 0.012 * S],
        [L.rShadeBot * 1.02, shadeBotY + 0.003 * S],
        [L.rShadeBot - wallT, shadeBotY],
        [L.rShadeBot * 0.92 - wallT, shadeTopY - L.shadeH * 0.62],
        [L.rShadeTop - wallT, shadeTopY - 0.008 * S],
        [0, shadeTopY - 0.008 * S]
      ];

  const shadeGeo = makeLatheProfile(shadePairs, 28);
  const shadeMesh = markNamedPart(makeMesh('lamp_shade_shell', shadeGeo, matEnamel));
  lampHeadOffset.add(shadeMesh);
  shadeGeo.dispose();

  // Inset inner reflective liner (clearance >= 0.008 * S to prevent coplanar Z-fighting)
  const reflClear = 0.0085 * S;
  const reflGeo = makeLatheProfile([
    [0, shadeTopY - 0.016 * S],
    [Math.max(0.014 * S, L.rShadeTop - reflClear), shadeTopY - 0.018 * S],
    [L.rShadeBot * 0.78 - reflClear, shadeTopY - L.shadeH * 0.56],
    [L.rShadeBot - wallT - reflClear, shadeBotY + 0.010 * S],
    [L.rShadeBot - wallT - reflClear - 0.004 * S, shadeBotY + 0.012 * S],
    [L.rShadeBot * 0.75 - reflClear - 0.004 * S, shadeTopY - L.shadeH * 0.56],
    [0, shadeTopY - 0.022 * S]
  ], 24);
  const reflMesh = makeMesh('lamp_inner_reflector', reflGeo, matReflector, false);
  lampHeadOffset.add(reflMesh);
  reflGeo.dispose();

  // Edison bulb socket, glowing core, and clear glass envelope
  const bulbTopY = shadeTopY - 0.020 * S;
  const bulbCenterY = bulbTopY - 0.042 * S;
  const socketCapGeo = makeLatheProfile([
    [0, bulbTopY + 0.004 * S],
    [0.014 * S, bulbTopY + 0.004 * S],
    [0.014 * S, bulbTopY - 0.016 * S],
    [0, bulbTopY - 0.016 * S]
  ], 14);
  const socketCap = makeMesh('lamp_bulb_socket', socketCapGeo, matBrass);
  lampHeadOffset.add(socketCap);
  socketCapGeo.dispose();

  const bulbCoreGeo = makeLatheProfile([
    [0, bulbCenterY + L.rBulb * 0.65],
    [L.rBulb * 0.42, bulbCenterY + L.rBulb * 0.35],
    [L.rBulb * 0.52, bulbCenterY - L.rBulb * 0.15],
    [L.rBulb * 0.32, bulbCenterY - L.rBulb * 0.52],
    [0, bulbCenterY - L.rBulb * 0.60]
  ], 14);
  const bulbCore = markNamedPart(makeMesh('lamp_bulb_core', bulbCoreGeo, matBulbCore, false));
  lampHeadOffset.add(bulbCore);
  bulbCoreGeo.dispose();

  const bulbGlassGeo = makeLatheProfile([
    [0, bulbTopY - 0.012 * S],
    [0.012 * S, bulbTopY - 0.014 * S],
    [L.rBulb * 0.85, bulbCenterY + L.rBulb * 0.35],
    [L.rBulb, bulbCenterY - L.rBulb * 0.12],
    [L.rBulb * 0.72, bulbCenterY - L.rBulb * 0.78],
    [0, bulbCenterY - L.rBulb * 0.96]
  ], 18);
  const bulbGlass = makeMesh('lamp_bulb_glass', bulbGlassGeo, matBulbGlass, false);
  lampHeadOffset.add(bulbGlass);
  bulbGlassGeo.dispose();

  // Structural silhouette accessories driven by shadeStyle
  if (shadeStyle === 'classic_dome') {
    const rimRingGeo = new THREE.TorusGeometry(L.rShadeBot * 1.005, 0.0052 * S, 8, 28);
    rimRingGeo.rotateX(Math.PI * 0.5);
    const rimRing = makeMesh('lamp_dome_brass_rim', rimRingGeo, matBrass);
    rimRing.position.set(0, shadeBotY + 0.003 * S, 0);
    lampHeadOffset.add(rimRing);
    rimRingGeo.dispose();

    const ventCapGeo = makeLatheProfile([
      [0, shadeTopY + 0.022 * S],
      [L.rShadeTop * 0.76, shadeTopY + 0.018 * S],
      [L.rShadeTop * 0.92, shadeTopY + 0.006 * S],
      [L.rShadeTop * 0.84, shadeTopY - 0.002 * S],
      [0, shadeTopY - 0.002 * S]
    ], 20);
    const ventCap = makeMesh('lamp_dome_vent_cap', ventCapGeo, matBrass);
    lampHeadOffset.add(ventCap);
    ventCapGeo.dispose();
  } else if (shadeStyle === 'architect_cone') {
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, 0.024 * S, 0.016 * S, 0.0015 * S, 1, 2.2));
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const fin = makeMesh(`lamp_cone_vent_fin_${i + 1}`, finGeo, matBrass);
      const rFin = L.rShadeTop * 0.98;
      fin.position.set(Math.sin(ang) * rFin, shadeTopY + 0.004 * S, Math.cos(ang) * rFin);
      fin.rotation.y = ang;
      lampHeadOffset.add(fin);
    }
    finGeo.dispose();

    const handleGeo = makeTaperedTube([
      [0, shadeTopY - 0.018 * S, -L.rShadeTop * 0.90],
      [0, shadeTopY - 0.020 * S, -L.rShadeTop - 0.034 * S],
      [0, shadeTopY - 0.058 * S, -L.rShadeTop - 0.038 * S],
      [0, shadeTopY - 0.062 * S, -L.rShadeTop * 1.25]
    ], 0.0048 * S, 14, 8, { capEnds: true });
    const aimHandle = markNamedPart(makeMesh('lamp_cone_aim_handle', handleGeo, matBrass));
    lampHeadOffset.add(aimHandle);
    handleGeo.dispose();
  } else {
    const collarRingGeo = new THREE.TorusGeometry(L.rShadeBot * 1.01, 0.0075 * S, 8, 28);
    collarRingGeo.rotateX(Math.PI * 0.5);
    const collarRing = makeMesh('lamp_cage_collar_ring', collarRingGeo, matSteel);
    collarRing.position.set(0, shadeBotY + 0.004 * S, 0);
    lampHeadOffset.add(collarRing);
    collarRingGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(L.rShadeBot * 0.62, 0.0042 * S, 8, 24);
    guardRingGeo.rotateX(Math.PI * 0.5);
    const guardRing = makeMesh('lamp_cage_bottom_ring', guardRingGeo, matBrass);
    guardRing.position.set(0, shadeBotY - 0.034 * S, 0);
    lampHeadOffset.add(guardRing);
    guardRingGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);
      const ribGeo = makeTaperedTube([
        [sx * L.rShadeBot * 0.98, shadeBotY + 0.006 * S, sz * L.rShadeBot * 0.98],
        [sx * L.rShadeBot * 0.92, shadeBotY - 0.020 * S, sz * L.rShadeBot * 0.92],
        [sx * L.rShadeBot * 0.62, shadeBotY - 0.036 * S, sz * L.rShadeBot * 0.62],
        [sx * 0.012 * S, shadeBotY - 0.044 * S, sz * 0.012 * S]
      ], 0.0036 * S, 12, 6, { capEnds: true });
      const rib = makeMesh(`lamp_cage_rib_${i + 1}`, ribGeo, matBrass);
      lampHeadOffset.add(rib);
      ribGeo.dispose();
    }
  }

  // 6. Standard Sockets & Colliders
  addSocket('light_emitter', lampHeadOffset, [0, bulbCenterY - 0.010 * S, 0], [Math.PI * 0.5, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [0, L.basePadH + L.baseH + 0.002 * S, L.rBase * 0.06], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([padMesh, baseBodyMesh, switchHousing], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shadeMesh, neckMesh], {
    name: 'col_lamp_head',
    type: 'sphere',
    parentNode: lampHeadOffset,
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