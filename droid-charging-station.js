// Asset: droid_charging_station | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'droid_charging_station',
  name: 'Droid Charging Station',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_station', 'power_source', 'customizable_colorway'],
  sceneTags: ['scifi', 'droid', 'charging', 'station', 'retro_tech', 'dock', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the induction docking pad for a droid or power cell pickup',
    slot_1: 'Side power rack bay for a spare fusion cell or diagnostic tool',
    top_stack: 'Top crown deck of the charging pylon for a beacon or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'industrial_amber', 'cyber_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stationWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasSidePowerRack: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital White Dock',
      values: { colorway: 'orbital_white', accentColor: '', stationWidth: 1.10, hasSidePowerRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Charger',
      values: { colorway: 'cyber_slate', accentColor: '', stationWidth: 0.85, hasSidePowerRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Workshop Bay',
      values: { colorway: 'industrial_amber', accentColor: '', stationWidth: 1.35, hasSidePowerRack: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overcharge Night Dock',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', stationWidth: 1.15, hasSidePowerRack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Pylon',
      values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', stationWidth: 1.25, hasSidePowerRack: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'utility_service_droid',
    'portable_fusion_cell',
    'diagnostic_work_terminal',
    'robotic_repair_arm'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'industrial_amber', 'cyber_slate'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stationWidth = clamp(options.stationWidth, 0.85, 1.35, 1.10);
  const hasSidePowerRack = options.hasSidePowerRack !== undefined ? Boolean(options.hasSidePowerRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stationWidth, hasSidePowerRack, openAmount, nightMode, scale: scaleVal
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
    orbital_white:    { chassis: '#E4EBF2', frame: '#3C4552', metal: '#B8C4D0', brass: '#D4A24C', cable: '#2E343E', accent: '#00E5FF', ok: '#3FB950' },
    industrial_amber: { chassis: '#E39A2D', frame: '#383C42', metal: '#A8B3BE', brass: '#C98F3A', cable: '#292C33', accent: '#FF9E2C', ok: '#3FB950' },
    cyber_slate:      { chassis: '#495466', frame: '#282E38', metal: '#9AA8B8', brass: '#D4A24C', cable: '#1F242C', accent: '#00E5FF', ok: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const footH = 0.028 * S;
  const padW = stationWidth * S;
  const padD = 0.88 * S;
  const padH = 0.125 * S;
  const pylonW = padW * 0.68;
  const pylonH = 1.40 * S;
  const pylonD = 0.34 * S;
  const pylonZ = -padD * 0.5 + pylonD * 0.5 + 0.05 * S;
  const pylonFrontZ = pylonZ + pylonD * 0.5;
  const pylonBackZ = pylonZ - pylonD * 0.5;
  const padCenterZ = padD * 0.16;
  const rInduct = Math.min(padW * 0.31, (padD * 0.5 - pylonFrontZ) * 0.44);
  const hoodHingeY = padH + pylonH - 0.08 * S;
  const hoodHingeZ = Math.min(-0.04 * S, pylonFrontZ - 0.015 * S);
  const hoodLen = Math.max(0.32 * S, padCenterZ - hoodHingeZ + 0.12 * S);
  const drawerY = padH + 0.145 * S;
  const coreY = padH + pylonH * 0.39;
  const screenY = padH + pylonH * 0.72;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, footH, padW, padD, padH, pylonW, pylonH, pylonD,
    pylonZ, pylonFrontZ, pylonBackZ, padCenterZ, rInduct,
    hoodHingeY, hoodHingeZ, hoodLen, drawerY, coreY, screenY, smooth
  });

  const matChassis = makeMat('mat_station_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_station_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.74, metalness: 0.06,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_station_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_station_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCable = makeMat('mat_station_cable', 'cloth_accent', {
    color: pal.cable, roughness: 0.80, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_station_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_station_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matOkLed = makeMat('mat_station_ok_led', 'emissive_core', {
    color: pal.ok, roughness: 0.16, metalness: 0.10,
    emissive: pal.ok, emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: pal.ok, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.ok, nightEmissiveIntensity: 1.15
  });

  const matScreenDecal = makeCanvasDecal('mat_station_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4660';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('DROID DOCK 01', 28, 52, w - 56);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CHARGE READY  98%', 28, 92, w - 56);
    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 7 ? '#00E5FF' : '#1E3A4C';
      ctx2d.fillRect(28 + i * 56, 114, 44, 52);
    }
    ctx2d.fillStyle = '#9BC4D8';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('480V DC // SYNC OK', 28, 212, w - 56);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.92 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  const matHazardDecal = makeCanvasDecal('mat_station_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A932';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 24, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(46, 10, w - 92, h - 20);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DOCK BAY', w * 0.5, h * 0.65, w - 112);
  }, { width: 256, height: 64, roughness: 0.52, metalness: 0.06 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_station_chassis) matByName.mat_station_chassis.color.set(p.chassis);
    if (matByName.mat_station_frame) matByName.mat_station_frame.color.set(p.frame);
    if (matByName.mat_station_metal) matByName.mat_station_metal.color.set(p.metal);
    if (matByName.mat_station_brass) matByName.mat_station_brass.color.set(p.brass);
    if (matByName.mat_station_cable) matByName.mat_station_cable.color.set(p.cable);
    if (matByName.mat_station_glow) {
      matByName.mat_station_glow.color.set(gHex);
      setDayEmissive(matByName.mat_station_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_station_glow, gHex, 1.45);
    }
    if (matByName.mat_station_ok_led) {
      matByName.mat_station_ok_led.color.set(p.ok);
      setDayEmissive(matByName.mat_station_ok_led, p.ok, 0.28);
      setNightEmissive(matByName.mat_station_ok_led, p.ok, 1.15);
    }
    if (matByName.mat_station_screen) {
      setDayEmissive(matByName.mat_station_screen, '#FFFFFF', 0.35);
      setNightEmissive(matByName.mat_station_screen, '#FFFFFF', 0.92);
    }
  });

  const padBodyH = L.padH - L.footH;
  const padGeo = makeRoundedBox(L.padW, padBodyH, L.padD, 0.022 * S, 2, L.smooth, 0.96);
  const padMesh = markNamedPart(makeMesh('dock_pad_base', padGeo, matFrame));
  padMesh.position.set(0, L.footH + padBodyH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.01 * S, 0.11 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pad_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.padW * 0.5 - 0.08 * S), (L.footH + 0.01 * S) * 0.5, sz * (L.padD * 0.5 - 0.08 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const deckCapGeo = makeRoundedBox(L.padW - 0.06 * S, 0.018 * S, L.padD - 0.06 * S, 0.010 * S, 1, 2.4);
  const deckCap = markNamedPart(makeMesh('dock_deck_plate', deckCapGeo, matChassis));
  deckCap.position.set(0, L.padH + 0.005 * S, 0);
  animGroup.add(deckCap);
  deckCapGeo.dispose();

  const rampPts = [
    [-0.02 * S, 0],
    [0.13 * S, 0],
    [0.13 * S, 0.016 * S],
    [-0.02 * S, L.padH - 0.012 * S]
  ];
  const rampGeo = makeBeveledExtrude(rampPts, L.padW * 0.64, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const rampMesh = markNamedPart(makeMesh('dock_front_ramp', rampGeo, matMetal));
  rampMesh.position.set(0, 0.006 * S, L.padD * 0.5 - 0.01 * S);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  mountSurfaceDecal('dock_hazard_stripe', padMesh, matHazardDecal, [L.padW * 0.54, padBodyH * 0.56], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const bezelGeo = makeLatheProfile([
    [0, 0], [L.rInduct * 1.12, 0], [L.rInduct * 1.08, 0.020 * S],
    [L.rInduct * 0.90, 0.024 * S], [L.rInduct * 0.86, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(24, 14));
  const inductBezel = markNamedPart(makeMesh('induction_pad_bezel', bezelGeo, matFrame));
  inductBezel.position.set(0, L.padH + 0.008 * S, L.padCenterZ);
  animGroup.add(inductBezel);
  bezelGeo.dispose();

  const coilGeo = makeLatheProfile([
    [0, 0], [L.rInduct * 0.80, 0], [L.rInduct * 0.78, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(22, 12));
  const inductCoil = makeMesh('induction_coil_disc', coilGeo, matBrass);
  inductCoil.position.set(0, L.padH + 0.020 * S, L.padCenterZ);
  animGroup.add(inductCoil);
  coilGeo.dispose();

  const inductRingGeo = new THREE.TorusGeometry(L.rInduct * 0.84, 0.012 * S, 8, lodSeg(24, 14));
  const inductRing = markNamedPart(makeMesh('induction_glow_ring', inductRingGeo, matGlow, false));
  inductRing.rotation.x = Math.PI / 2;
  inductRing.position.set(0, L.padH + 0.028 * S, L.padCenterZ);
  animGroup.add(inductRing);
  inductRingGeo.dispose();

  const puckGeo = makeLatheProfile([
    [0, 0], [L.rInduct * 0.28, 0], [L.rInduct * 0.24, 0.016 * S], [0, 0.018 * S]
  ], lodSeg(16, 10));
  const centerPuck = makeMesh('induction_center_puck', puckGeo, matMetal);
  centerPuck.position.set(0, L.padH + 0.028 * S, L.padCenterZ);
  animGroup.add(centerPuck);
  puckGeo.dispose();

  for (const sx of [-1, 1]) {
    const railPts = [
      [sx * (L.padW * 0.45), L.padH + 0.004 * S, L.padD * 0.38],
      [sx * (L.padW * 0.45), L.padH + 0.085 * S, L.padD * 0.34],
      [sx * (L.padW * 0.45), L.padH + 0.085 * S, L.pylonFrontZ + 0.04 * S],
      [sx * (L.padW * 0.45), L.padH + 0.004 * S, L.pylonFrontZ + 0.01 * S]
    ];
    const railGeo = makeTaperedTube(railPts, 0.016 * S, lodSeg(16, 10), 8);
    const railMesh = makeMesh(`pad_guard_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    animGroup.add(railMesh);
    railGeo.dispose();
  }

  const skirtH = 0.28 * S;
  const skirtGeo = makeRoundedBox(L.pylonW + 0.05 * S, skirtH, L.pylonD + 0.04 * S, 0.022 * S, 2, L.smooth, 0.94);
  const skirtMesh = markNamedPart(makeMesh('pylon_base_skirt', skirtGeo, matFrame));
  skirtMesh.position.set(0, L.padH + skirtH * 0.5 - 0.01 * S, L.pylonZ);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const colH = L.pylonH - skirtH + 0.03 * S;
  const colGeo = makeRoundedBox(L.pylonW, colH, L.pylonD, 0.030 * S, 2, L.smooth, 0.96);
  const colMesh = markNamedPart(makeMesh('pylon_main_column', colGeo, matChassis));
  colMesh.position.set(0, L.padH + skirtH + colH * 0.5 - 0.025 * S, L.pylonZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  const screenBayW = L.pylonW * 0.72;
  const screenBayH = 0.28 * S;
  const screenBayD = 0.052 * S;
  const screenBayGeo = makeRecessedPanel(screenBayW, screenBayH, screenBayD, 0.026 * S, 0.026 * S, 0.010 * S, { upAxis: '+z' });
  const screenBay = markNamedPart(makeMesh('telemetry_screen_bezel', screenBayGeo, matFrame));
  screenBay.position.set(0, L.screenY, L.pylonFrontZ + screenBayD * 0.5 - 0.012 * S);
  animGroup.add(screenBay);
  screenBayGeo.dispose();

  mountSurfaceDecal('telemetry_screen_display', screenBay, matScreenDecal, [screenBayW - 0.058 * S, screenBayH - 0.058 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenBayW - 0.054 * S, screenBayH - 0.054 * S, 0.008 * S, 0.004 * S, 1, 2.2);
  const screenGlass = makeMesh('telemetry_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.screenY, L.pylonFrontZ + screenBayD - 0.022 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [idx, lx] of [[-1, -0.055 * S], [0, 0], [1, 0.055 * S]]) {
    const led = makeMesh(`status_led_${idx + 2}`, ledGeo, idx === 0 ? matOkLed : matGlow, false);
    led.position.set(lx, L.screenY - screenBayH * 0.5 - 0.028 * S, L.pylonFrontZ + 0.004 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const coreBayW = L.pylonW * 0.48;
  const coreBayH = 0.34 * S;
  const coreBayD = 0.072 * S;
  const coreBayGeo = makeRecessedPanel(coreBayW, coreBayH, coreBayD, 0.026 * S, 0.046 * S, 0.010 * S, { upAxis: '+z' });
  const coreBay = markNamedPart(makeMesh('power_core_bay', coreBayGeo, matFrame));
  coreBay.position.set(0, L.coreY, L.pylonFrontZ + coreBayD * 0.5 - 0.018 * S);
  animGroup.add(coreBay);
  coreBayGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.pylonFrontZ + 0.016 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));

  const rCore = 0.044 * S;
  const coreGeo = makeLatheProfile([
    [0, -0.105 * S], [rCore * 0.72, -0.095 * S], [rCore, -0.045 * S],
    [rCore * 0.86, 0], [rCore, 0.045 * S], [rCore * 0.72, 0.095 * S], [0, 0.105 * S]
  ], lodSeg(12, 8));
  const coreMesh = markNamedPart(makeMesh('energy_core_cell', coreGeo, matGlow, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(rCore * 1.12, 0.008 * S, 6, lodSeg(14, 10));
  for (const ry of [-0.048 * S, 0.048 * S]) {
    const cRing = makeMesh(`core_coil_${ry > 0 ? 'top' : 'bot'}`, coreRingGeo, matBrass);
    cRing.rotation.x = Math.PI / 2;
    cRing.position.y = ry;
    corePivot.add(cRing);
  }
  coreRingGeo.dispose();

  const coreGlassGeo = makeRoundedBox(coreBayW - 0.056 * S, coreBayH - 0.056 * S, 0.012 * S, 0.005 * S, 1, 2.2);
  const coreGlass = makeMesh('power_core_glass', coreGlassGeo, matGlass, false);
  coreGlass.position.set(0, L.coreY, L.pylonFrontZ + coreBayD - 0.022 * S);
  animGroup.add(coreGlass);
  coreGlassGeo.dispose();

  for (const sx of [-1, 1]) {
    const handlePts = [
      [sx * (L.pylonW * 0.5 + 0.042 * S), L.padH + skirtH + 0.06 * S, L.pylonZ + 0.05 * S],
      [sx * (L.pylonW * 0.5 + 0.048 * S), L.padH + L.pylonH * 0.58, L.pylonZ + 0.05 * S],
      [sx * (L.pylonW * 0.5 + 0.042 * S), L.padH + L.pylonH - 0.14 * S, L.pylonZ + 0.05 * S]
    ];
    const barGeo = makeTaperedTube(handlePts, 0.014 * S, lodSeg(12, 8), 8);
    animGroup.add(makeMesh(`pylon_side_bar_${sx > 0 ? 'l' : 'r'}`, barGeo, matMetal));
    barGeo.dispose();

    for (const [bIdx, by] of [[1, L.padH + skirtH + 0.08 * S], [2, L.padH + L.pylonH - 0.16 * S]]) {
      makeStrutBetween(
        `pylon_bar_strut_${sx > 0 ? 'l' : 'r'}_${bIdx}`,
        [sx * (L.pylonW * 0.5 - 0.015 * S), by, L.pylonZ + 0.05 * S],
        [sx * (L.pylonW * 0.5 + 0.044 * S), by, L.pylonZ + 0.05 * S],
        0.011 * S, matFrame, { parent: animGroup }
      );
    }
  }

  const ventW = L.pylonW * 0.68;
  const ventH = 0.44 * S;
  const ventD = 0.05 * S;
  const rearVentGeo = makeRecessedPanel(ventW, ventH, ventD, 0.026 * S, 0.028 * S, 0.008 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_radiator_bay', rearVentGeo, matFrame));
  rearVent.position.set(0, L.padH + L.pylonH * 0.64, L.pylonBackZ - ventD * 0.5 + 0.012 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const finGeo = makeRoundedBox(ventW - 0.064 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.2);
  for (let i = 0; i < 5; i++) {
    const fin = makeMesh(`rear_radiator_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, L.padH + L.pylonH * 0.64 + (i - 2) * 0.068 * S, L.pylonBackZ - 0.016 * S);
    fin.rotation.x = 0.24;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const jboxGeo = makeRoundedBox(L.pylonW * 0.46, 0.22 * S, 0.075 * S, 0.014 * S, 1, 2.4);
  const jbox = markNamedPart(makeMesh('rear_junction_box', jboxGeo, matFrame));
  jbox.position.set(0, L.padH + 0.32 * S, L.pylonBackZ - 0.028 * S);
  animGroup.add(jbox);
  jboxGeo.dispose();

  for (const sx of [-1, 1]) {
    const conduitPts = [
      [sx * 0.09 * S, L.padH + 0.25 * S, L.pylonBackZ - 0.045 * S],
      [sx * 0.14 * S, L.padH + 0.12 * S, L.pylonBackZ - 0.085 * S],
      [sx * 0.12 * S, L.padH - 0.01 * S, L.pylonBackZ - 0.025 * S]
    ];
    const condGeo = makeTaperedTube(conduitPts, 0.018 * S, lodSeg(12, 8), 8);
    animGroup.add(makeMesh(`rear_power_conduit_${sx > 0 ? 'l' : 'r'}`, condGeo, matCable));
    condGeo.dispose();
  }

  const crownGeo = makeRoundedBox(L.pylonW - 0.05 * S, 0.055 * S, L.pylonD - 0.04 * S, 0.014 * S, 2, 2.4);
  const crownMesh = markNamedPart(makeMesh('pylon_top_crown', crownGeo, matFrame));
  crownMesh.position.set(0, L.padH + L.pylonH + 0.015 * S, L.pylonZ);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const rBeacon = 0.046 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [rBeacon * 1.18, 0], [rBeacon * 1.05, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(16, 10));
  const beaconBase = makeMesh('top_beacon_collar', beaconBaseGeo, matBrass);
  beaconBase.position.set(0, L.padH + L.pylonH + 0.038 * S, L.pylonZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [rBeacon * 0.88, 0], [rBeacon * 0.84, 0.036 * S], [rBeacon * 0.50, 0.056 * S], [0, 0.062 * S]
  ], lodSeg(16, 10));
  const beaconDome = markNamedPart(makeMesh('top_status_beacon', beaconDomeGeo, matGlow, false));
  beaconDome.position.set(0, L.padH + L.pylonH + 0.060 * S, L.pylonZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const antX = -L.pylonW * 0.34;
  const antGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.018 * S, 0.04 * S], [0.008 * S, 0.24 * S], [0.013 * S, 0.26 * S], [0, 0.275 * S]
  ], lodSeg(12, 8));
  const antenna = markNamedPart(makeMesh('telemetry_antenna', antGeo, matMetal));
  antenna.position.set(antX, L.padH + L.pylonH + 0.035 * S, L.pylonZ - 0.03 * S);
  animGroup.add(antenna);
  antGeo.dispose();

  const antTip = makeMesh('antenna_tip_led', new THREE.SphereGeometry(0.015 * S, 8, 6), matOkLed, false);
  antTip.position.set(antX, L.padH + L.pylonH + 0.312 * S, L.pylonZ - 0.03 * S);
  animGroup.add(antTip);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hoodHingeY, L.hoodHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.85, 0, 0] });

  const hingeAxleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, L.pylonW * 0.78, lodSeg(12, 8));
  const hingeAxle = makeMesh('canopy_hinge_axle', hingeAxleGeo, matMetal);
  hingeAxle.rotation.z = Math.PI / 2;
  lidOffset.add(hingeAxle);
  hingeAxleGeo.dispose();

  const hoodPts = [
    [0.01 * S, -0.025 * S],
    [L.hoodLen, -0.065 * S],
    [L.hoodLen + 0.03 * S, 0.015 * S],
    [L.hoodLen * 0.72, 0.088 * S],
    [0.01 * S, 0.095 * S]
  ];
  const hoodGeo = makeBeveledExtrude(hoodPts, L.pylonW * 0.94, 0.016 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 });
  const hoodMesh = markNamedPart(makeMesh('charging_canopy_hood', hoodGeo, matChassis));
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.115 * S, L.hoodLen * 0.82, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`canopy_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
    cheek.position.set(sx * (L.pylonW * 0.47 + 0.006 * S), 0.012 * S, L.hoodLen * 0.48);
    lidOffset.add(cheek);
  }
  cheekGeo.dispose();

  const browLightGeo = makeRoundedBox(L.pylonW * 0.66, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.2);
  const browLight = markNamedPart(makeMesh('canopy_brow_light', browLightGeo, matGlow, false));
  browLight.position.set(0, -0.012 * S, L.hoodLen + 0.022 * S);
  lidOffset.add(browLight);
  browLightGeo.dispose();

  const emitterGeo = new THREE.TorusGeometry(0.095 * S, 0.012 * S, 8, lodSeg(18, 12));
  const emitterRing = makeMesh('canopy_under_emitter', emitterGeo, matGlow, false);
  emitterRing.rotation.x = Math.PI / 2;
  emitterRing.position.set(0, -0.056 * S, L.hoodLen * 0.58);
  lidOffset.add(emitterRing);
  emitterGeo.dispose();

  const drawerBayW = L.pylonW * 0.60;
  const drawerBayH = 0.14 * S;
  const drawerBayD = 0.056 * S;
  const drawerBayGeo = makeRecessedPanel(drawerBayW, drawerBayH, drawerBayD, 0.020 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' });
  const drawerBay = makeMesh('service_drawer_bay', drawerBayGeo, matFrame);
  drawerBay.position.set(0, L.drawerY, L.pylonFrontZ + 0.018 * S);
  animGroup.add(drawerBay);
  drawerBayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_service_pivot', animGroup, [0, L.drawerY, L.pylonFrontZ + 0.022 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.16 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_service_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.14 * S] });

  const trayGeo = makeRecessedPanel(drawerBayW - 0.048 * S, drawerBayH - 0.048 * S, 0.16 * S, 0.014 * S, 0.058 * S, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('service_drawer_tray', trayGeo, matMetal));
  trayMesh.position.set(0, 0, -0.062 * S);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const faceGeo = makeRoundedBox(drawerBayW - 0.036 * S, drawerBayH - 0.032 * S, 0.024 * S, 0.008 * S, 1, 2.4);
  const drawerFace = makeMesh('service_drawer_face', faceGeo, matChassis);
  drawerFace.position.set(0, 0, 0.022 * S);
  drawerOffset.add(drawerFace);
  faceGeo.dispose();

  const pullPts = [
    [-0.065 * S, 0, 0.028 * S],
    [-0.065 * S, 0, 0.056 * S],
    [0.065 * S, 0, 0.056 * S],
    [0.065 * S, 0, 0.028 * S]
  ];
  const pullGeo = makeTaperedTube(pullPts, 0.009 * S, lodSeg(12, 8), 6);
  drawerOffset.add(makeMesh('service_drawer_handle', pullGeo, matBrass));
  pullGeo.dispose();

  if (hasSidePowerRack) {
    const rackX = L.pylonW * 0.5 + 0.11 * S;
    const rackY = L.padH + 0.42 * S;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.036 * S, 0.28 * S, 0.010 * S, 1, 2.4));
    const shelf = markNamedPart(makeMesh('side_power_rack', shelfGeo, matFrame));
    shelf.position.set(rackX, rackY, L.pylonZ);
    animGroup.add(shelf);
    shelfGeo.dispose();

    for (const sz of [-0.08 * S, 0.08 * S]) {
      makeStrutBetween(
        `rack_brace_${sz > 0 ? 'f' : 'b'}`,
        [L.pylonW * 0.5 - 0.015 * S, rackY - 0.14 * S, L.pylonZ + sz],
        [rackX + 0.04 * S, rackY - 0.008 * S, L.pylonZ + sz],
        0.014 * S, matMetal, { parent: animGroup }
      );
    }

    const rCell = 0.046 * S;
    const cellBodyGeo = makeLatheProfile([
      [0, 0], [rCell, 0], [rCell, 0.21 * S], [rCell * 0.85, 0.23 * S], [0, 0.23 * S]
    ], lodSeg(14, 10));
    const cellCapGeo = makeLatheProfile([
      [0, 0], [rCell * 1.06, 0], [rCell * 1.06, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(14, 10));
    const cellBandGeo = new THREE.TorusGeometry(rCell * 1.01, 0.007 * S, 6, lodSeg(14, 10));

    for (const [cIdx, cz] of [[1, -0.068 * S], [2, 0.068 * S]]) {
      const cell = markNamedPart(makeMesh(`fusion_cell_${cIdx}`, cellBodyGeo, matFrame));
      cell.position.set(rackX + 0.005 * S, rackY + 0.014 * S, L.pylonZ + cz);
      animGroup.add(cell);

      const capTop = makeMesh(`fusion_cell_cap_${cIdx}`, cellCapGeo, matBrass);
      capTop.position.set(rackX + 0.005 * S, rackY + 0.218 * S, L.pylonZ + cz);
      animGroup.add(capTop);

      const band = makeMesh(`fusion_cell_glow_${cIdx}`, cellBandGeo, matGlow, false);
      band.rotation.x = Math.PI / 2;
      band.position.set(rackX + 0.005 * S, rackY + 0.135 * S, L.pylonZ + cz);
      animGroup.add(band);
    }
    cellBodyGeo.dispose(); cellCapGeo.dispose(); cellBandGeo.dispose();

    const holsterGeo = makeRoundedBox(0.065 * S, 0.11 * S, 0.075 * S, 0.012 * S, 1, 2.4);
    const holster = markNamedPart(makeMesh('umbilical_plug_holster', holsterGeo, matChassis));
    holster.position.set(-L.pylonW * 0.5 - 0.025 * S, L.padH + 0.68 * S, L.pylonZ + 0.02 * S);
    animGroup.add(holster);
    holsterGeo.dispose();

    const hosePts = [
      [-L.pylonW * 0.5 - 0.025 * S, L.padH + 0.64 * S, L.pylonZ + 0.02 * S],
      [-L.pylonW * 0.5 - 0.12 * S, L.padH + 0.42 * S, L.pylonZ + 0.09 * S],
      [-L.pylonW * 0.5 - 0.10 * S, L.padH + 0.20 * S, L.pylonZ + 0.03 * S],
      [-L.pylonW * 0.5 + 0.01 * S, L.padH + 0.18 * S, L.pylonZ - 0.02 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.017 * S, lodSeg(18, 12), 8);
    animGroup.add(makeMesh('charging_umbilical_hose', hoseGeo, matCable));
    hoseGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.padH + 0.028 * S, L.padCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.pylonW * 0.5 + (hasSidePowerRack ? 0.11 * S : 0.03 * S), L.padH + 0.44 * S, L.pylonZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.padH + L.pylonH + 0.044 * S, L.pylonZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([padMesh, rampMesh], {
    name: 'col_station_pad',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([skirtMesh, colMesh, crownMesh], {
    name: 'col_station_pylon',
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