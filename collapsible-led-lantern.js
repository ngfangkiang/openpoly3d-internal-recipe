// Asset: collapsible_led_lantern | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic telescoping globe + twin folding bail handles + core_pivot)
// Proportions: vinyl_chibi chunky camping prop (~0.44m extended, ~0.29m collapsed) with 4-view detail & day/night COB LED glow

export const meta = {
  id: 'collapsible_led_lantern',
  name: 'Collapsible LED Lantern',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'collapsible_light', 'carryable_handle', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'lantern', 'led', 'collapsible', 'light', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown center of the collapsible lantern for hanging hooks or small gear',
    interior_socket: 'Center of the COB LED diffuser core for light halo or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_olive',
      options: ['ranger_olive', 'expedition_amber', 'alpine_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidthRatio: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 1.0,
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
      label: 'Ranger Olive Extended',
      values: { colorway: 'ranger_olive', accentColor: '', bodyWidthRatio: 1.0, hasProtectiveCage: true, extendAmount: 1.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Collapsed Pocket Mode',
      values: { colorway: 'alpine_slate', accentColor: '', bodyWidthRatio: 0.85, hasProtectiveCage: false, extendAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Basecamp XL',
      values: { colorway: 'expedition_amber', accentColor: '', bodyWidthRatio: 1.15, hasProtectiveCage: true, extendAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Glow',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', bodyWidthRatio: 1.05, hasProtectiveCage: true, extendAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Cageless Half-Open',
      values: { colorway: 'alpine_slate', accentColor: '#00E5FF', bodyWidthRatio: 1.10, hasProtectiveCage: false, extendAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_folding_chair',
    'insulated_camp_thermos',
    'portable_camp_stove',
    'dome_camping_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_olive', 'expedition_amber', 'alpine_slate'], 'ranger_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidthRatio = clamp(options.bodyWidthRatio, 0.85, 1.20, 1.0);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidthRatio, hasProtectiveCage, extendAmount, nightMode, scale: scaleVal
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
    ranger_olive:     { body: '#3B6E4C', bumper: '#2A2F36', metal: '#B8C4D0', button: '#E86A2C', led: '#FFE4A8', indicator: '#42D96B' },
    expedition_amber: { body: '#D97B29', bumper: '#2D2926', metal: '#C4CDD6', button: '#2F6FD6', led: '#FFF0C2', indicator: '#38E58C' },
    alpine_slate:     { body: '#4A5B6E', bumper: '#252A32', metal: '#C8D3DE', button: '#F2A93B', led: '#D9F4FF', indicator: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_olive;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.016 * S;
  const baseH = 0.205 * S;
  const baseTopY = footH + baseH;
  const rBaseBot = 0.118 * S * bodyWidthRatio;
  const rBaseTop = 0.112 * S * bodyWidthRatio;
  const rCavity = rBaseTop - 0.013 * S;
  const rGlobe = rCavity - 0.024 * S;
  const rCage = rGlobe + 0.011 * S;
  const rBar = 0.0052 * S;
  const rCore = rGlobe * 0.36;
  const globeH = 0.165 * S;
  const slideTravel = 0.140 * S;
  const globeBotY = footH + 0.042 * S;
  const globeTopY = globeBotY + globeH;
  const capH = 0.058 * S;
  const rCap = rBaseTop + 0.009 * S;
  const rCapFlat = rCap * 0.66;
  const capBotY = baseTopY + 0.004 * S;
  const capMidY = capBotY + capH * 0.50;
  const capTopY = capBotY + capH;
  const rLugX = rCap + 0.008 * S;
  const handleLen = 0.142 * S;
  const rWire = 0.0048 * S;

  const L = strictLayout({
    S, footH, baseH, baseTopY, rBaseBot, rBaseTop, rCavity, rGlobe, rCage, rBar,
    rCore, globeH, slideTravel, globeBotY, globeTopY, capH, rCap, rCapFlat,
    capBotY, capMidY, capTopY, rLugX, handleLen, rWire,
    hasProtectiveCage: hasProtectiveCage ? 1 : 0,
    extendAmount
  });

  const matBody = makeMat('mat_lantern_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.48,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matBumper = makeMat('mat_lantern_bumper', 'secondary_trim', {
    color: pal.bumper,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_lantern_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matReflector = makeMat('mat_lantern_reflector', 'metal_hardware', {
    color: '#D8E2EC',
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matButton = makeMat('mat_lantern_button', 'cloth_accent', {
    color: pal.button,
    roughness: 0.42,
    metalness: 0.04
  });
  const matGlobe = makeMat('mat_lantern_globe', 'glass_clear', {
    color: '#F4F9FC',
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_lantern_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.18,
    metalness: 0.05,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matIndicator = makeMat('mat_lantern_indicator', 'emissive_core', {
    color: pal.indicator,
    roughness: 0.16,
    metalness: 0.05,
    emissive: pal.indicator,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: pal.indicator,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.indicator,
    nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_lantern_body) matByName.mat_lantern_body.color.set(p.body);
    if (matByName.mat_lantern_bumper) matByName.mat_lantern_bumper.color.set(p.bumper);
    if (matByName.mat_lantern_metal) matByName.mat_lantern_metal.color.set(p.metal);
    if (matByName.mat_lantern_button) matByName.mat_lantern_button.color.set(p.button);
    if (matByName.mat_lantern_led) {
      matByName.mat_lantern_led.color.set(lHex);
      setDayEmissive(matByName.mat_lantern_led, lHex, 0.26);
      setNightEmissive(matByName.mat_lantern_led, lHex, 1.65);
    }
    if (matByName.mat_lantern_indicator) {
      matByName.mat_lantern_indicator.color.set(p.indicator);
      setDayEmissive(matByName.mat_lantern_indicator, p.indicator, 0.22);
      setNightEmissive(matByName.mat_lantern_indicator, p.indicator, 1.35);
    }
  });

  const radSeg = lodSeg(28, 18);

  // 1. Hollow watertight lower barrel sleeve
  const baseShellGeo = makeLatheProfile([
    [0, L.footH],
    [L.rBaseBot * 0.90, L.footH],
    [L.rBaseBot, L.footH + 0.014 * S],
    [L.rBaseBot * 1.015, L.footH + L.baseH * 0.22],
    [L.rBaseTop * 1.01, L.footH + L.baseH * 0.86],
    [L.rBaseTop, L.baseTopY - 0.008 * S],
    [L.rBaseTop - 0.004 * S, L.baseTopY],
    [L.rCavity + 0.003 * S, L.baseTopY],
    [L.rCavity, L.baseTopY - 0.008 * S],
    [L.rCavity, L.footH + 0.022 * S],
    [0, L.footH + 0.022 * S]
  ], radSeg, null, 34);
  const baseShell = markNamedPart(makeMesh('lantern_base_shell', baseShellGeo, matBody));
  animGroup.add(baseShell);
  baseShellGeo.dispose();

  // Lower shockproof rubber bumper collar & upper rim collar
  const botBumperGeo = makeLatheProfile([
    [L.rBaseBot * 0.88, L.footH - 0.002 * S],
    [L.rBaseBot + 0.008 * S, L.footH + 0.006 * S],
    [L.rBaseBot + 0.009 * S, L.footH + 0.030 * S],
    [L.rBaseBot - 0.002 * S, L.footH + 0.038 * S],
    [L.rBaseBot * 0.88, L.footH + 0.032 * S],
    [L.rBaseBot * 0.88, L.footH - 0.002 * S]
  ], radSeg, null, 38);
  const botBumper = markNamedPart(makeMesh('lantern_bottom_bumper', botBumperGeo, matBumper));
  animGroup.add(botBumper);
  botBumperGeo.dispose();

  const topCollarGeo = makeLatheProfile([
    [L.rCavity + 0.002 * S, L.baseTopY - 0.018 * S],
    [L.rBaseTop + 0.007 * S, L.baseTopY - 0.016 * S],
    [L.rBaseTop + 0.008 * S, L.baseTopY - 0.003 * S],
    [L.rBaseTop - 0.001 * S, L.baseTopY + 0.003 * S],
    [L.rCavity + 0.002 * S, L.baseTopY + 0.002 * S],
    [L.rCavity + 0.002 * S, L.baseTopY - 0.018 * S]
  ], radSeg, null, 38);
  const topCollar = markNamedPart(makeMesh('lantern_upper_collar', topCollarGeo, matBumper));
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  // 4 rubberized feet
  const footGeo = makeRoundedBox(0.038 * S, L.footH + 0.010 * S, 0.038 * S, 0.007 * S, 2, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`lantern_foot_${i + 1}`, footGeo, matBumper);
    foot.position.set(Math.cos(ang) * (L.rBaseBot * 0.72), (L.footH + 0.010 * S) * 0.5, Math.sin(ang) * (L.rBaseBot * 0.72));
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 6 side rubber grip ribs (leaving front +Z and back -Z clear for control panel & rear clip)
  const ribGeo = makeRoundedBox(0.014 * S, L.baseH * 0.56, 0.016 * S, 0.005 * S, 1, 2.5);
  const ribAngles = [-135, -90, -45, 45, 90, 135];
  for (const [idx, deg] of ribAngles.entries()) {
    const rad = (deg * Math.PI) / 180;
    const rib = makeMesh(`lantern_grip_rib_${idx + 1}`, ribGeo, matBumper);
    rib.position.set(Math.sin(rad) * (L.rBaseTop + 0.003 * S), L.footH + L.baseH * 0.52, Math.cos(rad) * (L.rBaseTop + 0.003 * S));
    rib.rotation.y = rad;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Front (+Z) control housing, chunky power button, status LED, USB-C flap & readout decal
  const ctrlHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.118 * S, 0.026 * S, 0.009 * S, 2, 2.4));
  const ctrlHousing = markNamedPart(makeMesh('lantern_control_housing', ctrlHousingGeo, matBumper));
  ctrlHousing.position.set(0, L.footH + L.baseH * 0.54, L.rBaseTop - 0.002 * S);
  animGroup.add(ctrlHousing);
  ctrlHousingGeo.dispose();

  const btnGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.017 * S, 0.008 * S],
    [0.013 * S, 0.014 * S],
    [0, 0.015 * S]
  ], 16, null, 34);
  const powerBtn = markNamedPart(makeMesh('lantern_power_button', btnGeo, matButton));
  powerBtn.rotation.x = Math.PI / 2;
  powerBtn.position.set(0, L.footH + L.baseH * 0.65, L.rBaseTop + 0.006 * S);
  animGroup.add(powerBtn);
  btnGeo.dispose();

  const statusLed = makeMesh('lantern_status_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matIndicator, false);
  statusLed.position.set(0.026 * S, L.footH + L.baseH * 0.65, L.rBaseTop + 0.011 * S);
  animGroup.add(statusLed);

  const usbFlapGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const usbFlap = makeMesh('lantern_usbc_flap', usbFlapGeo, matBody);
  usbFlap.position.set(0, L.footH + L.baseH * 0.34, L.rBaseTop + 0.008 * S);
  animGroup.add(usbFlap);
  usbFlapGeo.dispose();

  const matPanelDecal = makeCanvasDecal('mat_lantern_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191E24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5666';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    for (let b = 0; b < 4; b++) {
      ctx2d.fillStyle = b < 3 ? '#42D96B' : '#323B46';
      ctx2d.fillRect(28 + b * 52, 22, 40, 26);
    }
    ctx2d.fillStyle = '#DCE6F2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH · ECO · SOS', w * 0.5, 92, w - 24);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('USB-C 5V', w * 0.5, 118, w - 24);
  }, { width: 256, height: 128, roughness: 0.26, metalness: 0.12 });
  mountSurfaceDecal('lantern_panel_readout', ctrlHousing, matPanelDecal, [0.068 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, -0.016 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back (-Z) detail: battery hatch plate, screws, gear clip loop & spec badge
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.092 * S, 0.018 * S, 0.007 * S, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('lantern_rear_hatch', rearPlateGeo, matBumper));
  rearPlate.position.set(0, L.footH + L.baseH * 0.52, -(L.rBaseTop - 0.003 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 6);
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`lantern_rear_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matMetal);
    screw.rotation.x = Math.PI / 2;
    screw.position.set(sx * 0.025 * S, L.footH + L.baseH * 0.68, -(L.rBaseTop + 0.005 * S));
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const rearLoop = makeMesh('lantern_rear_clip_loop', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14), matMetal);
  rearLoop.position.set(0, L.footH + L.baseH * 0.26, -(L.rBaseBot + 0.004 * S));
  animGroup.add(rearLoop);

  const matBackDecal = makeCanvasDecal('mat_lantern_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222831';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A8699';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IPX4 · 360 LED', w * 0.5, 48, w - 20);
    ctx2d.fillStyle = '#A8B5C4';
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('3.7V 4000mAh', w * 0.5, 84, w - 20);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('lantern_rear_spec_decal', rearPlate, matBackDecal, [0.056 * S, 0.028 * S], {
    face: '-z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Telescoping Diffuser & Crown Cap (Prismatic Slide Joint)
  const drawerGlobePivot = markNamedPart(mountPivotAtLocal('drawer_globe_pivot', animGroup, [0, 0, 0], {
    role: 'lantern_telescope',
    kind: 'prismatic_slide',
    rotationMode: 'linear',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.slideTravel] },
    defaultOpenRatio: extendAmount
  }));
  const drawerGlobeOffset = makeOffsetGroup(drawerGlobePivot, 'drawer_globe_offset', {
    rot: [0, 0, 0],
    pos: [0, extendAmount * L.slideTravel, 0]
  });

  // Lower reflector tray & guide ring
  const botReflectorGeo = makeLatheProfile([
    [0, L.globeBotY - 0.012 * S],
    [L.rGlobe + 0.008 * S, L.globeBotY - 0.012 * S],
    [L.rGlobe + 0.010 * S, L.globeBotY + 0.008 * S],
    [L.rGlobe - 0.002 * S, L.globeBotY + 0.010 * S],
    [L.rCore * 1.15, L.globeBotY + 0.026 * S],
    [0, L.globeBotY + 0.026 * S]
  ], radSeg, null, 34);
  const botReflector = markNamedPart(makeMesh('lantern_bottom_reflector', botReflectorGeo, matReflector));
  drawerGlobeOffset.add(botReflector);
  botReflectorGeo.dispose();

  // Upper parabolic reflector cone under crown cap
  const topReflectorGeo = makeLatheProfile([
    [0, L.globeTopY - 0.024 * S],
    [L.rCore * 1.15, L.globeTopY - 0.024 * S],
    [L.rGlobe - 0.002 * S, L.globeTopY - 0.006 * S],
    [L.rGlobe + 0.008 * S, L.globeTopY - 0.004 * S],
    [L.rGlobe + 0.008 * S, L.capBotY + 0.012 * S],
    [0, L.capBotY + 0.012 * S]
  ], radSeg, null, 34);
  const topReflector = markNamedPart(makeMesh('lantern_top_reflector', topReflectorGeo, matReflector));
  drawerGlobeOffset.add(topReflector);
  topReflectorGeo.dispose();

  // 3. Standard Energy Core Pivot (COB LED Emitter Column)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', drawerGlobeOffset, [0, L.globeBotY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const corePillarGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rCore, 0.012 * S],
    [L.rCore * 0.92, L.globeH - 0.012 * S],
    [0, L.globeH - 0.012 * S]
  ], 14, null, 30);
  const corePillar = makeMesh('lantern_core_heatsink', corePillarGeo, matMetal);
  corePivot.add(corePillar);
  corePillarGeo.dispose();

  const cobStripGeo = makeRoundedBox(0.016 * S, L.globeH * 0.68, 0.009 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3;
    const strip = makeMesh(`lantern_cob_strip_${i + 1}`, cobStripGeo, matLed, false);
    strip.position.set(Math.sin(ang) * (L.rCore * 0.96), L.globeH * 0.50, Math.cos(ang) * (L.rCore * 0.96));
    strip.rotation.y = ang;
    corePivot.add(strip);
  }
  cobStripGeo.dispose();

  // Frosted polycarbonate diffuser cylinder
  const globeGeo = makeLatheProfile([
    [0, L.globeBotY + 0.002 * S],
    [L.rGlobe, L.globeBotY + 0.002 * S],
    [L.rGlobe * 1.02, L.globeBotY + L.globeH * 0.50],
    [L.rGlobe, L.globeTopY - 0.002 * S],
    [0, L.globeTopY - 0.002 * S]
  ], radSeg, null, 45);
  const globeMesh = markNamedPart(makeMesh('lantern_diffuser_globe', globeGeo, matGlobe, false));
  drawerGlobeOffset.add(globeMesh);
  globeGeo.dispose();

  // Optional protective guard cage (structure knob)
  if (hasProtectiveCage) {
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const gx = Math.cos(ang) * L.rCage;
      const gz = Math.sin(ang) * L.rCage;
      makeStrutBetween(
        `lantern_cage_bar_${i + 1}`,
        [gx, L.globeBotY, gz],
        [gx, L.capBotY + 0.008 * S],
        L.rBar,
        matMetal,
        { embed: 0.008 * S, radialSeg: 8, parent: drawerGlobeOffset }
      );
    }
    const midRing = markNamedPart(makeMesh('lantern_cage_mid_ring', new THREE.TorusGeometry(L.rCage, L.rBar * 0.95, 8, radSeg), matBumper));
    midRing.rotation.x = Math.PI / 2;
    midRing.position.set(0, L.globeBotY + L.globeH * 0.50, 0);
    drawerGlobeOffset.add(midRing);
  }

  // Sculpted domed crown cap
  const crownGeo = makeLatheProfile([
    [0, L.capBotY - 0.010 * S],
    [L.rGlobe + 0.006 * S, L.capBotY - 0.010 * S],
    [L.rCap, L.capBotY + 0.004 * S],
    [L.rCap * 1.02, L.capBotY + L.capH * 0.42],
    [L.rCap * 0.94, L.capBotY + L.capH * 0.78],
    [L.rCapFlat + 0.008 * S, L.capTopY],
    [0, L.capTopY]
  ], radSeg, null, 34);
  const crownCap = markNamedPart(makeMesh('lantern_crown_cap', crownGeo, matBody));
  drawerGlobeOffset.add(crownCap);
  crownGeo.dispose();

  const crownBumperGeo = makeLatheProfile([
    [L.rCap - 0.006 * S, L.capBotY + 0.002 * S],
    [L.rCap + 0.007 * S, L.capBotY + 0.008 * S],
    [L.rCap + 0.007 * S, L.capBotY + 0.026 * S],
    [L.rCap - 0.002 * S, L.capBotY + 0.032 * S],
    [L.rCap - 0.006 * S, L.capBotY + 0.002 * S]
  ], radSeg, null, 38);
  const crownBumper = makeMesh('lantern_crown_bumper', crownBumperGeo, matBumper);
  drawerGlobeOffset.add(crownBumper);
  crownBumperGeo.dispose();

  // Top solar charging panel bezel + circular photovoltaic decal
  const solarBezelGeo = makeLatheProfile([
    [0, L.capTopY - 0.003 * S],
    [L.rCapFlat, L.capTopY - 0.003 * S],
    [L.rCapFlat, L.capTopY + 0.007 * S],
    [L.rCapFlat - 0.008 * S, L.capTopY + 0.008 * S],
    [L.rCapFlat - 0.010 * S, L.capTopY + 0.003 * S],
    [0, L.capTopY + 0.003 * S]
  ], radSeg, null, 36);
  const solarBezel = markNamedPart(makeMesh('lantern_solar_bezel', solarBezelGeo, matBumper));
  drawerGlobeOffset.add(solarBezel);
  solarBezelGeo.dispose();

  const matSolarDecal = makeCanvasDecal('mat_lantern_solar_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14263F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B78B0';
    ctx2d.lineWidth = 3;
    const step = w / 6;
    for (let i = 1; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * step, 0);
      ctx2d.lineTo(i * step, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(0, i * step);
      ctx2d.lineTo(w, i * step);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#90B8E8';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.16, metalness: 0.25, clipCircle: true });
  const solarDia = (L.rCapFlat - 0.012 * S) * 1.84;
  mountSurfaceDecal('lantern_solar_cells', solarBezel, matSolarDecal, [solarDia, solarDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: drawerGlobeOffset
  });

  // 4. Twin Folding Wire Bail Carry Handles (Hinge Pivots on Crown Cap)
  const handleFoldRad = (1.0 - extendAmount) * (-Math.PI * 0.96) + extendAmount * 0.86;
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.084 * S, 0.006 * S, 1, 2.5));
  const gripSleeveGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.010 * S, -0.026 * S],
    [0.012 * S, 0],
    [0.010 * S, 0.026 * S],
    [0, 0.028 * S]
  ], 12, null, 34);

  const wirePts = [
    [0, 0, -0.036 * S],
    [0, L.handleLen * 0.48, -0.042 * S],
    [0, L.handleLen * 0.90, -0.032 * S],
    [0, L.handleLen, -0.018 * S],
    [0, L.handleLen, 0.018 * S],
    [0, L.handleLen * 0.90, 0.032 * S],
    [0, L.handleLen * 0.48, 0.042 * S],
    [0, 0, 0.036 * S]
  ];
  const wireGeo = makeTaperedTube(wirePts, L.rWire, 20, 8, { profile: 'round', capEnds: true });

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`lantern_handle_lug_${side}`, lugGeo, matBumper);
    lug.position.set(sx * (L.rCap + 0.002 * S), L.capMidY, 0);
    drawerGlobeOffset.add(lug);

    const hPivot = markNamedPart(mountPivotAtLocal(`handle_${side}_pivot`, drawerGlobeOffset, [sx * L.rLugX, L.capMidY, 0], {
      role: 'carry_handle_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: side === 'l' ? { z: [-175, 55] } : { z: [-55, 175] },
      defaultOpenRatio: extendAmount
    }));
    const hOffset = makeOffsetGroup(hPivot, `handle_${side}_offset`, { rot: [0, 0, sx * handleFoldRad] });

    const wire = makeMesh(`lantern_handle_wire_${side}`, wireGeo, matMetal);
    hOffset.add(wire);

    const grip = makeMesh(`lantern_handle_grip_${side}`, gripSleeveGeo, matBumper);
    grip.rotation.x = Math.PI / 2;
    grip.position.set(0, L.handleLen, 0);
    hOffset.add(grip);
  }
  lugGeo.dispose();
  gripSleeveGeo.dispose();
  wireGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('top_stack', drawerGlobeOffset, [0, L.capTopY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', corePivot, [0, L.globeH * 0.5, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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