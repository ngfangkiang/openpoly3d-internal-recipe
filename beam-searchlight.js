// Asset: beam_searchlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Articulated industrial/harbor searchlight with 360-deg yaw yoke, pitching optical drum, and volumetric beam cone.
// 4-view hero detailing: front Fresnel lens & guard, side trunnion handwheels, rear focus housing & chimney, base meter box.

export const meta = {
  id: 'beam_searchlight',
  name: 'Beam Searchlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'rotary_aim', 'customizable_colorway'],
  sceneTags: ['searchlight', 'spotlight', 'lamp', 'lighting', 'harbor', 'industrial', 'beam'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front optical aperture of the pitching searchlight drum for volumetric beam or flare VFX',
    slot_1: 'Top surface of the lower pedestal control box for placing a small tool or status beacon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_olive',
      options: ['industrial_olive', 'harbor_brass', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasProtectiveGrille: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    beamTiltDeg: {
      type: 'number',
      group: 'state',
      default: 22,
      min: 0,
      max: 55,
      step: 5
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Industrial Olive Searchlight',
      values: { colorway: 'industrial_olive', accentColor: '', drumDiameter: 0.86, hasProtectiveGrille: true, beamTiltDeg: 22, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Spotter',
      values: { colorway: 'tactical_slate', accentColor: '', drumDiameter: 0.68, hasProtectiveGrille: false, beamTiltDeg: 10, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Harbor Beacon',
      values: { colorway: 'harbor_brass', accentColor: '', drumDiameter: 1.08, hasProtectiveGrille: true, beamTiltDeg: 35, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Sky Beam',
      values: { colorway: 'industrial_olive', accentColor: '#00E5FF', drumDiameter: 0.90, hasProtectiveGrille: true, beamTiltDeg: 30, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Lens Brass Floodlight',
      values: { colorway: 'harbor_brass', accentColor: '#FF9E2C', drumDiameter: 0.96, hasProtectiveGrille: false, beamTiltDeg: 15, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'harbor_signal_lantern',
    'industrial_floodlight_tower',
    'portable_generator_unit',
    'control_switchboard_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeVfxAlphaGradient,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_olive', 'harbor_brass', 'tactical_slate'], 'industrial_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumDiameter = clamp(options.drumDiameter, 0.68, 1.08, 0.86);
  const hasProtectiveGrille = options.hasProtectiveGrille !== undefined ? Boolean(options.hasProtectiveGrille) : true;
  const beamTiltDeg = clamp(options.beamTiltDeg, 0, 55, 22);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumDiameter, hasProtectiveGrille, beamTiltDeg, nightMode, scale: scaleVal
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
    industrial_olive: {
      body: '#4F6249',
      steel: '#3A414A',
      brass: '#D4A24C',
      base: '#2B3038',
      beam: '#FFF2C6',
      pilot: '#FF9E2C'
    },
    harbor_brass: {
      body: '#2C4A63',
      steel: '#333B46',
      brass: '#E2B456',
      base: '#262B33',
      beam: '#FFE8A8',
      pilot: '#FF6B4A'
    },
    tactical_slate: {
      body: '#525B68',
      steel: '#2E343D',
      brass: '#B8C4D0',
      base: '#23272E',
      beam: '#D6F5FF',
      pilot: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_olive;
  const beamHex = resolveHex(accentColor, pal.beam);
  const pilotHex = resolveHex(accentColor, pal.pilot);

  const S = scaleVal;
  const rDrum = (drumDiameter * 0.5) * S;
  const drumLen = drumDiameter * 0.86 * S;
  const rPlinth = 0.56 * S;
  const plinthH = 0.16 * S;
  const colH = 0.62 * S;
  const turntableY = plinthH + colH;
  const yokeHalfW = rDrum + 0.105 * S;
  const trunnionLocalY = rDrum + 0.24 * S;
  const drumFrontZ = drumLen * 0.48;
  const drumRearZ = -drumLen * 0.52;
  const beamLen = 1.05 * S;
  const beamTiltRad = (beamTiltDeg * Math.PI) / 180;

  const L = strictLayout({
    S,
    rDrum,
    drumLen,
    rPlinth,
    plinthH,
    colH,
    turntableY,
    yokeHalfW,
    trunnionLocalY,
    drumFrontZ,
    drumRearZ,
    beamLen,
    beamTiltRad,
    rColumn: 0.20 * S,
    rLens: rDrum * 0.88,
    rWheel: 0.135 * S,
    rBeamNear: rDrum * 0.84,
    rBeamFar: rDrum * 1.48,
    boxX: -0.44 * S,
    boxY: plinthH + 0.18 * S,
    boxZ: 0.06 * S,
    boxW: 0.24 * S,
    boxH: 0.36 * S,
    boxD: 0.26 * S
  });

  const matBase = makeMat('mat_sl_base', 'stone_mineral', {
    color: pal.base,
    roughness: 0.88,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_sl_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.18,
    hdrMetalness: 0.36,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_sl_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_sl_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matReflector = makeMat('mat_sl_reflector', 'metal_hardware', {
    color: '#EEF4FA',
    roughness: 0.16,
    metalness: 0.58,
    hdrMetalness: 0.94,
    emissive: beamHex,
    emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: beamHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: beamHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_sl_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer'
  });
  const matArcCore = makeMat('mat_sl_arc_core', 'emissive_core', {
    color: beamHex,
    roughness: 0.12,
    metalness: 0.06,
    emissive: beamHex,
    emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: beamHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: beamHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matPilot = makeMat('mat_sl_pilot', 'emissive_core', {
    color: pilotHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pilotHex,
    emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: pilotHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: pilotHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const beamAlphaTex = makeVfxAlphaGradient('vertical_fade', {
    size: 128,
    wrap: 'clamp',
    colorRamp: ['#FFFFFF', beamHex, beamHex, '#101820']
  });
  const matBeam = makeMat('mat_sl_beam_cone', 'emissive_core', {
    color: beamHex,
    map: beamAlphaTex,
    roughness: 0.18,
    metalness: 0.0,
    transparent: true,
    opacity: nightMode ? 0.38 : 0.14,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: beamHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: beamHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: beamHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true,
    renderOrder: 6
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_olive;
    const bHex = rHex(applied.accentColor, p.beam);
    const pHex = rHex(applied.accentColor, p.pilot);
    const isNight = Boolean(applied.nightMode);

    if (matByName.mat_sl_base) matByName.mat_sl_base.color.set(p.base);
    if (matByName.mat_sl_body) matByName.mat_sl_body.color.set(p.body);
    if (matByName.mat_sl_steel) matByName.mat_sl_steel.color.set(p.steel);
    if (matByName.mat_sl_brass) matByName.mat_sl_brass.color.set(p.brass);

    if (matByName.mat_sl_reflector) {
      setDayEmissive(matByName.mat_sl_reflector, bHex, 0.14);
      setNightEmissive(matByName.mat_sl_reflector, bHex, 0.85);
    }
    if (matByName.mat_sl_arc_core) {
      matByName.mat_sl_arc_core.color.set(bHex);
      setDayEmissive(matByName.mat_sl_arc_core, bHex, 0.35);
      setNightEmissive(matByName.mat_sl_arc_core, bHex, 1.85);
    }
    if (matByName.mat_sl_pilot) {
      matByName.mat_sl_pilot.color.set(pHex);
      setDayEmissive(matByName.mat_sl_pilot, pHex, 0.25);
      setNightEmissive(matByName.mat_sl_pilot, pHex, 1.45);
    }
    if (matByName.mat_sl_beam_cone) {
      matByName.mat_sl_beam_cone.color.set(bHex);
      matByName.mat_sl_beam_cone.opacity = isNight ? 0.38 : 0.14;
      setDayEmissive(matByName.mat_sl_beam_cone, bHex, 0.32);
      setNightEmissive(matByName.mat_sl_beam_cone, bHex, 1.45);
    }
  });

  // ---- 1. Pedestal Plinth, Outrigger Feet & Slip-Ring Column ----
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.45],
    [L.rPlinth * 0.90, L.plinthH * 0.65],
    [L.rPlinth * 0.86, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('sl_pedestal_plinth', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.065 * S, 0.22 * S, 0.016 * S, 2, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.036 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const fx = Math.cos(ang) * (L.rPlinth + 0.06 * S);
    const fz = Math.sin(ang) * (L.rPlinth + 0.06 * S);
    const pad = makeMesh(`sl_outrigger_foot_${i + 1}`, footPadGeo, matSteel);
    pad.position.set(fx, 0.0325 * S, fz);
    pad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pad);

    const bolt = makeMesh(`sl_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(fx, 0.078 * S, fz);
    animGroup.add(bolt);

    const strut = makeStrutBetween(
      `sl_outrigger_brace_${i + 1}`,
      [fx * 0.86, 0.055 * S, fz * 0.86],
      [Math.cos(ang) * (L.rColumn * 0.95), L.plinthH + 0.22 * S, Math.sin(ang) * (L.rColumn * 0.95)],
      [0.034 * S, 0.028 * S],
      matSteel,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    strut.name = `sl_outrigger_brace_${i + 1}`;
  }
  footPadGeo.dispose();
  boltGeo.dispose();

  const columnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.02 * S],
    [L.rColumn * 1.28, L.plinthH - 0.02 * S],
    [L.rColumn * 1.24, L.plinthH + 0.09 * S],
    [L.rColumn * 1.02, L.plinthH + 0.14 * S],
    [L.rColumn * 0.92, L.turntableY - 0.12 * S],
    [L.rColumn * 1.18, L.turntableY - 0.06 * S],
    [L.rColumn * 1.22, L.turntableY + 0.01 * S],
    [0, L.turntableY + 0.01 * S]
  ], 16));
  const columnMesh = markNamedPart(makeMesh('sl_pedestal_column', columnGeo, matBody));
  animGroup.add(columnMesh);
  columnGeo.dispose();

  const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(18, L.rColumn * 1.32, L.rColumn * 1.18, 0.45),
    0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const slewGear = markNamedPart(makeMesh('sl_slew_ring_gear', slewGearGeo, matBrass));
  slewGear.position.set(0, L.turntableY - 0.03 * S, 0);
  animGroup.add(slewGear);
  slewGearGeo.dispose();

  // ---- 2. Asymmetric Lower Power & Telemetry Control Box (Below Turntable Sweep) ----
  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.boxW, L.boxH, L.boxD, 0.028 * S, 0.035 * S, 0.012 * S, { upAxis: '+z' }
  ));
  const ctrlBox = markNamedPart(makeMesh('sl_power_control_box', ctrlBoxGeo, matSteel));
  ctrlBox.position.set(L.boxX, L.boxY, L.boxZ);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const matVoltGauge = makeCanvasDecal('mat_sl_volt_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE6F2';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.52);
    ctx2d.lineTo(w * 0.72, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('110V', w * 0.5, h * 0.78, w * 0.62);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.24,
    metalness: 0.1,
    dayEmissive: pilotHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: pilotHex,
    nightEmissiveIntensity: 1.1
  });
  mountSurfaceDecal('sl_voltage_dial', ctrlBox, matVoltGauge, [0.13 * S, 0.13 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.045 * S],
    insideRecess: true,
    recessDepth: 0.035 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const switchBaseGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.5);
  const switchBase = makeMesh('sl_breaker_base', switchBaseGeo, matBrass);
  switchBase.position.set(L.boxX, L.boxY - 0.095 * S, L.boxZ + L.boxD * 0.5 - 0.022 * S);
  animGroup.add(switchBase);
  switchBaseGeo.dispose();

  const pilotLamp = makeMesh('sl_box_pilot_lamp', new THREE.SphereGeometry(0.024 * S, 10, 8), matPilot, false);
  pilotLamp.position.set(L.boxX + 0.065 * S, L.boxY + L.boxH * 0.5 + 0.014 * S, L.boxZ + 0.05 * S);
  animGroup.add(pilotLamp);

  const cableGeo = makeTaperedTube([
    [L.boxX + L.boxW * 0.44, L.boxY + 0.05 * S, L.boxZ - 0.02 * S],
    [L.boxX + L.boxW * 0.62, L.boxY + 0.08 * S, L.boxZ - 0.04 * S],
    [-L.rColumn * 0.92, L.plinthH + 0.36 * S, 0]
  ], 0.024 * S, 12, 8);
  const powerCable = markNamedPart(makeMesh('sl_power_conduit', cableGeo, matBase));
  animGroup.add(powerCable);
  cableGeo.dispose();

  // ---- 3. 360-Deg Yaw Turntable & Twin-Arm U-Yoke ----
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turntableY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rColumn * 1.42, 0],
    [L.rColumn * 1.42, 0.065 * S],
    [L.rColumn * 1.24, 0.095 * S],
    [0, 0.095 * S]
  ], 16));
  const deckMesh = markNamedPart(makeMesh('sl_turntable_deck', deckGeo, matSteel));
  turretYawPivot.add(deckMesh);
  deckGeo.dispose();

  const yokeCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.yokeHalfW * 2.08, 0.11 * S, 0.24 * S, 0.026 * S, 2, 2.4
  ));
  const yokeCross = markNamedPart(makeMesh('sl_yoke_crossbeam', yokeCrossGeo, matBody));
  yokeCross.position.set(0, 0.12 * S, 0);
  turretYawPivot.add(yokeCross);
  yokeCrossGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_sl_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MK-IV ARC', w * 0.5, h * 0.64, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.40 });
  mountSurfaceDecal('sl_yoke_nameplate', yokeCross, matNameplate, [0.24 * S, 0.08 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: turretYawPivot
  });

  const armProfile = [
    [-0.085 * S, 0],
    [0.085 * S, 0],
    [0.068 * S, L.trunnionLocalY - 0.10 * S],
    [-0.068 * S, L.trunnionLocalY - 0.10 * S]
  ];
  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    armProfile, 0.072 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 }
  ));
  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S],
    [0.085 * S, -0.055 * S],
    [0.095 * S, -0.032 * S],
    [0.095 * S, 0.032 * S],
    [0.085 * S, 0.055 * S],
    [0, 0.055 * S]
  ], 14));
  bearingGeo.rotateZ(-Math.PI * 0.5);

  const handwheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.018 * S, 8, 18);
  handwheelRimGeo.rotateY(Math.PI * 0.5);
  const handwheelSpokeGeo = makeRoundedBox(0.018 * S, L.rWheel * 1.92, 0.022 * S, 0.005 * S, 1, 2.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`sl_yoke_arm_${tag}`, yokeArmGeo, matBody));
    arm.position.set(sgn * L.yokeHalfW, 0.13 * S, 0);
    turretYawPivot.add(arm);

    const gusset = makeStrutBetween(
      `sl_yoke_gusset_${tag}`,
      [sgn * (L.yokeHalfW * 0.62), 0.14 * S, 0],
      [sgn * (L.yokeHalfW - 0.01 * S), 0.36 * S, 0],
      [0.032 * S, 0.026 * S],
      matSteel,
      { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
    );
    gusset.name = `sl_yoke_gusset_${tag}`;

    const bearing = makeMesh(`sl_trunnion_bearing_${tag}`, bearingGeo, matSteel);
    bearing.position.set(sgn * L.yokeHalfW, L.trunnionLocalY, 0);
    turretYawPivot.add(bearing);

    const wheelX = sgn * (L.yokeHalfW + 0.085 * S);
    const wheelRim = makeMesh(`sl_trunnion_wheel_${tag}`, handwheelRimGeo, matBrass);
    wheelRim.position.set(wheelX, L.trunnionLocalY, 0);
    turretYawPivot.add(wheelRim);

    const spA = makeMesh(`sl_wheel_spoke_a_${tag}`, handwheelSpokeGeo, matSteel);
    spA.position.set(wheelX, L.trunnionLocalY, 0);
    const spB = makeMesh(`sl_wheel_spoke_b_${tag}`, handwheelSpokeGeo, matSteel);
    spB.position.set(wheelX, L.trunnionLocalY, 0);
    spB.rotation.x = Math.PI * 0.5;
    turretYawPivot.add(spA, spB);

    const wheelShaft = makeStrutBetween(
      `sl_trunnion_shaft_${tag}`,
      [sgn * (L.yokeHalfW - 0.04 * S), L.trunnionLocalY, 0],
      [wheelX, L.trunnionLocalY, 0],
      0.028 * S,
      matBrass,
      { embed: 0.015 * S, radialSeg: 8, parent: turretYawPivot }
    );
    wheelShaft.name = `sl_trunnion_shaft_${tag}`;
  }
  yokeArmGeo.dispose();
  bearingGeo.dispose();
  handwheelRimGeo.dispose();
  handwheelSpokeGeo.dispose();

  // ---- 4. Pitching Searchlight Drum & Optical Assembly ----
  const lampPitchPivot = markNamedPart(mountPivotAtLocal('lamp_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
    role: 'turret_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 15] }
  }));
  const lampTiltOffset = makeOffsetGroup(lampPitchPivot, 'lamp_tilt_offset', { rot: [-L.beamTiltRad, 0, 0] });

  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.drumRearZ],
    [L.rDrum * 0.42, L.drumRearZ],
    [L.rDrum * 0.72, L.drumRearZ + 0.06 * S],
    [L.rDrum * 0.92, L.drumRearZ + 0.16 * S],
    [L.rDrum * 0.98, -0.06 * S],
    [L.rDrum * 1.0, L.drumFrontZ - 0.12 * S],
    [L.rDrum * 1.06, L.drumFrontZ - 0.08 * S],
    [L.rDrum * 1.06, L.drumFrontZ],
    [L.rDrum * 0.91, L.drumFrontZ],
    [L.rDrum * 0.87, L.drumFrontZ - 0.11 * S],
    [L.rDrum * 0.45, -0.08 * S],
    [0, -0.14 * S]
  ], 24));
  drumGeo.rotateX(Math.PI * 0.5);
  const drumMesh = markNamedPart(makeMesh('sl_lamp_drum', drumGeo, matBody));
  lampTiltOffset.add(drumMesh);
  drumGeo.dispose();

  // Twin side trunnion axles bridging drum solidly into yoke bearings
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `sl_drum_axle_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.rDrum * 0.82), 0, 0],
      [sgn * (L.yokeHalfW + 0.02 * S), 0, 0],
      0.046 * S,
      matSteel,
      { embed: 0.02 * S, radialSeg: 10, parent: lampTiltOffset }
    );
  }

  // Barrel reinforcing bands
  const bandGeo = new THREE.TorusGeometry(L.rDrum * 1.015, 0.022 * S, 8, 24);
  for (const [idx, bz] of [[1, -0.10 * S], [2, L.drumFrontZ - 0.17 * S]]) {
    const band = makeMesh(`sl_drum_band_${idx}`, bandGeo, matSteel);
    band.position.set(0, 0, bz);
    lampTiltOffset.add(band);
  }
  bandGeo.dispose();

  // Parabolic optical reflector dish + central arc bulb + front convex Fresnel glass
  const reflectorGeo = makeLatheProfile([
    [0, -0.12 * S],
    [L.rLens * 0.46, -0.08 * S],
    [L.rLens * 0.84, L.drumFrontZ - 0.14 * S],
    [L.rLens * 0.98, L.drumFrontZ - 0.07 * S],
    [L.rLens * 0.94, L.drumFrontZ - 0.06 * S],
    [0, -0.11 * S]
  ], 20);
  reflectorGeo.rotateX(Math.PI * 0.5);
  const reflectorMesh = markNamedPart(makeMesh('sl_parabolic_reflector', reflectorGeo, matReflector));
  lampTiltOffset.add(reflectorMesh);
  reflectorGeo.dispose();

  const arcCoreGeo = new THREE.SphereGeometry(L.rDrum * 0.24, 14, 10);
  const arcCoreMesh = markNamedPart(makeMesh('sl_arc_emitter_core', arcCoreGeo, matArcCore, false));
  arcCoreMesh.position.set(0, 0, L.drumFrontZ - 0.18 * S);
  lampTiltOffset.add(arcCoreMesh);
  arcCoreGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, L.drumFrontZ - 0.04 * S],
    [L.rLens * 0.55, L.drumFrontZ - 0.02 * S],
    [L.rLens * 0.95, L.drumFrontZ - 0.055 * S],
    [L.rLens * 0.95, L.drumFrontZ - 0.032 * S],
    [L.rLens * 0.55, L.drumFrontZ + 0.008 * S],
    [0, L.drumFrontZ + 0.022 * S]
  ], 22);
  lensGeo.rotateX(Math.PI * 0.5);
  const lensMesh = markNamedPart(makeMesh('sl_front_fresnel_lens', lensGeo, matGlass, false));
  lampTiltOffset.add(lensMesh);
  lensGeo.dispose();

  // Front bezel brass clamp latches
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.056 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI * 2) / 6 + Math.PI / 6;
    const cl = makeMesh(`sl_bezel_clamp_${i + 1}`, clampGeo, matBrass);
    cl.position.set(Math.cos(ang) * (L.rDrum * 1.055), Math.sin(ang) * (L.rDrum * 1.055), L.drumFrontZ - 0.035 * S);
    cl.rotation.z = ang + Math.PI * 0.5;
    lampTiltOffset.add(cl);
  }
  clampGeo.dispose();

  // Top exhaust heat-chimney stack (top-down & back-3/4 focal detail)
  const chimneyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.092 * S, 0.095 * S],
    [0.135 * S, 0.11 * S],
    [0.135 * S, 0.145 * S],
    [0.075 * S, 0.175 * S],
    [0, 0.175 * S]
  ], 12));
  const chimney = markNamedPart(makeMesh('sl_heat_exhaust_chimney', chimneyGeo, matSteel));
  chimney.position.set(0, L.rDrum * 0.92, -0.08 * S);
  lampTiltOffset.add(chimney);
  chimneyGeo.dispose();

  // Rear focus housing, operator grip handle & rear pilot indicator (back-3/4 polish)
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rDrum * 0.72, L.rDrum * 0.72, 0.14 * S, 0.026 * S, 2, 2.5
  ));
  const rearBox = markNamedPart(makeMesh('sl_rear_focus_housing', rearBoxGeo, matSteel));
  rearBox.position.set(0, 0, L.drumRearZ - 0.02 * S);
  lampTiltOffset.add(rearBox);
  rearBoxGeo.dispose();

  const focusKnobGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.04 * S],
    [0.068 * S, 0.048 * S],
    [0.068 * S, 0.082 * S],
    [0, 0.082 * S]
  ], 12);
  focusKnobGeo.rotateX(-Math.PI * 0.5);
  const focusKnob = makeMesh('sl_rear_focus_knob', focusKnobGeo, matBrass);
  focusKnob.position.set(0, 0, L.drumRearZ - 0.08 * S);
  lampTiltOffset.add(focusKnob);
  focusKnobGeo.dispose();

  const gripGeo = makeTaperedTube([
    [-L.rDrum * 0.34, -0.06 * S, L.drumRearZ - 0.05 * S],
    [-L.rDrum * 0.34, -0.18 * S, L.drumRearZ - 0.15 * S],
    [0, -0.20 * S, L.drumRearZ - 0.17 * S],
    [L.rDrum * 0.34, -0.18 * S, L.drumRearZ - 0.15 * S],
    [L.rDrum * 0.34, -0.06 * S, L.drumRearZ - 0.05 * S]
  ], 0.02 * S, 16, 8);
  const rearGrip = markNamedPart(makeMesh('sl_rear_aim_handle', gripGeo, matBrass));
  lampTiltOffset.add(rearGrip);
  gripGeo.dispose();

  const rearPilot = makeMesh('sl_rear_pilot_light', new THREE.SphereGeometry(0.03 * S, 10, 8), matPilot, false);
  rearPilot.position.set(0, L.rDrum * 0.24, L.drumRearZ - 0.095 * S);
  lampTiltOffset.add(rearPilot);

  // ---- 5. Conditional Protective Grille, Glare Visor & Cooling Fins (Structure Knob) ----
  if (hasProtectiveGrille) {
    const visorGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
      L.rDrum * 1.65, 0.24 * S, 0.022 * S, 1.35 / S, 0.15 / S, { segX: 12, segY: 4 }
    ));
    const visor = markNamedPart(makeMesh('sl_front_glare_visor', visorGeo, matBody));
    visor.rotation.x = Math.PI * 0.5;
    visor.position.set(0, L.rDrum * 0.94, L.drumFrontZ + 0.09 * S);
    lampTiltOffset.add(visor);
    visorGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(L.rLens * 0.54, 0.013 * S, 8, 20);
    const guardRing = markNamedPart(makeMesh('sl_lens_guard_ring', guardRingGeo, matSteel));
    guardRing.position.set(0, 0, L.drumFrontZ + 0.036 * S);
    lampTiltOffset.add(guardRing);
    guardRingGeo.dispose();

    const rGuardSpan = L.rDrum * 0.94;
    makeStrutBetween(
      'sl_lens_guard_bar_h',
      [-rGuardSpan, 0, L.drumFrontZ + 0.036 * S],
      [rGuardSpan, 0, L.drumFrontZ + 0.036 * S],
      0.013 * S,
      matSteel,
      { embed: 0.015 * S, radialSeg: 8, parent: lampTiltOffset }
    );
    makeStrutBetween(
      'sl_lens_guard_bar_v',
      [0, -rGuardSpan, L.drumFrontZ + 0.036 * S],
      [0, rGuardSpan, L.drumFrontZ + 0.036 * S],
      0.013 * S,
      matSteel,
      { embed: 0.015 * S, radialSeg: 8, parent: lampTiltOffset }
    );

    const finGeo = makeRoundedBox(0.024 * S, 0.095 * S, 0.22 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
      const ang = (f * Math.PI * 0.5) + Math.PI * 0.25;
      const fin = makeMesh(`sl_rear_cooling_fin_${f + 1}`, finGeo, matSteel);
      fin.position.set(Math.cos(ang) * (L.rDrum * 0.94), Math.sin(ang) * (L.rDrum * 0.94), L.drumRearZ + 0.22 * S);
      fin.rotation.z = ang + Math.PI * 0.5;
      lampTiltOffset.add(fin);
    }
    finGeo.dispose();
  }

  // ---- 6. Volumetric Searchlight Beam Cone ----
  const beamGeo = new THREE.CylinderGeometry(L.rBeamFar, L.rBeamNear, L.beamLen, 20, 1, true);
  beamGeo.rotateX(Math.PI * 0.5);
  const beamMesh = markNamedPart(makeMesh('sl_volumetric_beam', beamGeo, matBeam, false));
  beamMesh.receiveShadow = false;
  beamMesh.position.set(0, 0, L.drumFrontZ + L.beamLen * 0.5 - 0.025 * S);
  lampTiltOffset.add(beamMesh);
  beamGeo.dispose();

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('turret_muzzle', lampTiltOffset, [0, 0, L.drumFrontZ + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('slot_1', animGroup, [L.boxX, L.boxY + L.boxH * 0.5, L.boxZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, columnMesh, ctrlBox], {
    name: 'col_searchlight_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([drumMesh, rearBox], {
    name: 'col_searchlight_drum',
    type: 'box',
    parentNode: lampTiltOffset,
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