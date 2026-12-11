// Asset: smoke_detector_round | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Style: vinyl_chibi

export const meta = {
  id: 'smoke_detector_round',
  name: 'Smoke Detector Round',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['smoke', 'detector', 'alarm', 'sensor', 'safety', 'trigger', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Internal sensor & battery bay for diagnostic sparks or smoke status VFX',
    top_stack: 'Top dome center for stacking small tools, beacons, or status icons',
    slot_1: 'Front test button trigger anchor for interactive hand or VFX bursts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clean_ivory',
      options: ['clean_ivory', 'hazard_amber', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    housingDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.58,
      step: 0.02
    },
    hasExternalSirenModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ventLouversCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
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
      label: 'Standard Ivory Smoke Sensor',
      values: {
        colorway: 'clean_ivory',
        accentColor: '',
        housingDiameter: 0.44,
        hasExternalSirenModule: true,
        ventLouversCount: 8,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Ceiling Pod',
      values: {
        colorway: 'tactical_slate',
        accentColor: '',
        housingDiameter: 0.34,
        hasExternalSirenModule: false,
        ventLouversCount: 6,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Heavy Industrial Hazard Unit',
      values: {
        colorway: 'hazard_amber',
        accentColor: '',
        housingDiameter: 0.58,
        hasExternalSirenModule: true,
        ventLouversCount: 12,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Triggered Red Alarm State',
      values: {
        colorway: 'tactical_slate',
        accentColor: '#FF3B6B',
        housingDiameter: 0.48,
        hasExternalSirenModule: true,
        ventLouversCount: 10,
        openAmount: 0.45,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Inspection Housing',
      values: {
        colorway: 'hazard_amber',
        accentColor: '#00E5FF',
        housingDiameter: 0.52,
        hasExternalSirenModule: false,
        ventLouversCount: 8,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.10
      }
    }
  },
  relatedAssets: [
    'fire_alarm_pull_station',
    'wall_emergency_strobe',
    'pressurized_fire_extinguisher',
    'sprinkler_ceiling_valve'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clean_ivory', 'hazard_amber', 'tactical_slate'], 'clean_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const housingDiameter = clamp(options.housingDiameter, 0.34, 0.58, 0.44);
  const hasExternalSirenModule = options.hasExternalSirenModule !== undefined ? Boolean(options.hasExternalSirenModule) : true;
  const ventLouversCount = clampInt(options.ventLouversCount, 6, 12, 8);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    housingDiameter,
    hasExternalSirenModule,
    ventLouversCount,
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
    clean_ivory: {
      primary: '#EEF5FB',
      trim: '#7A828E',
      dark: '#3A414A',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      pcb: '#2E6F40',
      battery: '#C93B4B',
      led: '#FF3B6B',
      glass: '#8FD3F4'
    },
    hazard_amber: {
      primary: '#E2C285',
      trim: '#3A414A',
      dark: '#2E333B',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      pcb: '#2F6FD6',
      battery: '#3B8C5A',
      led: '#FF9E2C',
      glass: '#8FD3F4'
    },
    tactical_slate: {
      primary: '#525964',
      trim: '#2E333B',
      dark: '#3A414A',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      pcb: '#3B8C5A',
      battery: '#D4A24C',
      led: '#00E5FF',
      glass: '#8FD3F4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clean_ivory;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rHousing = (housingDiameter * 0.5) * S;
  const rPlinth = rHousing * 1.06;
  const footH = 0.018 * S;
  const plinthH = 0.036 * S;
  const baseTrayH = 0.068 * S;
  const baseTopY = footH + plinthH + baseTrayH;
  const lidH = 0.088 * S;
  const domeCrownH = 0.028 * S;
  const lidHingeY = baseTopY - 0.004 * S;
  const lidHingeZ = -rHousing * 0.88;
  const rChamber = rHousing * 0.34;
  const rCapFlat = rHousing * 0.62;
  const sirenPodX = rHousing + 0.068 * S;
  const sirenPodY = footH + plinthH + baseTrayH * 0.55;

  const L = strictLayout({
    S,
    rHousing,
    rPlinth,
    footH,
    plinthH,
    baseTrayH,
    baseTopY,
    lidH,
    domeCrownH,
    lidHingeY,
    lidHingeZ,
    rChamber,
    rCapFlat,
    sirenPodX,
    sirenPodY,
    hasExternalSirenModule,
    ventLouversCount,
    smoothness: roleProfile.smoothness
  });

  const matPrimary = makeMat('mat_detector_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.44,
    metalness: 0.05,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_detector_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.62,
    metalness: 0.08,
    microTexture: true,
    microKind: 'rubber'
  });
  const matDarkMesh = makeMat('mat_detector_dark_mesh', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.86,
    metalness: 0.04,
    microTexture: true,
    microKind: 'carbon_weave'
  });
  const matSteel = makeMat('mat_detector_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_detector_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matPcb = makeMat('mat_detector_pcb', 'stone_mineral', {
    color: pal.pcb,
    roughness: 0.72,
    metalness: 0.04
  });
  const matBattery = makeMat('mat_detector_battery', 'cloth_accent', {
    color: pal.battery,
    roughness: 0.38,
    metalness: 0.12
  });
  const matGlass = makeMat('mat_detector_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.18
  });
  const matLed = makeMat('mat_detector_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matFaceDecal = makeCanvasDecal('mat_detector_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.fillStyle = '#2E333B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([14, 10]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.32, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPTICAL SMOKE', cx, cy - 28, w * 0.56);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('PUSH TO TEST', cx, cy + 32, w * 0.52);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.16,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 0.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clean_ivory;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_detector_primary) matByName.mat_detector_primary.color.set(p.primary);
    if (matByName.mat_detector_trim) matByName.mat_detector_trim.color.set(p.trim);
    if (matByName.mat_detector_dark_mesh) matByName.mat_detector_dark_mesh.color.set(p.dark);
    if (matByName.mat_detector_steel) matByName.mat_detector_steel.color.set(p.steel);
    if (matByName.mat_detector_brass) matByName.mat_detector_brass.color.set(p.brass);
    if (matByName.mat_detector_pcb) matByName.mat_detector_pcb.color.set(p.pcb);
    if (matByName.mat_detector_battery) matByName.mat_detector_battery.color.set(p.battery);
    if (matByName.mat_detector_glass) matByName.mat_detector_glass.color.set(p.glass);
    if (matByName.mat_detector_led) {
      matByName.mat_detector_led.color.set(lHex);
      setDayEmissive(matByName.mat_detector_led, lHex, 0.24);
      setNightEmissive(matByName.mat_detector_led, lHex, 1.55);
    }
    if (matByName.mat_detector_face_decal) {
      setDayEmissive(matByName.mat_detector_face_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_detector_face_decal, lHex, 0.35);
    }
  });

  // 1. Mounting Rubber Feet & Ceiling/Floor Twist-Lock Base Plinth
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.footH + 0.008 * S, 0.062 * S, 0.012 * S, {
    segments: 2,
    smoothness: L.smoothness
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rPos = L.rPlinth * 0.78;
    const footMesh = makeMesh(`detector_mount_foot_${i + 1}`, footGeo, matTrim);
    footMesh.position.set(Math.cos(ang) * rPos, (L.footH + 0.008 * S) * 0.5, Math.sin(ang) * rPos);
    footMesh.rotation.y = -ang;
    animGroup.add(footMesh);
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.35],
    [L.rPlinth * 0.98, L.plinthH * 0.85],
    [L.rHousing * 0.94, L.plinthH + 0.010 * S],
    [0, L.plinthH + 0.010 * S]
  ], 28));
  const plinthMesh = markNamedPart(makeMesh('detector_mount_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 4 Twist-Lock Perimeter Lugs with Brass Anchor Bolts
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.plinthH * 0.82, 0.048 * S, 0.010 * S, {
    segments: 2,
    smoothness: L.smoothness
  }));
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.013 * S, 0.014 * S],
    [0.009 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 10));
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const rLug = L.rPlinth * 0.97;
    const lugMesh = makeMesh(`detector_mount_lug_${i + 1}`, lugGeo, matSteel);
    lugMesh.position.set(Math.cos(ang) * rLug, L.footH + L.plinthH * 0.45, Math.sin(ang) * rLug);
    lugMesh.rotation.y = -ang;
    animGroup.add(lugMesh);

    const boltMesh = makeMesh(`detector_mount_bolt_${i + 1}`, boltGeo, matBrass);
    boltMesh.position.set(Math.cos(ang) * (rLug + 0.008 * S), L.footH + L.plinthH * 0.82, Math.sin(ang) * (rLug + 0.008 * S));
    animGroup.add(boltMesh);
  }
  lugGeo.dispose();
  boltGeo.dispose();

  // 2. Lower Detector Tray & Recessed Interior Bay (Upward-Opening Cavity)
  const baseOuterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHousing * 0.92, 0],
    [L.rHousing * 0.99, L.baseTrayH * 0.35],
    [L.rHousing, L.baseTrayH * 0.88],
    [L.rHousing * 0.84, L.baseTrayH],
    [L.rHousing * 0.80, L.baseTrayH * 0.24],
    [0, L.baseTrayH * 0.24]
  ], 28));
  const baseOuterMesh = markNamedPart(makeMesh('detector_base_housing', baseOuterGeo, matPrimary));
  baseOuterMesh.position.set(0, L.footH + L.plinthH, 0);
  animGroup.add(baseOuterMesh);
  baseOuterGeo.dispose();

  const trayBoxSize = L.rHousing * 1.18;
  const trayRecessGeo = makeRecessedPanel(
    trayBoxSize,
    L.baseTrayH * 0.78,
    trayBoxSize,
    0.028 * S,
    L.baseTrayH * 0.56,
    0.010 * S,
    { upAxis: '+y' }
  );
  const trayRecessMesh = markNamedPart(makeMesh('detector_interior_bay', trayRecessGeo, matPcb));
  trayRecessMesh.position.set(0, L.footH + L.plinthH + L.baseTrayH * 0.48, 0);
  animGroup.add(trayRecessMesh);
  trayRecessGeo.dispose();

  // 3. Internal Optical Labyrinth Chamber, 9V Backup Battery & Piezo Buzzer
  const interiorFloorY = L.footH + L.plinthH + L.baseTrayH * 0.26;
  const chamberH = L.baseTrayH * 0.72;
  const chamberGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rChamber, 0],
    [L.rChamber * 1.04, chamberH * 0.55],
    [L.rChamber * 0.92, chamberH],
    [0, chamberH]
  ], 20));
  const chamberMesh = markNamedPart(makeMesh('optical_labyrinth_chamber', chamberGeo, matDarkMesh));
  chamberMesh.position.set(-L.rHousing * 0.16, interiorFloorY, -L.rHousing * 0.08);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const chamberCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rChamber * 0.76, 0],
    [L.rChamber * 0.68, 0.016 * S],
    [0, 0.016 * S]
  ], 16));
  const chamberCap = makeMesh('optical_chamber_cap', chamberCapGeo, matBrass);
  chamberCap.position.set(-L.rHousing * 0.16, interiorFloorY + chamberH - 0.004 * S, -L.rHousing * 0.08);
  animGroup.add(chamberCap);
  chamberCapGeo.dispose();

  const batW = 0.095 * S;
  const batH = 0.044 * S;
  const batD = 0.062 * S;
  const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(batW, batH, batD, 0.010 * S, {
    segments: 2,
    smoothness: L.smoothness
  }));
  const batteryMesh = markNamedPart(makeMesh('backup_battery_cell', batteryGeo, matBattery));
  batteryMesh.position.set(L.rHousing * 0.25, interiorFloorY + batH * 0.45, 0.025 * S);
  animGroup.add(batteryMesh);
  batteryGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, batH + 0.010 * S, batD * 0.72, 0.006 * S, {
    segments: 2,
    smoothness: L.smoothness
  }));
  const batteryClip = makeMesh('battery_terminal_clip', clipGeo, matBrass);
  batteryClip.position.set(L.rHousing * 0.25 - batW * 0.48, interiorFloorY + batH * 0.48, 0.025 * S);
  animGroup.add(batteryClip);
  clipGeo.dispose();

  const piezoGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.044 * S, 0.028 * S],
    [0.028 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 16));
  const piezoMesh = makeMesh('piezo_buzzer_disc', piezoGeo, matBrass);
  piezoMesh.position.set(0.02 * S, interiorFloorY, -L.rHousing * 0.30);
  animGroup.add(piezoMesh);
  piezoGeo.dispose();

  // Rear Hinge Knuckle Bracket on Base
  const rearHingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.044 * S, 0.046 * S, 0.010 * S, {
    segments: 2,
    smoothness: L.smoothness
  }));
  const rearHingeBase = makeMesh('detector_rear_hinge_base', rearHingeBaseGeo, matSteel);
  rearHingeBase.position.set(0, L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.008 * S);
  animGroup.add(rearHingeBase);
  rearHingeBaseGeo.dispose();

  // 4. Optional External Siren & Strobe Side Module (Structure Knob)
  if (L.hasExternalSirenModule) {
    const sirenHornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.034 * S, 0],
      [0.042 * S, 0.036 * S],
      [0.064 * S, 0.078 * S],
      [0.056 * S, 0.086 * S],
      [0, 0.086 * S]
    ], 18));
    const sirenHorn = markNamedPart(makeMesh('external_siren_horn', sirenHornGeo, matSteel));
    sirenHorn.rotation.z = -Math.PI * 0.5;
    sirenHorn.position.set(L.rHousing * 0.92, L.sirenPodY, 0);
    animGroup.add(sirenHorn);
    sirenHornGeo.dispose();

    const sirenCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.030 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 14));
    const sirenCore = makeMesh('external_siren_beacon', sirenCoreGeo, matLed, false);
    sirenCore.rotation.z = -Math.PI * 0.5;
    sirenCore.position.set(L.rHousing * 0.92 + 0.076 * S, L.sirenPodY, 0);
    animGroup.add(sirenCore);
    sirenCoreGeo.dispose();

    makeStrutBetween(
      'siren_conduit_strut',
      [L.rHousing * 0.82, L.footH + L.plinthH * 0.65, -0.035 * S],
      [L.rHousing * 0.92 + 0.032 * S, L.sirenPodY, -0.022 * S],
      [0.014 * S, 0.012 * S],
      matBrass,
      { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // 5. Articulated Round Dome Cover (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Hollow Vaulted Round Dome Shell (concise inner cavity so interior parts never clip when closed)
  const wallT = 0.024 * S;
  const lidShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidH - wallT],
    [L.rCapFlat - wallT, L.lidH - wallT * 0.85],
    [L.rHousing - wallT, L.lidH * 0.42],
    [L.rHousing - wallT, 0],
    [L.rHousing * 1.01, 0],
    [L.rHousing * 0.98, L.lidH * 0.52],
    [L.rCapFlat * 1.08, L.lidH * 0.92],
    [L.rCapFlat, L.lidH],
    [0, L.lidH]
  ], 32));
  const lidShellMesh = markNamedPart(makeMesh('detector_round_dome_lid', lidShellGeo, matPrimary));
  lidShellMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidShellMesh);
  lidShellGeo.dispose();

  // Dark Acoustic Intake Mesh Ring around Dome Perimeter
  const meshBandGeo = makeLatheProfile([
    [0, 0],
    [L.rHousing * 0.995, 0],
    [L.rHousing * 0.975, L.lidH * 0.48],
    [0, L.lidH * 0.48]
  ], 28);
  const meshBand = makeMesh('detector_intake_screen_ring', meshBandGeo, matDarkMesh);
  meshBand.position.set(0, L.lidH * 0.22, lidCenterZ);
  lidOffset.add(meshBand);
  meshBandGeo.dispose();

  // Radial Smoke Louver Fins around the Round Dome (`ventLouversCount` Structure Knob)
  const finLen = L.rHousing * 0.34;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.lidH * 0.56, finLen, 0.005 * S, {
    segments: 2,
    smoothness: L.smoothness,
    taper: 0.86
  }));
  for (let i = 0; i < L.ventLouversCount; i++) {
    const ang = (i / L.ventLouversCount) * Math.PI * 2 + (Math.PI / L.ventLouversCount);
    const rFin = L.rHousing * 0.83;
    const finMesh = makeMesh(`detector_vent_louver_${i + 1}`, finGeo, matPrimary);
    finMesh.position.set(
      Math.sin(ang) * rFin,
      L.lidH * 0.52,
      lidCenterZ + Math.cos(ang) * rFin
    );
    finMesh.rotation.y = ang;
    lidOffset.add(finMesh);
  }
  finGeo.dispose();

  // Top Optical Sensor Crown Ring & Central Grille Cap
  const crownBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCapFlat * 0.54, 0],
    [L.rCapFlat * 0.50, L.domeCrownH],
    [L.rCapFlat * 0.36, L.domeCrownH + 0.006 * S],
    [0, L.domeCrownH + 0.006 * S]
  ], 24));
  const crownBezel = markNamedPart(makeMesh('detector_crown_bezel', crownBezelGeo, matSteel));
  crownBezel.position.set(0, L.lidH - 0.008 * S, lidCenterZ);
  lidOffset.add(crownBezel);
  crownBezelGeo.dispose();

  // Circular Instruction & Telemetry Faceplate Decal on Top Cap (`clipCircle: true` + `shape: 'circle'`)
  const decalDiam = L.rCapFlat * 2 * 0.88;
  mountSurfaceDecal('detector_top_dial_decal', lidShellMesh, matFaceDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 6. Tactile Push-to-Test Button & Dual Status LED Lens Bezel (Asymmetric Hero Accents on Dome)
  const testBtnBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.042 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 18));
  const testBtnBezel = makeMesh('test_button_bezel', testBtnBezelGeo, matBrass);
  testBtnBezel.position.set(-L.rCapFlat * 0.42, L.lidH - 0.006 * S, lidCenterZ + L.rCapFlat * 0.42);
  lidOffset.add(testBtnBezel);
  testBtnBezelGeo.dispose();

  const testBtnCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.031 * S, 0.022 * S],
    [0, 0.024 * S]
  ], 18));
  const testBtnCap = markNamedPart(makeMesh('test_push_button', testBtnCapGeo, matSteel));
  testBtnCap.position.set(-L.rCapFlat * 0.42, L.lidH + 0.004 * S, lidCenterZ + L.rCapFlat * 0.42);
  lidOffset.add(testBtnCap);
  testBtnCapGeo.dispose();

  const ledCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.032 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 16));
  const ledCollar = makeMesh('status_led_collar', ledCollarGeo, matBrass);
  ledCollar.position.set(L.rCapFlat * 0.44, L.lidH - 0.006 * S, lidCenterZ + L.rCapFlat * 0.40);
  lidOffset.add(ledCollar);
  ledCollarGeo.dispose();

  const ledJewelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, 0.018 * S],
    [0.014 * S, 0.026 * S],
    [0, 0.028 * S]
  ], 16));
  const ledJewel = markNamedPart(makeMesh('status_alarm_led', ledJewelGeo, matLed, false));
  ledJewel.position.set(L.rCapFlat * 0.44, L.lidH + 0.004 * S, lidCenterZ + L.rCapFlat * 0.40);
  lidOffset.add(ledJewel);
  ledJewelGeo.dispose();

  // Front Inspection Latch Clasp & Rear Hinge Strap on Lid
  const frontLatchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0.022 * S],
    [0.036 * S, 0.022 * S],
    [0.028 * S, -0.028 * S],
    [0, -0.042 * S],
    [-0.028 * S, -0.028 * S]
  ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const frontLatch = markNamedPart(makeMesh('detector_front_latch', frontLatchGeo, matBrass));
  frontLatch.position.set(0, 0.014 * S, lidCenterZ + L.rHousing * 0.99);
  lidOffset.add(frontLatch);
  frontLatchGeo.dispose();

  const rearHingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.042 * S, 0.008 * S, {
    segments: 2,
    smoothness: L.smoothness
  }));
  const rearHingeStrap = makeMesh('detector_lid_hinge_strap', rearHingeStrapGeo, matBrass);
  rearHingeStrap.position.set(0, 0.016 * S, 0.006 * S);
  lidOffset.add(rearHingeStrap);
  rearHingeStrapGeo.dispose();

  // Side Optical Sight-Glass Window
  const sightGlassGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, 0.064 * S, 0.005 * S, {
    segments: 2,
    smoothness: L.smoothness
  }));
  const sightGlass = makeMesh('detector_side_sight_glass', sightGlassGeo, matGlass);
  sightGlass.position.set(-L.rHousing * 0.96, L.baseTrayH * 0.56 + L.footH + L.plinthH, 0);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  // Braided Copper Sensor Wire inside Tray
  const wireGeo = makeTaperedTube([
    [L.rHousing * 0.16, interiorFloorY + 0.022 * S, 0.025 * S],
    [0.02 * S, interiorFloorY + 0.036 * S, 0.045 * S],
    [-L.rHousing * 0.12, interiorFloorY + 0.028 * S, -0.02 * S]
  ], [0.007 * S, 0.007 * S, 0.007 * S], 10, 8, { profile: 'round' });
  const wireMesh = makeMesh('detector_sensor_harness', wireGeo, matBrass);
  animGroup.add(wireMesh);
  wireGeo.dispose();

  // 7. Standard Sockets & Physics Colliders
  addSocket('interior_socket', animGroup, [0, interiorFloorY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.domeCrownH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [-L.rCapFlat * 0.42, L.lidH + 0.026 * S, lidCenterZ + L.rCapFlat * 0.42], [0, 0, 0], {
    accepts: ['vfx_status', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_smoke_detector_body',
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