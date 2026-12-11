// Asset: ceiling_smoke_detector | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted circular ceiling smoke detector with stepped louver vents, hinged service cover, 9V battery bay, LED beacon, test button, and optional wire guard cage.
// Rig: hinge_mechanism (lid_pivot at rear rim) | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'ceiling_smoke_detector',
  name: 'Ceiling Smoke Detector',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'openable_container', 'alarm_trigger', 'customizable_colorway'],
  sceneTags: ['safety', 'smoke_detector', 'alarm', 'ceiling', 'sensor', 'interior', 'security', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside battery service bay for 9V battery cell or diagnostic sensor module',
    top_stack: 'Center of sensor dome for ceiling-drop alert VFX or status pulse',
    slot_1: 'Side conduit entry port for surface-mount wiring or cable gland'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'commercial_white',
      options: ['commercial_white', 'industrial_graphite', 'vintage_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    detectorDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasGuardCage: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Commercial Smoke Detector',
      values: {
        colorway: 'commercial_white',
        accentColor: '',
        detectorDiameter: 0.36,
        hasGuardCage: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Vintage Sensor',
      values: {
        colorway: 'vintage_ivory',
        accentColor: '',
        detectorDiameter: 0.28,
        hasGuardCage: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Guarded Industrial Alarm',
      values: {
        colorway: 'industrial_graphite',
        accentColor: '#FF9E2C',
        detectorDiameter: 0.48,
        hasGuardCage: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Active Alarm Beacon',
      values: {
        colorway: 'commercial_white',
        accentColor: '#FF3B30',
        detectorDiameter: 0.38,
        hasGuardCage: false,
        openAmount: 0.0,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Open Service Maintenance',
      values: {
        colorway: 'industrial_graphite',
        accentColor: '#00E5FF',
        detectorDiameter: 0.42,
        hasGuardCage: false,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wall_fire_alarm_pull',
    'emergency_exit_sign',
    'ceiling_fire_sprinkler',
    'wall_fire_extinguisher'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['commercial_white', 'industrial_graphite', 'vintage_ivory'], 'commercial_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const detectorDiameter = clamp(options.detectorDiameter, 0.28, 0.48, 0.36);
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, detectorDiameter, hasGuardCage, openAmount, nightMode, scale: scaleVal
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
    commercial_white:    { shell: '#EDF0F4', base: '#3A404A', trim: '#C5CCD6', metal: '#B8C4D0', button: '#D63B3B', led: '#FF3B30', pcb: '#2C6B46', battery: '#244B8A', brass: '#D4A24C' },
    industrial_graphite: { shell: '#4A525E', base: '#282D35', trim: '#6D7786', metal: '#A8B5C4', button: '#E67E22', led: '#FF9E2C', pcb: '#265E40', battery: '#2E547A', brass: '#CFA049' },
    vintage_ivory:       { shell: '#E7DEC8', base: '#4C463E', trim: '#C6B99E', metal: '#B8B2A4', button: '#C93B4B', led: '#3FB950', pcb: '#326A45', battery: '#8B3A2E', brass: '#D6A854' }
  };
  const pal = PALETTES[colorway] || PALETTES.commercial_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const diam = detectorDiameter * S;
  const rBase = diam * 0.50;
  const rChassis = diam * 0.455;
  const rInnerCav = diam * 0.375;
  const rSkirt = diam * 0.455;
  const rLouverCore = diam * 0.355;
  const rUpperDome = diam * 0.425;
  const rTopFlat = diam * 0.345;
  const basePlateH = 0.022 * S;
  const chassisH = 0.042 * S;
  const hingeY = basePlateH + chassisH;
  const hingeZ = -rChassis * 0.94;
  const skirtH = 0.020 * S;
  const louverH = 0.044 * S;
  const upperDomeH = 0.036 * S;
  const coverTopLocalY = skirtH + louverH + upperDomeH;
  const totalH = hingeY + coverTopLocalY;
  const previewOpen = hasGuardCage ? 0.0 : openAmount;
  const rCage = rBase + 0.026 * S;
  const cageTopY = totalH + 0.048 * S;

  const L = strictLayout({
    S, diam, rBase, rChassis, rInnerCav, rSkirt, rLouverCore, rUpperDome, rTopFlat,
    basePlateH, chassisH, hingeY, hingeZ, skirtH, louverH, upperDomeH, coverTopLocalY,
    totalH, previewOpen, rCage, cageTopY, hasGuardCage: hasGuardCage ? 1 : 0
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matShell = makeMat('mat_detector_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.44,
    metalness: 0.03,
    microTexture: true,
    microKind: 'panel_lines',
    aoMode: 'warm'
  });
  const matBase = makeMat('mat_detector_base', 'secondary_trim', {
    color: pal.base,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    aoMode: 'cool'
  });
  const matTrim = makeMat('mat_detector_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.08,
    aoMode: 'warm'
  });
  const matMetal = makeMat('mat_detector_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_detector_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matButton = makeMat('mat_detector_button', 'cloth_accent', {
    color: pal.button,
    roughness: 0.36,
    metalness: 0.04
  });
  const matPcb = makeMat('mat_detector_pcb', 'secondary_trim', {
    color: pal.pcb,
    roughness: 0.72,
    metalness: 0.08
  });
  const matBattery = makeMat('mat_detector_battery', 'cloth_accent', {
    color: pal.battery,
    roughness: 0.68,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_detector_glass', 'glass_clear', {
    color: '#A8E2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matLed = makeMat('mat_detector_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.commercial_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_detector_shell) matByName.mat_detector_shell.color.set(p.shell);
    if (matByName.mat_detector_base) matByName.mat_detector_base.color.set(p.base);
    if (matByName.mat_detector_trim) matByName.mat_detector_trim.color.set(p.trim);
    if (matByName.mat_detector_metal) matByName.mat_detector_metal.color.set(p.metal);
    if (matByName.mat_detector_brass) matByName.mat_detector_brass.color.set(p.brass);
    if (matByName.mat_detector_button) matByName.mat_detector_button.color.set(p.button);
    if (matByName.mat_detector_pcb) matByName.mat_detector_pcb.color.set(p.pcb);
    if (matByName.mat_detector_battery) matByName.mat_detector_battery.color.set(p.battery);
    if (matByName.mat_detector_led) {
      matByName.mat_detector_led.color.set(lHex);
      setDayEmissive(matByName.mat_detector_led, lHex, 0.28);
      setNightEmissive(matByName.mat_detector_led, lHex, 1.85);
    }
  });

  const segMain = lodSeg(32, 16);

  const mountPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.005 * S],
    [L.rBase, L.basePlateH * 0.72],
    [L.rBase * 0.95, L.basePlateH],
    [0, L.basePlateH]
  ], segMain);
  const mountPlate = markNamedPart(makeMesh('detector_mount_plate', mountPlateGeo, matBase));
  animGroup.add(mountPlate);
  mountPlateGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.basePlateH * 0.78, 0.036 * S, 0.006 * S, 1, smoothVal));
  const screwGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0],
    [0.010 * S, 0.004 * S],
    [0.006 * S, 0.008 * S],
    [0, 0.009 * S]
  ], 10);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const tab = makeMesh(`detector_mount_tab_${i + 1}`, tabGeo, matTrim);
    tab.position.set(cx * (L.rBase - 0.004 * S), L.basePlateH * 0.42, cz * (L.rBase - 0.004 * S));
    tab.rotation.y = -ang;
    animGroup.add(tab);

    const screw = makeMesh(`detector_mount_screw_${i + 1}`, screwGeo, matMetal);
    screw.position.set(cx * (L.rBase + 0.006 * S), L.basePlateH * 0.76, cz * (L.rBase + 0.006 * S));
    animGroup.add(screw);
  }
  tabGeo.dispose();
  screwGeo.dispose();

  const conduitGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.022 * S],
    [0.014 * S, 0.024 * S],
    [0.014 * S, 0.038 * S],
    [0.010 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 14);
  const conduitGland = markNamedPart(makeMesh('detector_conduit_gland', conduitGeo, matMetal));
  conduitGland.rotation.z = -Math.PI * 0.5;
  conduitGland.position.set(L.rBase - 0.014 * S, L.basePlateH + 0.016 * S, 0);
  animGroup.add(conduitGland);
  conduitGeo.dispose();

  const chassisRimGeo = makeLatheProfile([
    [0, L.basePlateH - 0.004 * S],
    [L.rChassis * 0.99, L.basePlateH - 0.004 * S],
    [L.rChassis, L.basePlateH + 0.006 * S],
    [L.rChassis, L.hingeY - 0.004 * S],
    [L.rChassis * 0.97, L.hingeY],
    [L.rInnerCav, L.hingeY],
    [L.rInnerCav, L.basePlateH + 0.008 * S],
    [0, L.basePlateH + 0.008 * S]
  ], segMain);
  const chassisRim = markNamedPart(makeMesh('detector_chassis_bay', chassisRimGeo, matShell));
  animGroup.add(chassisRim);
  chassisRimGeo.dispose();

  const cavFloorY = L.basePlateH + 0.008 * S;
  const pcbGeo = makeLatheProfile([
    [0, 0],
    [L.rInnerCav * 0.90, 0],
    [L.rInnerCav * 0.90, 0.008 * S],
    [0, 0.008 * S]
  ], 24);
  const pcbMesh = markNamedPart(makeMesh('detector_interior_pcb', pcbGeo, matPcb));
  pcbMesh.position.set(0, cavFloorY - 0.002 * S, 0);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const pcbTopY = cavFloorY + 0.006 * S;
  const batW = 0.056 * S;
  const batH = 0.026 * S;
  const batD = 0.092 * S;
  const batGeo = bakeConvexEdgeHighlight(makeRoundedBox(batW, batH, batD, 0.006 * S, 1, smoothVal));
  const batMesh = markNamedPart(makeMesh('detector_battery_cell', batGeo, matBattery));
  batMesh.position.set(-L.rInnerCav * 0.34, pcbTopY + batH * 0.5 - 0.002 * S, 0.006 * S);
  animGroup.add(batMesh);
  batGeo.dispose();

  const batCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(batW + 0.002 * S, batH + 0.002 * S, 0.024 * S, 0.005 * S, 1, smoothVal));
  const batCap = makeMesh('detector_battery_cap', batCapGeo, matBrass);
  batCap.position.set(-L.rInnerCav * 0.34, pcbTopY + batH * 0.5 - 0.002 * S, 0.006 * S + batD * 0.42);
  animGroup.add(batCap);
  batCapGeo.dispose();

  const termGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.012 * S, 8);
  for (const [tIdx, tx] of [[1, -0.012 * S], [2, 0.012 * S]]) {
    const term = makeMesh(`detector_battery_term_${tIdx}`, termGeo, matMetal);
    term.rotation.x = Math.PI * 0.5;
    term.position.set(-L.rInnerCav * 0.34 + tx, pcbTopY + batH * 0.5 - 0.002 * S, 0.006 * S + batD * 0.54);
    animGroup.add(term);
  }
  termGeo.dispose();

  const chamberGeo = makeLatheProfile([
    [0, 0],
    [L.rInnerCav * 0.28, 0],
    [L.rInnerCav * 0.28, 0.024 * S],
    [L.rInnerCav * 0.22, 0.028 * S],
    [0, 0.028 * S]
  ], 18);
  const chamberMesh = markNamedPart(makeMesh('detector_optical_chamber', chamberGeo, matBase));
  chamberMesh.position.set(L.rInnerCav * 0.28, pcbTopY - 0.002 * S, -L.rInnerCav * 0.22);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const piezoGeo = makeLatheProfile([
    [0, 0],
    [L.rInnerCav * 0.25, 0],
    [L.rInnerCav * 0.25, 0.010 * S],
    [L.rInnerCav * 0.21, 0.012 * S],
    [0, 0.012 * S]
  ], 18);
  const piezoMesh = markNamedPart(makeMesh('detector_piezo_buzzer', piezoGeo, matBrass));
  piezoMesh.position.set(L.rInnerCav * 0.30, pcbTopY - 0.002 * S, L.rInnerCav * 0.32);
  animGroup.add(piezoMesh);
  piezoGeo.dispose();

  const chipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.010 * S, 0.032 * S, 0.002 * S, 1, 2.8));
  const chipMesh = makeMesh('detector_pcb_ic', chipGeo, matBase);
  chipMesh.position.set(0.012 * S, pcbTopY + 0.003 * S, 0.002 * S);
  animGroup.add(chipMesh);
  chipGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.026 * S, 0.007 * S, 1, smoothVal));
  const hingeKnuckle = markNamedPart(makeMesh('detector_hinge_knuckle', hingeKnuckleGeo, matTrim));
  hingeKnuckle.position.set(0, L.hingeY - 0.004 * S, L.hingeZ - 0.004 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.074 * S, 8);
  const hingePin = makeMesh('detector_hinge_pin', hingePinGeo, matMetal);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, smoothVal));
  const latchTab = markNamedPart(makeMesh('detector_front_latch', latchGeo, matTrim));
  latchTab.position.set(0, L.hingeY - 0.008 * S, L.rChassis + 0.004 * S);
  animGroup.add(latchTab);
  latchGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: L.previewOpen
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.previewOpen * 1.42, 0, 0] });
  const coverCenterZ = -L.hingeZ;

  const skirtGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rSkirt * 0.96, -0.004 * S],
    [L.rSkirt, 0.004 * S],
    [L.rSkirt, L.skirtH * 0.78],
    [L.rSkirt * 0.96, L.skirtH],
    [0, L.skirtH]
  ], segMain);
  const skirtMesh = markNamedPart(makeMesh('detector_cover_skirt', skirtGeo, matShell));
  skirtMesh.position.set(0, 0, coverCenterZ);
  lidOffset.add(skirtMesh);
  skirtGeo.dispose();

  const louverCoreGeo = makeLatheProfile([
    [0, L.skirtH - 0.006 * S],
    [L.rLouverCore, L.skirtH - 0.006 * S],
    [L.rLouverCore, L.skirtH + L.louverH + 0.006 * S],
    [0, L.skirtH + L.louverH + 0.006 * S]
  ], segMain);
  const louverCore = markNamedPart(makeMesh('detector_louver_chamber', louverCoreGeo, matBase));
  louverCore.position.set(0, 0, coverCenterZ);
  lidOffset.add(louverCore);
  louverCoreGeo.dispose();

  const louverCount = 12;
  const finW = 0.016 * S;
  const finH = L.louverH + 0.014 * S;
  const finD = (L.rUpperDome - L.rLouverCore) + 0.022 * S;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(finW, finH, finD, 0.004 * S, 1, smoothVal));
  const rFinMid = (L.rLouverCore + L.rUpperDome) * 0.5;
  for (let i = 0; i < louverCount; i++) {
    const ang = (i / louverCount) * Math.PI * 2;
    const fin = makeMesh(`detector_louver_fin_${i + 1}`, finGeo, matShell);
    fin.position.set(
      Math.cos(ang) * rFinMid,
      L.skirtH + L.louverH * 0.5,
      coverCenterZ + Math.sin(ang) * rFinMid
    );
    fin.rotation.y = -ang + Math.PI * 0.5;
    lidOffset.add(fin);
  }
  finGeo.dispose();

  const upperDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rUpperDome * 0.96, 0],
    [L.rUpperDome, 0.006 * S],
    [L.rUpperDome * 0.985, L.upperDomeH * 0.58],
    [L.rTopFlat * 1.06, L.upperDomeH * 0.90],
    [L.rTopFlat, L.upperDomeH],
    [0, L.upperDomeH]
  ], segMain);
  const upperDome = markNamedPart(makeMesh('detector_upper_dome', upperDomeGeo, matShell));
  upperDome.position.set(0, L.skirtH + L.louverH - 0.002 * S, coverCenterZ);
  lidOffset.add(upperDome);
  upperDomeGeo.dispose();

  const domeTopY = L.skirtH + L.louverH + L.upperDomeH - 0.002 * S;

  const strobeRingGeo = new THREE.TorusGeometry(L.rTopFlat * 0.96, 0.0045 * S, 8, segMain);
  const strobeRing = markNamedPart(makeMesh('detector_status_ring', strobeRingGeo, matLed, false));
  strobeRing.rotation.x = Math.PI * 0.5;
  strobeRing.position.set(0, domeTopY - 0.003 * S, coverCenterZ);
  lidOffset.add(strobeRing);
  strobeRingGeo.dispose();

  const btnX = -L.rTopFlat * 0.44;
  const btnZ = coverCenterZ + L.rTopFlat * 0.60;
  const btnBezelGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.026 * S, -0.006 * S],
    [0.025 * S, 0.006 * S],
    [0.020 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 16);
  const btnBezel = markNamedPart(makeMesh('detector_test_bezel', btnBezelGeo, matTrim));
  btnBezel.position.set(btnX, domeTopY, btnZ);
  lidOffset.add(btnBezel);
  btnBezelGeo.dispose();

  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [0.019 * S, 0],
    [0.019 * S, 0.011 * S],
    [0.015 * S, 0.015 * S],
    [0, 0.016 * S]
  ], 16);
  const btnCap = markNamedPart(makeMesh('detector_test_button', btnCapGeo, matButton));
  btnCap.position.set(btnX, domeTopY + 0.002 * S, btnZ);
  lidOffset.add(btnCap);
  btnCapGeo.dispose();

  const ledX = L.rTopFlat * 0.46;
  const ledZ = coverCenterZ + L.rTopFlat * 0.58;
  const ledBezelGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.021 * S, -0.006 * S],
    [0.020 * S, 0.006 * S],
    [0.015 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 16);
  const ledBezel = markNamedPart(makeMesh('detector_led_bezel', ledBezelGeo, matMetal));
  ledBezel.position.set(ledX, domeTopY, ledZ);
  lidOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCoreGeo = new THREE.SphereGeometry(0.011 * S, 12, 8);
  const ledCore = markNamedPart(makeMesh('detector_led_core', ledCoreGeo, matLed, false));
  ledCore.position.set(ledX, domeTopY + 0.008 * S, ledZ);
  lidOffset.add(ledCore);
  ledCoreGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.015 * S, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const ledLens = makeMesh('detector_led_lens', ledLensGeo, matGlass, false);
  ledLens.position.set(ledX, domeTopY + 0.006 * S, ledZ);
  lidOffset.add(ledLens);
  ledLensGeo.dispose();

  const slotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.008 * S, 0.009 * S, 0.002 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const zOff = coverCenterZ - L.rTopFlat * (0.58 + i * 0.11);
    const slot = makeMesh(`detector_siren_grille_${i + 1}`, slotGeo, matBase);
    slot.position.set(0, domeTopY + 0.001 * S, zOff);
    slot.scale.set(1.0 - i * 0.16, 1, 1);
    lidOffset.add(slot);
  }
  slotGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_detector_label_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3A404A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 12, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D63B3B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 34, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D63B3B';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SMOKE', cx, cy - 58, w * 0.62);

    ctx2d.fillStyle = '#242933';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('ALARM', cx, cy - 8, w * 0.62);

    ctx2d.fillStyle = '#525964';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PHOTOELECTRIC', cx, cy + 46, w * 0.68);
    ctx2d.fillText('TEST WEEKLY', cx, cy + 82, w * 0.56);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.04 });

  const decalDiam = L.rTopFlat * 0.92;
  mountSurfaceDecal('detector_top_label', upperDome, matTopDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  if (hasGuardCage) {
    const archPtsX = [];
    const archPtsZ = [];
    const archSamples = 16;
    for (let i = 0; i <= archSamples; i++) {
      const t = i / archSamples;
      const theta = Math.PI * t;
      const radPos = Math.cos(theta) * L.rCage;
      const yPos = L.basePlateH * 0.45 + Math.sin(theta) * (L.cageTopY - L.basePlateH * 0.45);
      archPtsX.push([radPos, yPos, 0]);
      archPtsZ.push([0, yPos, radPos]);
    }
    const wireR = 0.0055 * S;
    const archGeoX = makeTaperedTube(archPtsX, wireR, { tubularSeg: 24, radialSeg: 8 });
    const archMeshX = markNamedPart(makeMesh('detector_guard_arch_x', archGeoX, matMetal));
    animGroup.add(archMeshX);
    archGeoX.dispose();

    const archGeoZ = makeTaperedTube(archPtsZ, wireR, { tubularSeg: 24, radialSeg: 8 });
    const archMeshZ = markNamedPart(makeMesh('detector_guard_arch_z', archGeoZ, matMetal));
    animGroup.add(archMeshZ);
    archGeoZ.dispose();

    const ringSpecs = [
      [1, L.rCage * 0.96, L.basePlateH + (L.cageTopY - L.basePlateH) * 0.34],
      [2, L.rCage * 0.72, L.basePlateH + (L.cageTopY - L.basePlateH) * 0.72]
    ];
    for (const [rIdx, rRing, yRing] of ringSpecs) {
      const ringGeo = new THREE.TorusGeometry(rRing, wireR * 0.92, 8, segMain);
      const ringMesh = makeMesh(`detector_guard_ring_${rIdx}`, ringGeo, matMetal);
      ringMesh.rotation.x = Math.PI * 0.5;
      ringMesh.position.set(0, yRing, 0);
      animGroup.add(ringMesh);
      ringGeo.dispose();
    }

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.028 * S, 0.004 * S, 1, smoothVal));
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI * 0.5;
      const clip = makeMesh(`detector_guard_clip_${i + 1}`, clipGeo, matTrim);
      clip.position.set(Math.cos(ang) * (L.rCage - 0.006 * S), L.basePlateH * 0.55, Math.sin(ang) * (L.rCage - 0.006 * S));
      clip.rotation.y = -ang;
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, pcbTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, domeTopY + 0.006 * S, coverCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rBase + 0.026 * S, L.basePlateH + 0.016 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_detector_body',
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