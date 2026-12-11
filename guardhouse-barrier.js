// Asset: guardhouse_barrier | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'guardhouse_barrier',
  name: 'Guardhouse Barrier',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_barrier', 'access_trigger', 'customizable_colorway'],
  sceneTags: ['guardhouse', 'barrier', 'boom_gate', 'checkpoint', 'security', 'trigger', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top roof accessory pad on the barrier housing for cameras, sirens, or status signifiers',
    slot_1: 'Side intercom mount on the housing cabinet for badge readers or keypad props',
    interior_socket: 'Center of the roadway lane beneath the boom arm for ground trigger zones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_amber',
      options: ['safety_amber', 'civic_cobalt', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boomLength: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 1.8,
      max: 3.4,
      step: 0.2
    },
    hasSkirtAndFork: {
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
      label: 'Safety Amber Checkpoint',
      values: { colorway: 'safety_amber', accentColor: '', boomLength: 2.6, hasSkirtAndFork: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Civic Gate',
      values: { colorway: 'civic_cobalt', accentColor: '', boomLength: 1.8, hasSkirtAndFork: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Tactical Checkpoint',
      values: { colorway: 'tactical_olive', accentColor: '', boomLength: 3.4, hasSkirtAndFork: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Lockdown',
      values: { colorway: 'safety_amber', accentColor: '#FF3B30', boomLength: 2.8, hasSkirtAndFork: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Express Lane',
      values: { colorway: 'civic_cobalt', accentColor: '#00E5FF', boomLength: 2.4, hasSkirtAndFork: false, openAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'security_guard_booth',
    'retractable_road_bollard',
    'checkpoint_keycard_kiosk',
    'traffic_warning_cone_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_amber', 'civic_cobalt', 'tactical_olive'], 'safety_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boomLength = clamp(options.boomLength, 1.8, 3.4, 2.6);
  const hasSkirtAndFork = options.hasSkirtAndFork !== undefined ? Boolean(options.hasSkirtAndFork) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boomLength, hasSkirtAndFork, openAmount, nightMode, scale: scaleVal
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
    safety_amber:   { cabinet: '#E89B1E', dark: '#2E343E', steel: '#B8C4D0', boom: '#F5F7FA', stripe: '#D92D20', beacon: '#FF9E2C', led: '#FF3B30' },
    civic_cobalt:   { cabinet: '#2F6FD6', dark: '#2B323D', steel: '#C2CDD8', boom: '#F4F7FB', stripe: '#E03E36', beacon: '#00E5FF', led: '#FF5252' },
    tactical_olive: { cabinet: '#4E6346', dark: '#2A2F2B', steel: '#9AA49C', boom: '#E8DFC8', stripe: '#D97706', beacon: '#FF9E2C', led: '#FF6B2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_amber;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const plinthH = 0.085 * S;
  const cabW = 0.46 * S;
  const cabH = 1.08 * S;
  const cabD = 0.42 * S;
  const plinthW = cabW + 0.14 * S;
  const plinthD = cabD + 0.14 * S;
  const capH = 0.075 * S;
  const boomLen = boomLength * S;
  const boomH = 0.105 * S;
  const boomD = 0.052 * S;
  const cabX = -boomLen * 0.44;
  const pivotX = cabX + cabW * 0.06;
  const pivotY = plinthH + cabH * 0.78;
  const pivotZ = cabD * 0.5 + 0.092 * S;
  const counterLen = 0.34 * S;
  const forkX = cabX + boomLen - 0.16 * S;
  const openRad = openAmount * (84 * Math.PI / 180);

  const L = strictLayout({
    S, smooth, plinthH, cabW, cabH, cabD, plinthW, plinthD, capH,
    boomLen, boomH, boomD, cabX, pivotX, pivotY, pivotZ,
    counterLen, forkX, openRad, hasSkirtAndFork
  });

  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: '#7A828E', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matCabinet = makeMat('mat_barrier_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.28,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDark = makeMat('mat_barrier_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBoom = makeMat('mat_barrier_boom', 'primary_surface', {
    color: pal.boom, roughness: 0.40, metalness: 0.10, hdrMetalness: 0.24
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBeaconGlass = makeMat('mat_barrier_beacon_glass', 'glass_clear', {
    color: beaconHex, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_barrier_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_barrier_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_amber;
    const bHex = rHex(applied.accentColor, p.beacon);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_barrier_cabinet) matByName.mat_barrier_cabinet.color.set(p.cabinet);
    if (matByName.mat_barrier_dark) matByName.mat_barrier_dark.color.set(p.dark);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_boom) matByName.mat_barrier_boom.color.set(p.boom);
    if (matByName.mat_barrier_beacon_glass) matByName.mat_barrier_beacon_glass.color.set(bHex);
    if (matByName.mat_barrier_beacon_core) {
      matByName.mat_barrier_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_beacon_core, bHex, 0.24);
      setNightEmissive(matByName.mat_barrier_beacon_core, bHex, 1.65);
    }
    if (matByName.mat_barrier_led) {
      matByName.mat_barrier_led.color.set(lHex);
      setDayEmissive(matByName.mat_barrier_led, lHex, 0.18);
      setNightEmissive(matByName.mat_barrier_led, lHex, 1.45);
    }
  });

  // 1. Concrete Plinth, Steel Baseplate & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('barrier_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(L.cabX, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plateH = 0.022 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, plateH, L.cabD + 0.06 * S, 0.008 * S, 1, 2.8));
  const plateMesh = makeMesh('barrier_baseplate', plateGeo, matDark);
  plateMesh.position.set(L.cabX, L.plinthH + plateH * 0.35, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const rBolt = 0.014 * S;
  const boltGeo = makeLatheProfile([
    [0, 0], [rBolt * 1.35, 0], [rBolt * 1.35, 0.010 * S],
    [rBolt * 0.85, 0.010 * S], [rBolt * 0.85, 0.026 * S], [0, 0.026 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(L.cabX + sx * (L.cabW * 0.5 + 0.004 * S), L.plinthH + plateH * 0.72, sz * (L.cabD * 0.5 + 0.004 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Motorized Housing Cabinet & Overhanging Cap
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.028 * S, 2, L.smooth, 0.95));
  const cabMesh = markNamedPart(makeMesh('barrier_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(L.cabX, L.plinthH + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.056 * S, L.capH, L.cabD + 0.056 * S, 0.022 * S, 2, L.smooth, 0.92));
  const capMesh = markNamedPart(makeMesh('barrier_roof_cap', capGeo, matDark));
  capMesh.position.set(L.cabX, L.plinthH + L.cabH + L.capH * 0.42, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Front Recessed Telemetry & Access Control Panel (+Z)
  const ctrlW = L.cabW * 0.74;
  const ctrlH = L.cabH * 0.40;
  const ctrlD = 0.044 * S;
  const ctrlPanelGeo = makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.026 * S, 0.020 * S, 0.008 * S, { face: '+z' });
  const ctrlPanel = markNamedPart(makeMesh('barrier_control_panel', ctrlPanelGeo, matDark));
  ctrlPanel.position.set(L.cabX, L.plinthH + L.cabH * 0.34, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(ctrlPanel);
  ctrlPanelGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_barrier_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1726';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#22C55E';
    ctx2d.fillRect(24, 28, w - 48, 36);
    ctx2d.fillStyle = '#06120B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHECKPOINT 01', w * 0.5, 46, w - 64);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SCAN BADGE', w * 0.5, h * 0.56, w - 52);
    ctx2d.fillStyle = '#F59E0B';
    ctx2d.fillRect(36, h - 54, w - 72, 22);
    ctx2d.fillStyle = '#111827';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('AUTO-GATE ACTIVE', w * 0.5, h - 43, w - 84);
  }, {
    width: 256, height: 192, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.16,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('barrier_screen_decal', ctrlPanel, matScreenDecal, [ctrlW * 0.78, ctrlH * 0.56], {
    face: '+z', insideRecess: true, recessDepth: 0.018 * S, offsetUV: [0, 0.03 * S], surfaceOffset: 0.004 * S, parent: animGroup
  });

  const rBtn = 0.016 * S;
  const btnGeo = makeLatheProfile([[0, 0], [rBtn, 0], [rBtn, 0.016 * S], [rBtn * 0.78, 0.022 * S], [0, 0.022 * S]], 10);
  for (const [bIdx, bx] of [[-1, -0.055 * S], [1, 0.055 * S]]) {
    const btn = makeMesh(`panel_indicator_${bIdx < 0 ? 'l' : 'r'}`, btnGeo, bIdx < 0 ? matLed : matSteel, false);
    btn.rotation.x = Math.PI * 0.5;
    btn.position.set(L.cabX + bx, L.plinthH + L.cabH * 0.21, L.cabD * 0.5 + 0.012 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Rear Service Hatch, Ventilation Louvers & Power Conduit (-Z Back-3/4 Polish)
  const hatchW = L.cabW * 0.72;
  const hatchH = L.cabH * 0.58;
  const hatchGeo = makeRecessedPanel(hatchW, hatchH, 0.036 * S, 0.024 * S, 0.016 * S, 0.008 * S, { face: '-z' });
  const hatchMesh = markNamedPart(makeMesh('barrier_rear_hatch', hatchGeo, matDark));
  hatchMesh.position.set(L.cabX, L.plinthH + L.cabH * 0.48, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const louverGeo = makeRoundedBox(hatchW * 0.68, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rear_louver_${i + 1}`, louverGeo, matSteel);
    slat.position.set(L.cabX, L.plinthH + L.cabH * 0.62 - i * 0.045 * S, -L.cabD * 0.5 - 0.012 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.026 * S, 0.006 * S, 1, 2.6);
  const rearHandle = makeMesh('rear_hatch_handle', handleBarGeo, matSteel);
  rearHandle.position.set(L.cabX - hatchW * 0.28, L.plinthH + L.cabH * 0.34, -L.cabD * 0.5 - 0.022 * S);
  animGroup.add(rearHandle);
  handleBarGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.cabX + L.cabW * 0.24, L.plinthH + 0.18 * S, -L.cabD * 0.5 + 0.02 * S],
    [L.cabX + L.cabW * 0.24, L.plinthH + 0.16 * S, -L.cabD * 0.5 - 0.075 * S],
    [L.cabX + L.cabW * 0.24, L.plinthH + 0.06 * S, -L.cabD * 0.5 - 0.085 * S],
    [L.cabX + L.cabW * 0.24, 0.01 * S, -L.cabD * 0.5 - 0.065 * S]
  ], 0.018 * S, 14, 8);
  const conduitMesh = makeMesh('rear_power_conduit', conduitGeo, matDark);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // Asymmetric Side RFID / Intercom Pod (-X face of cabinet)
  const podMountGeo = makeRoundedBox(0.09 * S, 0.16 * S, 0.13 * S, 0.014 * S, 2, 2.4);
  const podMount = markNamedPart(makeMesh('side_intercom_pod', podMountGeo, matDark));
  podMount.position.set(L.cabX - L.cabW * 0.5 - 0.032 * S, L.plinthH + L.cabH * 0.56, 0.03 * S);
  animGroup.add(podMount);
  podMountGeo.dispose();

  const sideVentGeo = makeRecessedPanel(0.034 * S, 0.22 * S, 0.24 * S, 0.022 * S, 0.016 * S, 0.006 * S, { face: '-x' });
  const sideVent = makeMesh('side_intake_vent', sideVentGeo, matSteel);
  sideVent.position.set(L.cabX - L.cabW * 0.5 - 0.004 * S, L.plinthH + L.cabH * 0.26, -0.02 * S);
  animGroup.add(sideVent);
  sideVentGeo.dispose();

  // 3. Top Rotary Warning Beacon with Wire Cage (+Y Top-Down Detail)
  const roofTopY = L.plinthH + L.cabH + L.capH * 0.88;
  const beaconX = L.cabX - L.cabW * 0.14;
  const rBeaconBase = 0.072 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [rBeaconBase * 1.15, 0], [rBeaconBase * 1.10, 0.026 * S],
    [rBeaconBase * 0.92, 0.034 * S], [rBeaconBase * 0.92, 0.064 * S], [0, 0.064 * S]
  ], 14);
  const beaconBase = markNamedPart(makeMesh('beacon_base', beaconBaseGeo, matDark));
  beaconBase.position.set(beaconX, roofTopY - 0.01 * S, 0);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 1)));
  const beaconCore = makeMesh('beacon_bulb_core', beaconCoreGeo, matBeaconCore, false);
  beaconCore.position.set(beaconX, roofTopY + 0.095 * S, 0);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const rDome = 0.062 * S;
  const domeGeo = makeLatheProfile([
    [0, 0], [rDome, 0], [rDome, 0.075 * S], [rDome * 0.90, 0.115 * S],
    [rDome * 0.58, 0.142 * S], [0, 0.150 * S]
  ], 16);
  const beaconDome = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matBeaconGlass, false));
  beaconDome.position.set(beaconX, roofTopY + 0.048 * S, 0);
  animGroup.add(beaconDome);
  domeGeo.dispose();

  for (const ang of [0, Math.PI * 0.5]) {
    const cagePts = [];
    for (let k = 0; k <= 8; k++) {
      const a = (k / 8) * Math.PI;
      const rx = Math.cos(a) * (rDome + 0.014 * S);
      const ry = Math.sin(a) * (0.162 * S);
      cagePts.push([
        beaconX + rx * Math.cos(ang),
        roofTopY + 0.042 * S + ry,
        rx * Math.sin(ang)
      ]);
    }
    const cageGeo = makeTaperedTube(cagePts, 0.006 * S, 12, 6);
    animGroup.add(makeMesh(`beacon_guard_${ang === 0 ? 'a' : 'b'}`, cageGeo, matSteel));
    cageGeo.dispose();
  }

  // 4. Drive Axle Boss & Articulated Boom Arm (lever_pivot -> lever_open_offset)
  const rShaft = 0.062 * S;
  const shaftGeo = makeLatheProfile([
    [0, 0], [rShaft * 1.45, 0], [rShaft * 1.45, 0.028 * S],
    [rShaft, 0.036 * S], [rShaft, 0.115 * S], [0, 0.115 * S]
  ], 14);
  const driveShaft = markNamedPart(makeMesh('barrier_drive_hub', shaftGeo, matDark));
  driveShaft.rotation.x = Math.PI * 0.5;
  driveShaft.position.set(L.pivotX, L.pivotY, L.cabD * 0.5 - 0.022 * S);
  animGroup.add(driveShaft);
  shaftGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.pivotX, L.pivotY, L.pivotZ], {
    role: 'barrier_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 88] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, L.openRad] });

  // Hub Clamp Bracket & Bolts
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.175 * S, L.boomD + 0.044 * S, 0.016 * S, 2, 2.6));
  const clampMesh = markNamedPart(makeMesh('boom_clamp_housing', clampGeo, matDark));
  clampMesh.position.set(0.03 * S, 0, 0);
  leverOffset.add(clampMesh);
  clampGeo.dispose();

  const rClampBolt = 0.012 * S;
  const cBoltGeo = makeLatheProfile([[0, 0], [rClampBolt, 0], [rClampBolt, 0.016 * S], [0, 0.016 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cb = makeMesh(`clamp_bolt_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, cBoltGeo, matSteel);
      cb.rotation.x = Math.PI * 0.5;
      cb.position.set(0.03 * S + sx * 0.072 * S, sy * 0.048 * S, (L.boomD + 0.044 * S) * 0.5 - 0.002 * S);
      leverOffset.add(cb);
    }
  }
  cBoltGeo.dispose();

  // Counterweight Arm & Heavy Cast Weight (-X side of pivot)
  const cwBarGeo = makeRoundedBox(L.counterLen, 0.068 * S, 0.046 * S, 0.010 * S, 1, 2.5);
  const cwBar = makeMesh('boom_counterweight_arm', cwBarGeo, matSteel);
  cwBar.position.set(-L.counterLen * 0.48, 0, 0);
  leverOffset.add(cwBar);
  cwBarGeo.dispose();

  const cwBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.165 * S, 0.115 * S, 0.018 * S, 2, 2.5));
  const cwBlock = markNamedPart(makeMesh('boom_counterweight_block', cwBlockGeo, matDark));
  cwBlock.position.set(-L.counterLen + 0.02 * S, 0, 0);
  leverOffset.add(cwBlock);
  cwBlockGeo.dispose();

  // Main Boom Arm Beam (+X side of pivot)
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boomLen, L.boomH, L.boomD, 0.014 * S, 2, L.smooth));
  const armMesh = markNamedPart(makeMesh('barrier_boom_arm', armGeo, matBoom));
  armMesh.position.set(L.boomLen * 0.5, 0, 0);
  leverOffset.add(armMesh);
  armGeo.dispose();

  const bumperGeo = makeRoundedBox(L.boomLen - 0.12 * S, 0.026 * S, L.boomD * 0.72, 0.008 * S, 1, 2.4);
  const bumperMesh = makeMesh('boom_rubber_bumper', bumperGeo, matRubber);
  bumperMesh.position.set(L.boomLen * 0.5 + 0.04 * S, -L.boomH * 0.5 - 0.005 * S, 0);
  leverOffset.add(bumperMesh);
  bumperGeo.dispose();

  const tipCapGeo = makeRoundedBox(0.048 * S, L.boomH + 0.012 * S, L.boomD + 0.012 * S, 0.012 * S, 2, 2.4);
  const tipCap = makeMesh('boom_tip_cap', tipCapGeo, matRubber);
  tipCap.position.set(L.boomLen + 0.008 * S, 0, 0);
  leverOffset.add(tipCap);
  tipCapGeo.dispose();

  // Diagonal Hazard Chevron Decals on Both Front (+Z) and Back (-Z) of Boom
  const matStripeDecal = makeCanvasDecal('mat_boom_chevrons', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.boom;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    const stripeW = 46;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 512, height: 64, transparent: false, roughness: 0.30, metalness: 0.06 });

  mountSurfaceDecal('boom_chevrons_front', armMesh, matStripeDecal, [L.boomLen * 0.86, L.boomH * 0.78], {
    face: '+z', offsetUV: [0.06 * S, 0], surfaceOffset: 0.004 * S, parent: leverOffset
  });
  mountSurfaceDecal('boom_chevrons_rear', armMesh, matStripeDecal, [L.boomLen * 0.86, L.boomH * 0.78], {
    face: '-z', offsetUV: [-0.06 * S, 0], surfaceOffset: 0.004 * S, parent: leverOffset
  });

  // Localized Boom Safety LED Pods
  const ledPodGeo = makeRoundedBox(0.075 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const lx = L.boomLen * (0.24 + li * 0.21);
    const pod = makeMesh(`boom_led_pod_${li + 1}`, ledPodGeo, matLed, false);
    pod.position.set(lx, 0, L.boomD * 0.5 + 0.004 * S);
    leverOffset.add(pod);
  }
  ledPodGeo.dispose();

  // Octagonal STOP Sign Mounted Mid-Boom
  const signR = 0.165 * S;
  const octPts = [];
  for (let k = 0; k < 8; k++) {
    const a = (k + 0.5) * (Math.PI / 4);
    octPts.push([Math.cos(a) * signR, Math.sin(a) * signR]);
  }
  const signX = L.boomLen * 0.46;
  const signGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  const signMesh = markNamedPart(makeMesh('boom_stop_sign', signGeo, matSteel));
  signMesh.position.set(signX, 0, L.boomD * 0.5 + 0.016 * S);
  leverOffset.add(signMesh);
  signGeo.dispose();

  const matStopDecal = makeCanvasDecal('mat_stop_sign_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#D92D20';
    ctx2d.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = (k + 0.5) * (Math.PI / 4);
      const px = w * 0.5 + Math.cos(a) * (w * 0.46);
      const py = h * 0.5 + Math.sin(a) * (h * 0.46);
      if (k === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STOP', w * 0.5, h * 0.52, w * 0.72);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.08 });
  mountSurfaceDecal('boom_stop_decal', signMesh, matStopDecal, [signR * 1.82, signR * 1.82], {
    face: '+z', surfaceOffset: 0.004 * S, parent: leverOffset
  });

  // 5. Optional Folding Security Skirt & Far-End Catch Fork Post (Structure Knob)
  let forkGroup = null;
  if (L.hasSkirtAndFork) {
    const skirtDrop = (0.42 - openAmount * 0.34) * S;
    const skirtSpan = L.boomLen * 0.74;
    const skirtStartX = 0.28 * S;
    const picketCount = Math.max(4, Math.round(boomLength * 2.2));
    const picketGeo = makeRoundedBox(0.018 * S, skirtDrop, 0.014 * S, 0.004 * S, 1, 2.2);

    for (let p = 0; p < picketCount; p++) {
      const px = skirtStartX + (p / (picketCount - 1)) * skirtSpan;
      const picket = makeMesh(`boom_skirt_picket_${p + 1}`, picketGeo, matSteel);
      picket.position.set(px, -L.boomH * 0.5 - skirtDrop * 0.5, 0);
      leverOffset.add(picket);
    }
    picketGeo.dispose();

    const tieBarGeo = makeRoundedBox(skirtSpan + 0.04 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.4);
    const tieBar = markNamedPart(makeMesh('boom_skirt_tiebar', tieBarGeo, matDark));
    tieBar.position.set(skirtStartX + skirtSpan * 0.5, -L.boomH * 0.5 - skirtDrop, 0);
    leverOffset.add(tieBar);
    tieBarGeo.dispose();

    // Far-End Catch Fork Support Post
    forkGroup = markNamedPart(new THREE.Group());
    forkGroup.name = 'catch_fork_assembly';
    animGroup.add(forkGroup);

    const forkPadH = 0.06 * S;
    const forkPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, forkPadH, 0.24 * S, 0.012 * S, 1, 2.6));
    const forkPad = makeMesh('fork_concrete_pad', forkPadGeo, matConcrete);
    forkPad.position.set(L.forkX, forkPadH * 0.5, L.pivotZ);
    forkGroup.add(forkPad);
    forkPadGeo.dispose();

    const forkColH = L.pivotY - L.boomH * 0.5 - forkPadH - 0.022 * S;
    const forkColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, forkColH, 0.088 * S, 0.014 * S, 2, 2.5, 0.90));
    const forkCol = markNamedPart(makeMesh('fork_support_column', forkColGeo, matCabinet));
    forkCol.position.set(L.forkX, forkPadH + forkColH * 0.5, L.pivotZ);
    forkGroup.add(forkCol);
    forkColGeo.dispose();

    const cradleY = L.pivotY - L.boomH * 0.5 - 0.026 * S;
    const cradleBaseGeo = makeRoundedBox(0.115 * S, 0.026 * S, L.boomD + 0.056 * S, 0.006 * S, 1, 2.4);
    const cradleBase = makeMesh('fork_cradle_base', cradleBaseGeo, matDark);
    cradleBase.position.set(L.forkX, cradleY, L.pivotZ);
    forkGroup.add(cradleBase);
    cradleBaseGeo.dispose();

    const tineH = L.boomH * 0.82;
    const tineGeo = makeRoundedBox(0.095 * S, tineH, 0.018 * S, 0.005 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
      const tine = makeMesh(`fork_cradle_tine_${sz > 0 ? 'f' : 'b'}`, tineGeo, matRubber);
      tine.position.set(L.forkX, cradleY + tineH * 0.5, L.pivotZ + sz * (L.boomD * 0.5 + 0.018 * S));
      forkGroup.add(tine);
    }
    tineGeo.dispose();

    makeStrutBetween(
      'fork_brace_strut',
      [L.forkX - 0.03 * S, forkPadH + 0.02 * S, L.pivotZ - 0.06 * S],
      [L.forkX - 0.03 * S, forkPadH + forkColH * 0.42, L.pivotZ - 0.01 * S],
      0.012 * S, matDark, { embed: 0.012 * S, parent: forkGroup }
    );
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.cabX + L.cabW * 0.16, roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.cabX - L.cabW * 0.5 - 0.078 * S, L.plinthH + L.cabH * 0.56, 0.03 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.cabX + L.boomLen * 0.5, 0.02 * S, L.pivotZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, cabMesh, capMesh, beaconDome], {
    name: 'col_barrier_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([armMesh, cwBlock, signMesh], {
    name: 'col_barrier_boom',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
  });
  if (forkGroup) {
    addAutoCollider(forkGroup, {
      name: 'col_barrier_catch_fork',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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