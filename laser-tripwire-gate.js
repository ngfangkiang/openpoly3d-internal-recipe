// Asset: laser_tripwire_gate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, lever_pivot, core_pivot)
// Archetype: #11 interactive_prop (kinetic_trap_trigger)

export const meta = {
  id: 'laser_tripwire_gate',
  name: 'Laser Tripwire Gate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'kinetic_trap',
    'security_barrier',
    'toggleable_state',
    'customizable_colorway'
  ],
  sceneTags: ['laser', 'tripwire', 'gate', 'security', 'trap', 'scifi', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of overhead arch or floor threshold for mounting cameras, alarms, or small props',
    interior_socket: 'Center of gate threshold passage for floor trigger pads or VFX status markers',
    slot_1: 'Override console front mount for keycard readers or hacking modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_industrial',
      options: ['hazard_industrial', 'stealth_obsidian', 'clinical_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.5,
      max: 2.6,
      step: 0.1
    },
    beamCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasOverheadArch: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Security Gate',
      values: {
        colorway: 'hazard_industrial',
        accentColor: '',
        gateWidth: 2.0,
        beamCount: 3,
        hasOverheadArch: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Stealth Bollards',
      values: {
        colorway: 'stealth_obsidian',
        accentColor: '',
        gateWidth: 1.5,
        beamCount: 2,
        hasOverheadArch: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'High-Sec Vault Barrier',
      values: {
        colorway: 'clinical_vault',
        accentColor: '#FF9E2C',
        gateWidth: 2.6,
        beamCount: 5,
        hasOverheadArch: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Lockdown Array',
      values: {
        colorway: 'stealth_obsidian',
        accentColor: '#00E5FF',
        gateWidth: 2.0,
        beamCount: 4,
        hasOverheadArch: true,
        openAmount: 0.3,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Bypassed Open Bollards',
      values: {
        colorway: 'hazard_industrial',
        accentColor: '#FF3B6B',
        gateWidth: 2.2,
        beamCount: 3,
        hasOverheadArch: false,
        openAmount: 1.0,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'security_keycard_terminal',
    'floor_pressure_plate',
    'wall_turret_sensor',
    'plasma_barrier_pylon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_industrial', 'stealth_obsidian', 'clinical_vault'], 'hazard_industrial');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateWidth = clamp(options.gateWidth, 1.5, 2.6, 2.0);
  const beamCount = clampInt(options.beamCount, 2, 5, 3);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateWidth, beamCount, hasOverheadArch, openAmount, nightMode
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
    hazard_industrial: {
      armor: '#D8A236',
      frame: '#3A414A',
      hardware: '#B8C4D0',
      rubber: '#2B3038',
      grip: '#C93B4B',
      laser: '#FF3B6B',
      beacon: '#FF9E2C',
      glass: '#8FD3F4'
    },
    stealth_obsidian: {
      armor: '#434B58',
      frame: '#262B33',
      hardware: '#9AA8B8',
      rubber: '#1E2229',
      grip: '#00B8D4',
      laser: '#00E5FF',
      beacon: '#FF3B6B',
      glass: '#7AC8E8'
    },
    clinical_vault: {
      armor: '#DCE4EC',
      frame: '#495464',
      hardware: '#C6D0DA',
      rubber: '#343B44',
      grip: '#E05248',
      laser: '#FF453A',
      beacon: '#FFB300',
      glass: '#9BE0FA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_industrial;
  const laserHex = resolveHex(accentColor, pal.laser);
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const isBypassed = openAmount >= 0.75;

  const smooth = clamp(roleProfile.smoothness, 2.15, 2.6, 2.38);
  const pylonW = 0.32;
  const pylonD = 0.36;
  const plinthW = 0.44;
  const plinthD = 0.48;
  const plinthH = 0.095;
  const pylonH = hasOverheadArch ? 2.18 : 1.78;
  const halfSpan = gateWidth * 0.5;
  const innerHalfW = halfSpan - pylonW * 0.5;
  const thresholdH = 0.042;
  const thresholdD = 0.34;
  const bayBotY = plinthH + 0.24;
  const bayTopY = plinthH + (hasOverheadArch ? 1.88 : 1.54);
  const bayH = bayTopY - bayBotY;
  const bayCenterY = (bayBotY + bayTopY) * 0.5;
  const bayDepthX = 0.068;
  const bayD = 0.22;
  const bayRecess = 0.044;
  const archH = 0.28;
  const archD = 0.34;
  const archY = plinthH + pylonH + archH * 0.5 - 0.025;
  const flapCenterY = plinthH + 0.74;
  const flapH = 0.22;
  const flapThick = 0.036;
  const flapLen = innerHalfW - 0.042;
  const flapHingeZ = pylonD * 0.5 - 0.022;
  const consoleY = plinthH + 1.12;
  const consoleW = 0.24;
  const consoleH = 0.34;
  const consoleD = 0.11;
  const rNozzle = 0.036;
  const rBeam = 0.011;
  const rBeacon = 0.062;
  const rBolt = 0.018;
  const rCapacitor = 0.068;

  const L = strictLayout({
    smooth, pylonW, pylonD, plinthW, plinthD, plinthH, pylonH,
    halfSpan, innerHalfW, thresholdH, thresholdD,
    bayBotY, bayTopY, bayH, bayCenterY, bayDepthX, bayD, bayRecess,
    archH, archD, archY,
    flapCenterY, flapH, flapThick, flapLen, flapHingeZ,
    consoleY, consoleW, consoleH, consoleD,
    rNozzle, rBeam, rBeacon, rBolt, rCapacitor,
    beamCount, hasOverheadArch: hasOverheadArch ? 1 : 0, isBypassed: isBypassed ? 1 : 0
  });

  const matArmor = makeMat('mat_gate_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.46,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_gate_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.62,
    metalness: 0.28,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_gate_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_gate_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_gate_lever_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLaser = makeMat('mat_gate_laser', 'emissive_core', {
    color: laserHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: laserHex,
    emissiveIntensity: nightMode ? 1.85 : 0.95,
    dayEmissive: laserHex,
    dayEmissiveIntensity: 0.95,
    nightEmissive: laserHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_gate_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerMaterialEffect(matLaser, { pulseHz: 2.2, pulseAmpRange: [0.85, 1.15] });
  registerMaterialEffect(matBeacon, { pulseHz: 1.4, pulseAmpRange: [0.75, 1.25] });

  const matHazardDecal = makeCanvasDecal('mat_gate_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - h * 0.65, h);
      ctx2d.lineTo(x - h * 0.65, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1B1F26';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, { width: 512, height: 128, roughness: 0.68, metalness: 0.05 });

  const matSignDecal = makeCanvasDecal('mat_gate_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.strokeStyle = '#FF453A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 24, w - 24, h - 48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION // LASER GATE', w * 0.5, h * 0.5 + 2, w - 56);
  }, {
    width: 512,
    height: 128,
    roughness: 0.36,
    metalness: 0.12,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.12,
    nightEmissive: '#FF9E2C',
    nightEmissiveIntensity: 0.55
  });

  const matConsoleDecal = makeCanvasDecal('mat_gate_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B5B78';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = isBypassed ? '#2ED573' : '#FF4757';
    ctx2d.fillRect(18, 20, w - 36, 46);
    ctx2d.fillStyle = '#0D1117';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(isBypassed ? 'BYPASS' : 'ARMED', w * 0.5, 44, w - 52);
    ctx2d.fillStyle = '#00E5FF';
    for (let i = 0; i < 5; i++) {
      const barH = 18 + ((i * 23) % 44);
      ctx2d.fillRect(26 + i * 42, h - 28 - barH, 28, barH);
    }
  }, {
    width: 256,
    height: 256,
    transparent: false,
    roughness: 0.22,
    metalness: 0.05,
    dayEmissive: isBypassed ? '#2ED573' : '#00E5FF',
    dayEmissiveIntensity: 0.28,
    nightEmissive: isBypassed ? '#2ED573' : '#00E5FF',
    nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_industrial;
    const lHex = rHex(applied.accentColor, p.laser);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_gate_armor) matByName.mat_gate_armor.color.set(p.armor);
    if (matByName.mat_gate_frame) matByName.mat_gate_frame.color.set(p.frame);
    if (matByName.mat_gate_hardware) matByName.mat_gate_hardware.color.set(p.hardware);
    if (matByName.mat_gate_rubber) matByName.mat_gate_rubber.color.set(p.rubber);
    if (matByName.mat_gate_lever_grip) matByName.mat_gate_lever_grip.color.set(p.grip);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_laser) {
      matByName.mat_gate_laser.color.set(lHex);
      setDayEmissive(matByName.mat_gate_laser, lHex, 0.95);
      setNightEmissive(matByName.mat_gate_laser, lHex, 1.85);
    }
    if (matByName.mat_gate_beacon) {
      matByName.mat_gate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_gate_beacon, bHex, 0.45);
      setNightEmissive(matByName.mat_gate_beacon, bHex, 1.55);
    }
  });

  // 1. Floor Threshold Ramp & Central Sensor Pad
  const threshSpan = L.halfSpan * 2 - L.plinthW * 0.55;
  const threshProfile = [
    [-L.thresholdD * 0.5, 0],
    [-L.thresholdD * 0.34, L.thresholdH],
    [L.thresholdD * 0.34, L.thresholdH],
    [L.thresholdD * 0.5, 0]
  ];
  const threshGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(threshProfile, threshSpan, 0.008, {
    axis: 'x', cornerRadius: 0.006, bevelSegments: 2
  }));
  const threshMesh = markNamedPart(makeMesh('gate_floor_threshold', threshGeo, matRubber));
  threshMesh.position.set(0, 0, 0);
  animGroup.add(threshMesh);
  threshGeo.dispose();

  const sensorPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.022, 0.18, 0.008, {
    segments: 2, smoothness: L.smooth
  }));
  const sensorPad = markNamedPart(makeMesh('gate_floor_sensor_pad', sensorPadGeo, matFrame));
  sensorPad.position.set(0, L.thresholdH + 0.004, 0);
  animGroup.add(sensorPad);
  sensorPadGeo.dispose();

  mountSurfaceDecal('gate_threshold_hazard_l', threshMesh, matHazardDecal, [Math.max(0.36, threshSpan * 0.34), 0.16], {
    face: '+y',
    offsetUV: [-threshSpan * 0.28, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });
  mountSurfaceDecal('gate_threshold_hazard_r', threshMesh, matHazardDecal, [Math.max(0.36, threshSpan * 0.34), 0.16], {
    face: '+y',
    offsetUV: [threshSpan * 0.28, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Shared Geometries for Pylons, Hardware, Nozzles & Beacons
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018, {
    segments: 2, smoothness: L.smooth, taper: 0.90
  }));
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.024, {
    segments: 2, smoothness: L.smooth, taper: 0.93
  }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.044, 0.085, L.pylonD + 0.044, 0.016, {
    segments: 2, smoothness: L.smooth
  }));
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.014], [L.rBolt * 0.72, 0.022], [0, 0.022]
  ], 6);
  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rNozzle * 1.15, 0], [L.rNozzle * 1.15, 0.016],
    [L.rNozzle * 0.85, 0.024], [L.rNozzle * 0.76, 0.056],
    [L.rNozzle * 0.92, 0.064], [L.rNozzle * 0.62, 0.072], [0, 0.072]
  ], 12));
  const lensGeo = makeLatheProfile([
    [0, 0], [L.rNozzle * 0.56, 0], [L.rNozzle * 0.52, 0.014], [0, 0.018]
  ], 10);
  const rearHatchGeo = makeRecessedPanel(0.20, 0.44, 0.048, 0.024, 0.028, 0.008, { upAxis: '-z' });
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.026, 0.032, 0.006, {
    segments: 1, smoothness: L.smooth
  }));
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.15, 0.036], [L.rBeacon * 0.95, 0.048], [0, 0.048]
  ], 12);
  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.54, 0)));
  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.92, 0.056],
    [L.rBeacon * 0.78, 0.092], [L.rBeacon * 0.45, 0.114], [0, 0.120]
  ], 14);

  const pylonGroups = {};

  for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
    const px = sgn * L.halfSpan;
    const pGroup = makeGroup(`pylon_${sideTag}_group`);
    pGroup.position.set(px, 0, 0);
    animGroup.add(pGroup);
    pylonGroups[sideTag] = pGroup;

    const plinth = markNamedPart(makeMesh(`pylon_${sideTag}_plinth`, plinthGeo, matFrame));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    pGroup.add(plinth);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`pylon_${sideTag}_bolt_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matHardware);
        bolt.position.set(bx * (L.plinthW * 0.40), L.plinthH - 0.006, bz * (L.plinthD * 0.40));
        pGroup.add(bolt);
      }
    }

    const pylon = markNamedPart(makeMesh(`pylon_${sideTag}_tower`, pylonGeo, matArmor));
    pylon.position.set(0, L.plinthH + L.pylonH * 0.5 - 0.012, 0);
    pGroup.add(pylon);

    for (const [ci, cy] of [[1, L.plinthH + 0.14], [2, L.plinthH + L.pylonH - 0.18]]) {
      const collar = makeMesh(`pylon_${sideTag}_collar_${ci}`, collarGeo, matFrame);
      collar.position.set(0, cy, 0);
      pGroup.add(collar);
    }

    // Inner Recessed Optical Emitter Bay (facing inward toward X = 0)
    const innerFace = sgn < 0 ? '+x' : '-x';
    const bayGeo = makeRecessedPanel(L.bayDepthX, L.bayH, L.bayD, 0.028, L.bayRecess, 0.009, { upAxis: innerFace });
    const bayMesh = markNamedPart(makeMesh(`pylon_${sideTag}_emitter_bay`, bayGeo, matFrame));
    bayMesh.position.set(-sgn * (L.pylonW * 0.5 + 0.008), L.bayCenterY, 0);
    pGroup.add(bayMesh);
    bayGeo.dispose();

    // Back-3/4 Detail: Rear Maintenance Hatch, Cooling Louvers & Armored Power Conduit
    const hatch = makeMesh(`pylon_${sideTag}_rear_hatch`, rearHatchGeo, matFrame);
    hatch.position.set(0, L.plinthH + 0.54, -(L.pylonD * 0.5 + 0.006));
    pGroup.add(hatch);

    for (let li = 0; li < 2; li++) {
      const louver = makeMesh(`pylon_${sideTag}_louver_${li + 1}`, louverGeo, matHardware);
      louver.position.set(0, L.plinthH + 1.24 + li * 0.072, -(L.pylonD * 0.5 + 0.012));
      louver.rotation.x = 0.22;
      pGroup.add(louver);
    }

    const cableGeo = makeTaperedTube([
      [0, L.plinthH + 0.34, -(L.pylonD * 0.5 - 0.01)],
      [0, L.plinthH + 0.24, -(L.pylonD * 0.5 + 0.085)],
      [0, L.plinthH + 0.09, -(L.pylonD * 0.5 + 0.085)],
      [0, L.plinthH * 0.55, -(L.plinthD * 0.44)]
    ], [0.022, 0.020, 0.020, 0.024], 12, 8);
    const cable = makeMesh(`pylon_${sideTag}_rear_conduit`, cableGeo, matRubber);
    pGroup.add(cable);
    cableGeo.dispose();

    // Top Cap & Individual Beacon when Freestanding (!hasOverheadArch)
    if (!hasOverheadArch) {
      const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.036, 0.08, L.pylonD + 0.036, 0.018, {
        segments: 2, smoothness: L.smooth, taper: 0.84
      }));
      const cap = makeMesh(`pylon_${sideTag}_cap`, capGeo, matFrame);
      cap.position.set(0, L.plinthH + L.pylonH + 0.02, 0);
      pGroup.add(cap);
      capGeo.dispose();

      const bY = L.plinthH + L.pylonH + 0.056;
      const bBase = makeMesh(`pylon_${sideTag}_beacon_base`, beaconBaseGeo, matHardware);
      bBase.position.set(0, bY, 0);
      pGroup.add(bBase);

      const bCore = makeMesh(`pylon_${sideTag}_beacon_core`, beaconCoreGeo, matBeacon, false);
      bCore.position.set(0, bY + 0.082, 0);
      pGroup.add(bCore);

      const bDome = makeMesh(`pylon_${sideTag}_beacon_dome`, beaconDomeGeo, matGlass, false);
      bDome.position.set(0, bY + 0.042, 0);
      pGroup.add(bDome);
    }
  }

  // 2. Hero Asymmetry: Left-Flank Power Capacitor + Antenna (-X) & Right-Front Override Console + Lever (+X)
  const capBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCapacitor * 0.82, 0], [L.rCapacitor, 0.024],
    [L.rCapacitor, 0.48], [L.rCapacitor * 0.82, 0.52], [0, 0.52]
  ], 14));
  const capMesh = markNamedPart(makeMesh('pylon_l_capacitor', capBodyGeo, matFrame));
  capMesh.position.set(-(L.pylonW * 0.5 + L.rCapacitor + 0.012), L.plinthH + 0.42, 0);
  pylonGroups.l.add(capMesh);
  capBodyGeo.dispose();

  const capBandGeo = makeLatheProfile([
    [0, 0], [L.rCapacitor + 0.012, 0], [L.rCapacitor + 0.012, 0.036], [0, 0.036]
  ], 14);
  for (const [bi, by] of [[1, 0.11], [2, 0.39]]) {
    const band = makeMesh(`pylon_l_cap_band_${bi}`, capBandGeo, matHardware);
    band.position.set(-(L.pylonW * 0.5 + L.rCapacitor + 0.012), L.plinthH + 0.42 + by, 0);
    pylonGroups.l.add(band);
    makeStrutBetween(`pylon_l_cap_bracket_${bi}`,
      [-(L.pylonW * 0.5 - 0.015), L.plinthH + 0.42 + by + 0.018, 0],
      [-(L.pylonW * 0.5 + L.rCapacitor), L.plinthH + 0.42 + by + 0.018, 0],
      0.016, matHardware, { embed: 0.012, parent: pylonGroups.l }
    );
  }
  capBandGeo.dispose();

  makeStrutBetween('pylon_l_antenna_mast',
    [-(L.pylonW * 0.5 + L.rCapacitor + 0.012), L.plinthH + 0.92, 0],
    [-(L.pylonW * 0.5 + L.rCapacitor + 0.012), L.plinthH + 1.38, 0],
    [0.012, 0.006], matHardware, { embed: 0.015, parent: pylonGroups.l }
  );
  const antTip = makeMesh('pylon_l_antenna_tip', new THREE.SphereGeometry(0.018, 10, 8), matBeacon, false);
  antTip.position.set(-(L.pylonW * 0.5 + L.rCapacitor + 0.012), L.plinthH + 1.39, 0);
  pylonGroups.l.add(antTip);

  // Right Pylon Front Security Override Console + Breaker Lever (lever_pivot)
  const consoleGeo = makeRecessedPanel(L.consoleW, L.consoleH, L.consoleD, 0.024, 0.032, 0.010, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('gate_override_console', consoleGeo, matFrame));
  consoleMesh.position.set(0, L.consoleY, L.pylonD * 0.5 + L.consoleD * 0.5 - 0.014);
  pylonGroups.r.add(consoleMesh);
  consoleGeo.dispose();

  mountSurfaceDecal('gate_console_screen_decal', consoleMesh, matConsoleDecal, [L.consoleW - 0.062, L.consoleH * 0.46], {
    face: '+z',
    offsetUV: [0, 0.056],
    insideRecess: true,
    recessDepth: 0.026,
    surfaceOffset: 0.004,
    parent: pylonGroups.r
  });

  const screenGlassGeo = makeRoundedBox(L.consoleW - 0.056, L.consoleH * 0.48, 0.008, 0.003, { segments: 1 });
  const screenGlass = makeMesh('gate_console_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.consoleY + 0.056, L.pylonD * 0.5 + L.consoleD - 0.024);
  pylonGroups.r.add(screenGlass);
  screenGlassGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    pylonGroups.r,
    [0, L.consoleY - 0.088, L.pylonD * 0.5 + L.consoleD - 0.022],
    {
      role: 'override_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-48, 48] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverAngleX = -0.66 + openAmount * 1.32;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [leverAngleX, 0, 0] });

  const leverHub = makeMesh('gate_lever_hub', new THREE.SphereGeometry(0.022, 10, 8), matHardware);
  leverOffset.add(leverHub);
  makeStrutBetween('gate_lever_shaft', [0, 0, 0], [0, 0, 0.11], 0.010, matHardware, { embed: 0.008, parent: leverOffset });
  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.032, 0.032, 0.012, { segments: 2, smoothness: L.smooth }));
  const leverGrip = markNamedPart(makeMesh('gate_lever_grip', leverGripGeo, matGrip));
  leverGrip.position.set(0, 0, 0.115);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 3. Laser Tripwire Emitters & Beams (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 0] }
  }));

  const beamTopY = L.bayTopY - 0.16;
  const beamBotY = L.bayBotY + 0.16;
  const innerEmitterX = L.halfSpan - L.pylonW * 0.5 - 0.014;

  for (let i = 0; i < L.beamCount; i++) {
    const t = L.beamCount === 1 ? 0.5 : i / (L.beamCount - 1);
    const by = beamBotY + t * (beamTopY - beamBotY);

    const nozL = makeMesh(`emitter_nozzle_l_${i + 1}`, nozzleGeo, matHardware);
    nozL.rotation.z = -Math.PI * 0.5;
    nozL.position.set(-innerEmitterX, by, 0);
    animGroup.add(nozL);

    const lensL = makeMesh(`emitter_lens_l_${i + 1}`, lensGeo, matLaser, false);
    lensL.rotation.z = -Math.PI * 0.5;
    lensL.position.set(-innerEmitterX + 0.068, by, 0);
    animGroup.add(lensL);

    const nozR = makeMesh(`emitter_nozzle_r_${i + 1}`, nozzleGeo, matHardware);
    nozR.rotation.z = Math.PI * 0.5;
    nozR.position.set(innerEmitterX, by, 0);
    animGroup.add(nozR);

    const lensR = makeMesh(`emitter_lens_r_${i + 1}`, lensGeo, matLaser, false);
    lensR.rotation.z = Math.PI * 0.5;
    lensR.position.set(innerEmitterX - 0.068, by, 0);
    animGroup.add(lensR);

    if (!isBypassed) {
      const localY = by - L.bayCenterY;
      makeStrutBetween(
        `laser_beam_${i + 1}`,
        [-innerEmitterX + 0.072, localY, 0],
        [innerEmitterX - 0.072, localY, 0],
        L.rBeam,
        matLaser,
        { embed: 0.012, radialSeg: 10, shadow: false, parent: corePivot }
      );
    }
  }

  // 4. Twin Hinged Security Barrier Flaps (door_l_pivot, door_r_pivot)
  const knuckleGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.022, 0.052], [0, 0.052]
  ], 10);
  const flapFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapLen, L.flapH, L.flapThick, 0.012, {
    segments: 2, smoothness: L.smooth
  }));
  const flapGlassGeo = makeRoundedBox(Math.max(0.18, L.flapLen - 0.14), L.flapH - 0.085, L.flapThick + 0.008, 0.006, {
    segments: 1
  });

  for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
    const hingeX = sgn * (L.innerHalfW - 0.012);
    const doorPivot = markNamedPart(mountPivotAtLocal(
      `door_${sideTag}_pivot`,
      animGroup,
      [hingeX, L.flapCenterY, L.flapHingeZ],
      {
        role: `barrier_flap_${sideTag}`,
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: sgn < 0 ? { y: [-90, 0] } : { y: [0, 90] },
        defaultOpenRatio: openAmount
      }
    ));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${sideTag}_open_offset`, {
      rot: [0, sgn * openAmount * 1.48, 0]
    });

    for (const [ki, ky] of [[1, -0.072], [2, 0.072]]) {
      const knuckle = makeMesh(`door_${sideTag}_knuckle_${ki}`, knuckleGeo, matHardware);
      knuckle.position.set(0, ky - 0.026, 0);
      doorOffset.add(knuckle);
    }

    const flapFrame = markNamedPart(makeMesh(`door_${sideTag}_flap_frame`, flapFrameGeo, matArmor));
    flapFrame.position.set(-sgn * (L.flapLen * 0.5), 0, 0);
    doorOffset.add(flapFrame);

    const flapInsert = makeMesh(`door_${sideTag}_flap_insert`, flapGlassGeo, matGlass, false);
    flapInsert.position.set(-sgn * (L.flapLen * 0.5), 0, 0);
    doorOffset.add(flapInsert);
  }
  knuckleGeo.dispose();
  flapFrameGeo.dispose();
  flapGlassGeo.dispose();

  // 5. Optional Overhead Security Arch, Motion Scanner & Strobe Beacons
  let archMesh = null;
  if (hasOverheadArch) {
    const archSpan = L.halfSpan * 2 + L.pylonW + 0.08;
    const archGeo = bakeConvexEdgeHighlight(makeRoundedBox(archSpan, L.archH, L.archD, 0.022, {
      segments: 2, smoothness: L.smooth, taper: 0.94
    }));
    archMesh = markNamedPart(makeMesh('gate_overhead_arch', archGeo, matFrame));
    archMesh.position.set(0, L.archY, 0);
    animGroup.add(archMesh);
    archGeo.dispose();

    const roofRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(archSpan * 0.62, 0.048, L.archD * 0.68, 0.012, {
      segments: 2, smoothness: L.smooth
    }));
    const roofRib = makeMesh('gate_arch_roof_rib', roofRibGeo, matArmor);
    roofRib.position.set(0, L.archY + L.archH * 0.5 + 0.016, 0);
    animGroup.add(roofRib);
    roofRibGeo.dispose();

    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
      makeStrutBetween(`gate_arch_gusset_${sideTag}`,
        [sgn * (L.innerHalfW - 0.015), L.archY - L.archH * 0.5 - 0.24, 0],
        [sgn * (L.innerHalfW - 0.28), L.archY - L.archH * 0.5 + 0.015, 0],
        0.024, matHardware, { embed: 0.018, parent: animGroup }
      );

      const bX = sgn * (L.halfSpan - 0.04);
      const bY = L.archY + L.archH * 0.5 - 0.006;
      const bBase = makeMesh(`arch_beacon_${sideTag}_base`, beaconBaseGeo, matHardware);
      bBase.position.set(bX, bY, 0);
      animGroup.add(bBase);

      const bCore = makeMesh(`arch_beacon_${sideTag}_core`, beaconCoreGeo, matBeacon, false);
      bCore.position.set(bX, bY + 0.082, 0);
      animGroup.add(bCore);

      const bDome = makeMesh(`arch_beacon_${sideTag}_dome`, beaconDomeGeo, matGlass, false);
      bDome.position.set(bX, bY + 0.042, 0);
      animGroup.add(bDome);
    }

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.09, 0.20, 0.018, {
      segments: 2, smoothness: L.smooth, taper: 0.85
    }));
    const pod = markNamedPart(makeMesh('gate_overhead_scanner_pod', podGeo, matArmor));
    pod.position.set(0, L.archY - L.archH * 0.5 - 0.032, 0);
    animGroup.add(pod);
    podGeo.dispose();

    const podLens = makeMesh('gate_scanner_lens', lensGeo, matLaser, false);
    podLens.rotation.x = Math.PI;
    podLens.position.set(0, L.archY - L.archH * 0.5 - 0.074, 0);
    animGroup.add(podLens);

    const signW = Math.min(1.18, archSpan * 0.52);
    mountSurfaceDecal('gate_arch_sign_front', archMesh, matSignDecal, [signW, 0.19], {
      face: '+z',
      surfaceOffset: 0.005,
      parent: animGroup
    });
    mountSurfaceDecal('gate_arch_sign_back', archMesh, matSignDecal, [signW, 0.19], {
      face: '-z',
      surfaceOffset: 0.005,
      parent: animGroup
    });
  }

  plinthGeo.dispose();
  pylonGeo.dispose();
  collarGeo.dispose();
  boltGeo.dispose();
  nozzleGeo.dispose();
  lensGeo.dispose();
  rearHatchGeo.dispose();
  louverGeo.dispose();
  beaconBaseGeo.dispose();
  beaconCoreGeo.dispose();
  beaconDomeGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.thresholdH + 0.02, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket(
    'top_stack',
    animGroup,
    [0, hasOverheadArch ? L.archY + L.archH * 0.5 + 0.042 : L.thresholdH + 0.025, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup', 'vfx_status'] }
  );
  addSocket(
    'slot_1',
    pylonGroups.r,
    [0, L.consoleY + 0.056, L.pylonD * 0.5 + L.consoleD + 0.008],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider(pylonGroups.l, { name: 'col_pylon_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(pylonGroups.r, { name: 'col_pylon_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(hasOverheadArch ? archMesh : threshMesh, {
    name: hasOverheadArch ? 'col_gate_arch' : 'col_gate_threshold',
    type: 'box',
    parentNode: animGroup,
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