// Asset: magnetic_tape_reel | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Upright 10.5-inch NAB aluminum magnetic tape reel on a weighted retro-tech archive dock
// with spinning rotor_pivot, threaded tension-guide ribbon, and hinged acrylic dust hood (lid_pivot).

export const meta = {
  id: 'magnetic_tape_reel',
  name: 'Magnetic Tape Reel',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rotary_mechanism', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'magnetic_tape', 'reel', 'mainframe', 'audio', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Spindle bay center for magnetic data cartridges or glowing status relics',
    top_stack: 'Top crown of the hinged dust hood for stacking small retro props or markers',
    slot_1: 'Front deck utility pad for tape splicers, calibration tools, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_beige',
      options: ['studio_beige', 'mainframe_slate', 'cassette_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tapeLoad: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.45,
      max: 0.96,
      step: 0.05
    },
    hasTapeGuides: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Beige Archive Reel',
      values: { colorway: 'studio_beige', accentColor: '', tapeLoad: 0.80, hasTapeGuides: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unthreaded Spool',
      values: { colorway: 'mainframe_slate', accentColor: '', tapeLoad: 0.45, hasTapeGuides: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Master Reel',
      values: { colorway: 'cassette_crimson', accentColor: '', tapeLoad: 0.95, hasTapeGuides: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Mainframe Night Telemetry',
      values: { colorway: 'mainframe_slate', accentColor: '#00E5FF', tapeLoad: 0.75, hasTapeGuides: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Hood Bare Reel',
      values: { colorway: 'cassette_crimson', accentColor: '#FF9E2C', tapeLoad: 0.60, hasTapeGuides: false, openAmount: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'crt_desktop_monitor',
    'reel_to_reel_deck',
    'floppy_disk_caddy',
    'analog_oscilloscope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_beige', 'mainframe_slate', 'cassette_crimson'], 'studio_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tapeLoad = clamp(options.tapeLoad, 0.45, 0.96, 0.80);
  const hasTapeGuides = options.hasTapeGuides !== undefined ? Boolean(options.hasTapeGuides) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tapeLoad, hasTapeGuides, openAmount, nightMode, scale: scaleVal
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
    studio_beige: {
      chassis: '#DDD5C4',
      trimDark: '#363C45',
      flange: '#C8D2DC',
      brass: '#D4A24C',
      tape: '#3A261D',
      accent: '#D94E3B',
      led: '#FF9E2C',
      glass: '#A6D8F0'
    },
    mainframe_slate: {
      chassis: '#4C5666',
      trimDark: '#272C34',
      flange: '#B8C4D0',
      brass: '#9AA8B8',
      tape: '#2B221E',
      accent: '#2F6FD6',
      led: '#00E5FF',
      glass: '#8FD3F4'
    },
    cassette_crimson: {
      chassis: '#B83942',
      trimDark: '#2E2B30',
      flange: '#E4D8C4',
      brass: '#E2B454',
      tape: '#3D251A',
      accent: '#F2B83B',
      led: '#FF3B6B',
      glass: '#F4D4C8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_beige;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.028 * S;
  const baseW = 0.52 * S;
  const baseH = 0.132 * S;
  const baseD = 0.34 * S;
  const deckY = footH + baseH;

  const rReel = 0.215 * S;
  const rHub = 0.068 * S;
  const rTape = rHub + (rReel - rHub - 0.018 * S) * tapeLoad;
  const flangeThick = 0.009 * S;
  const tapeWidth = 0.038 * S;
  const reelCenterY = deckY + rReel + 0.052 * S;
  const reelCenterZ = 0.032 * S;

  const stanchionW = 0.21 * S;
  const stanchionD = 0.092 * S;
  const stanchionH = reelCenterY - deckY + 0.115 * S;
  const stanchionZ = -baseD * 0.5 + stanchionD * 0.5 + 0.020 * S;

  const lidHingeY = deckY + stanchionH - 0.018 * S;
  const lidHingeZ = stanchionZ - stanchionD * 0.5 + 0.022 * S;
  const hoodHalfW = rReel + 0.032 * S;
  const hoodArchR = rReel + 0.038 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, deckY,
    rReel, rHub, rTape, flangeThick, tapeWidth, reelCenterY, reelCenterZ,
    stanchionW, stanchionD, stanchionH, stanchionZ,
    lidHingeY, lidHingeZ, hoodHalfW, hoodArchR
  });

  const matChassis = makeMat('mat_reel_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.58,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrimDark = makeMat('mat_reel_trim_dark', 'secondary_trim', {
    color: pal.trimDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matFlange = makeMat('mat_reel_flange', 'metal_hardware', {
    color: pal.flange,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoAxis: 'radial_z'
  });
  const matBrass = makeMat('mat_reel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matTape = makeMat('mat_reel_tape', 'secondary_trim', {
    color: pal.tape,
    roughness: 0.42,
    metalness: 0.14,
    aoAxis: 'radial_z'
  });
  const matAccent = makeMat('mat_reel_accent', 'cloth_accent', {
    color: pal.accent,
    roughness: 0.46,
    metalness: 0.05
  });
  const matGlass = makeMat('mat_reel_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_reel_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_beige;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_reel_chassis) matByName.mat_reel_chassis.color.set(p.chassis);
    if (matByName.mat_reel_trim_dark) matByName.mat_reel_trim_dark.color.set(p.trimDark);
    if (matByName.mat_reel_flange) matByName.mat_reel_flange.color.set(p.flange);
    if (matByName.mat_reel_brass) matByName.mat_reel_brass.color.set(p.brass);
    if (matByName.mat_reel_tape) matByName.mat_reel_tape.color.set(p.tape);
    if (matByName.mat_reel_accent) matByName.mat_reel_accent.color.set(p.accent);
    if (matByName.mat_reel_glass) matByName.mat_reel_glass.color.set(p.glass);
    if (matByName.mat_reel_led) {
      matByName.mat_reel_led.color.set(gHex);
      setDayEmissive(matByName.mat_reel_led, gHex, 0.22);
      setNightEmissive(matByName.mat_reel_led, gHex, 1.45);
    }
  });

  // 1. Base Plinth, Rubber Isolation Feet, Side Rails & Front Control Bay
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.020 * S, {
    segments: 2, smoothness: 2.4, taper: 0.96, taperAnchor: 'bottom'
  }));
  const baseMesh = markNamedPart(makeMesh('dock_base', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.038 * S, 0.008 * S],
    [0.032 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrimDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), 0, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.baseH * 0.56, L.baseD * 0.84, 0.007 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`dock_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matTrimDark);
    rail.position.set(sx * (L.baseW * 0.5 - 0.002 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const deckPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.88, 0.014 * S, L.baseD * 0.82, 0.005 * S, 1, 2.5));
  const deckPlate = makeMesh('dock_deck_plate', deckPlateGeo, matTrimDark);
  deckPlate.position.set(0, L.deckY + 0.004 * S, 0.006 * S);
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  const frontPanelW = L.baseW * 0.78;
  const frontPanelH = L.baseH * 0.68;
  const frontPanelD = 0.028 * S;
  const frontBayGeo = makeRecessedPanel(frontPanelW, frontPanelH, frontPanelD, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('dock_front_bay', frontBayGeo, matTrimDark));
  frontBay.position.set(0, L.footH + L.baseH * 0.50, L.baseD * 0.5 + frontPanelD * 0.5 - 0.008 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const btnSpecs = [
    ['btn_play', -0.135 * S, matAccent],
    ['btn_rewind', -0.088 * S, matFlange],
    ['btn_stop', -0.041 * S, matFlange]
  ];
  for (const [bName, bx, bMat] of btnSpecs) {
    const btn = makeMesh(bName, btnGeo, bMat);
    btn.position.set(bx, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.010 * S], [0.008 * S, 0.013 * S], [0, 0.013 * S]
  ], 10);
  const ledBezel = makeMesh('dock_power_led_bezel', ledBezelGeo, matBrass);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(-0.178 * S, L.footH + L.baseH * 0.56, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLens = makeMesh('dock_power_led', new THREE.SphereGeometry(0.007 * S, 10, 8), matLed, false);
  ledLens.position.set(-0.178 * S, L.footH + L.baseH * 0.56, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(ledLens);

  const matVuDecal = makeCanvasDecal('mat_reel_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7F91';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8DFC8';
    ctx2d.fillRect(16, 16, w * 0.54, h - 32);
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(16 + w * 0.27, h - 18, h * 0.46, Math.PI * 1.15, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D94E3B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(16 + w * 0.27, h - 18);
    ctx2d.lineTo(16 + w * 0.36, 26);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('7.5 IPS', w * 0.62, 42, w * 0.32);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('TRACK A-B', w * 0.62, 70, w * 0.32);
    ctx2d.fillStyle = '#9FB0C2';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('NAB-10.5', w * 0.62, 96, w * 0.32);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.12 });
  mountSurfaceDecal('dock_vu_display', frontBay, matVuDecal, [0.165 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0.095 * S, 0],
    surfaceOffset: 0.004 * S,
    insideRecess: true,
    recessDepth: 0.009 * S,
    parent: animGroup
  });

  // 2. Rear Stanchion Tower, Rear Cooling Louvers, Data Jacks & Spindle Shaft
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionW, L.stanchionH, L.stanchionD, 0.018 * S, {
    segments: 2, smoothness: 2.35, taper: 0.88, taperAnchor: 'bottom'
  }));
  const stanchionMesh = markNamedPart(makeMesh('rear_stanchion', stanchionGeo, matChassis));
  stanchionMesh.position.set(0, L.deckY + L.stanchionH * 0.5 - 0.008 * S, L.stanchionZ);
  animGroup.add(stanchionMesh);
  stanchionGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.stanchionW * 0.68, L.stanchionH * 0.36, 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearVent = makeMesh('rear_cooling_vent', rearVentGeo, matTrimDark);
  rearVent.position.set(0, L.deckY + L.stanchionH * 0.60, L.stanchionZ - L.stanchionD * 0.5 - 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.014 * S], [0.011 * S, 0.018 * S], [0.011 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  for (const [jIdx, jx] of [[1, -0.042 * S], [2, 0.042 * S]]) {
    const jack = makeMesh(`rear_data_jack_${jIdx}`, jackGeo, matBrass);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.footH + L.baseH * 0.52, -L.baseD * 0.5 + 0.006 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_reel_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8DFC8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MODEL RT-700', 18, 36, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('SER NO. 1984-042', 18, 60, w - 36);
    ctx2d.fillStyle = '#9AA8B8';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('240V 50/60HZ MAG-DATA', 18, 84, w - 36);
  }, { width: 256, height: 104, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('rear_serial_plate', baseMesh, matRearPlate, [0.17 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const spindleLen = (L.reelCenterZ - L.stanchionZ) + 0.030 * S;
  const spindleGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.042 * S, 0.026 * S],
    [0.026 * S, 0.032 * S],
    [0.026 * S, spindleLen],
    [0, spindleLen]
  ], lodSeg(18, 12));
  const spindleMesh = markNamedPart(makeMesh('spindle_shaft', spindleGeo, matBrass));
  spindleMesh.rotation.x = Math.PI * 0.5;
  spindleMesh.position.set(0, L.reelCenterY, L.stanchionZ - 0.010 * S);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  // 3. Hero Spinning Magnetic Tape Reel (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.reelCenterY, L.reelCenterZ], {
    role: 'reel_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'z' }
  }));

  const outerSegs = lodSeg(36, 24);
  const flangeOuterPts = [];
  for (let i = 0; i < outerSegs; i++) {
    const a = (i / outerSegs) * Math.PI * 2;
    flangeOuterPts.push([Math.cos(a) * L.rReel, Math.sin(a) * L.rReel]);
  }
  const nabHoles = [];
  const rWinIn = L.rHub + 0.022 * S;
  const rWinOut = L.rReel - 0.022 * S;
  for (let k = 0; k < 3; k++) {
    const baseA = k * ((Math.PI * 2) / 3) + Math.PI / 6;
    const hole = [];
    for (let j = 0; j <= 4; j++) {
      const a = baseA - 0.44 + (j / 4) * 0.88;
      hole.push([Math.cos(a) * rWinOut, Math.sin(a) * rWinOut]);
    }
    for (let j = 4; j >= 0; j--) {
      const a = baseA - 0.36 + (j / 4) * 0.72;
      hole.push([Math.cos(a) * rWinIn, Math.sin(a) * rWinIn]);
    }
    nabHoles.push(hole);
  }

  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangeOuterPts, L.flangeThick, 0.0024 * S, {
    axis: 'z',
    bevelSegments: 1,
    holes: nabHoles
  }));
  const flangeZOff = L.tapeWidth * 0.5 + L.flangeThick * 0.5 + 0.001 * S;
  const frontFlange = markNamedPart(makeMesh('reel_flange_front', flangeGeo, matFlange));
  frontFlange.position.set(0, 0, flangeZOff);
  rotorPivot.add(frontFlange);

  const rearFlange = markNamedPart(makeMesh('reel_flange_rear', flangeGeo, matFlange));
  rearFlange.position.set(0, 0, -flangeZOff);
  rotorPivot.add(rearFlange);
  flangeGeo.dispose();

  const halfTW = L.tapeWidth * 0.5;
  const tapePackGeo = makeLatheProfile([
    [0, -halfTW],
    [L.rTape - 0.002 * S, -halfTW],
    [L.rTape, -halfTW * 0.82],
    [L.rTape - 0.0015 * S, -halfTW * 0.30],
    [L.rTape, 0],
    [L.rTape - 0.0015 * S, halfTW * 0.30],
    [L.rTape, halfTW * 0.82],
    [L.rTape - 0.002 * S, halfTW],
    [0, halfTW]
  ], lodSeg(32, 20));
  const tapePack = markNamedPart(makeMesh('magnetic_tape_pack', tapePackGeo, matTape));
  tapePack.rotation.x = Math.PI * 0.5;
  rotorPivot.add(tapePack);
  tapePackGeo.dispose();

  const hubCapR = L.rHub * 0.74;
  const hubFrontZ = flangeZOff + L.flangeThick * 0.5;
  const hubGeo = makeLatheProfile([
    [0, -hubFrontZ - 0.010 * S],
    [L.rHub * 0.82, -hubFrontZ - 0.010 * S],
    [L.rHub * 0.82, hubFrontZ + 0.010 * S],
    [hubCapR, hubFrontZ + 0.016 * S],
    [hubCapR, hubFrontZ + 0.026 * S],
    [0, hubFrontZ + 0.026 * S]
  ], lodSeg(24, 16));
  const hubMesh = markNamedPart(makeMesh('reel_nab_hub', hubGeo, matTrimDark));
  hubMesh.rotation.x = Math.PI * 0.5;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let k = 0; k < 3; k++) {
    const aLug = k * ((Math.PI * 2) / 3) + Math.PI / 2;
    const lug = makeMesh(`reel_hub_lug_${k + 1}`, lugGeo, matBrass);
    lug.position.set(Math.cos(aLug) * (L.rHub * 0.34), Math.sin(aLug) * (L.rHub * 0.34), hubFrontZ + 0.025 * S);
    lug.rotation.z = aLug - Math.PI / 2;
    rotorPivot.add(lug);

    const aRiv = k * ((Math.PI * 2) / 3) - Math.PI / 6;
    const riv = makeMesh(`reel_flange_rivet_${k + 1}`, rivetGeo, matBrass);
    riv.position.set(Math.cos(aRiv) * (L.rHub + 0.011 * S), Math.sin(aRiv) * (L.rHub + 0.011 * S), hubFrontZ + 0.004 * S);
    rotorPivot.add(riv);
  }
  lugGeo.dispose();
  rivetGeo.dispose();

  const matHubDecal = makeCanvasDecal('mat_reel_hub_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#EFE6D2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D94E3B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAG-DATA', cx, cy - 28, w * 0.58);
    ctx2d.fillStyle = '#D94E3B';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('2400 FT', cx, cy + 46, w * 0.54);
  }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.08 });
  mountSurfaceDecal('reel_hub_label', hubMesh, matHubDecal, [hubCapR * 1.72, hubCapR * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: rotorPivot
  });

  // 4. Optional Tension Guide Rollers, Magnetic Read/Write Head & Threaded Tape Ribbon (hasTapeGuides)
  if (hasTapeGuides) {
    const rollerX = 0.168 * S;
    const rollerY = L.deckY + 0.044 * S;
    const rRoller = 0.020 * S;
    const postGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.014 * S, 0.018 * S], [0.008 * S, 0.046 * S], [0, 0.046 * S]
    ], 12);
    const rollerGeo = makeLatheProfile([
      [0, -0.022 * S],
      [rRoller + 0.004 * S, -0.022 * S],
      [rRoller + 0.004 * S, -0.018 * S],
      [rRoller, -0.016 * S],
      [rRoller, 0.016 * S],
      [rRoller + 0.004 * S, 0.018 * S],
      [rRoller + 0.004 * S, 0.022 * S],
      [0, 0.022 * S]
    ], lodSeg(16, 12));

    for (const sx of [-1, 1]) {
      const post = makeMesh(`guide_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matTrimDark);
      post.position.set(sx * rollerX, L.deckY - 0.006 * S, L.reelCenterZ);
      animGroup.add(post);

      const roller = markNamedPart(makeMesh(`tension_roller_${sx > 0 ? 'l' : 'r'}`, rollerGeo, matBrass));
      roller.rotation.x = Math.PI * 0.5;
      roller.position.set(sx * rollerX, rollerY, L.reelCenterZ);
      animGroup.add(roller);
    }
    postGeo.dispose();
    rollerGeo.dispose();

    const headBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.056 * S, 0.056 * S, 0.009 * S, 1, 2.5));
    const headBlock = markNamedPart(makeMesh('magnetic_read_head', headBlockGeo, matFlange));
    headBlock.position.set(0, L.deckY + 0.026 * S, L.reelCenterZ);
    animGroup.add(headBlock);
    headBlockGeo.dispose();

    const readLed = makeMesh('read_head_led', new THREE.SphereGeometry(0.0065 * S, 8, 6), matLed, false);
    readLed.position.set(0, L.deckY + 0.036 * S, L.reelCenterZ + 0.028 * S);
    animGroup.add(readLed);

    const tanAng = 0.52;
    const tx = Math.cos(tanAng) * (L.rTape - 0.005 * S);
    const ty = L.reelCenterY - Math.sin(tanAng) * (L.rTape - 0.005 * S);
    const ribbonPts = [
      [-tx, ty, L.reelCenterZ],
      [-rollerX - rRoller * 0.85, rollerY + 0.012 * S, L.reelCenterZ],
      [-rollerX, rollerY - rRoller * 0.92, L.reelCenterZ],
      [-0.048 * S, L.deckY + 0.056 * S, L.reelCenterZ],
      [0, L.deckY + 0.058 * S, L.reelCenterZ],
      [0.048 * S, L.deckY + 0.056 * S, L.reelCenterZ],
      [rollerX, rollerY - rRoller * 0.92, L.reelCenterZ],
      [rollerX + rRoller * 0.85, rollerY + 0.012 * S, L.reelCenterZ],
      [tx, ty, L.reelCenterZ]
    ];
    const ribbonGeo = makeTaperedTube(ribbonPts, 0.015 * S, lodSeg(30, 18), 6, {
      profile: 'ribbon',
      aspect: 0.14,
      normalHint: [0, 0, 1]
    });
    const tapeRibbon = markNamedPart(makeMesh('threaded_tape_ribbon', ribbonGeo, matTape));
    animGroup.add(tapeRibbon);
    ribbonGeo.dispose();
  }

  // 5. Hinged Protective Acrylic Dust Hood (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const knuckleGeo = makeLatheProfile([
    [0, -0.016 * S], [0.016 * S, -0.016 * S], [0.016 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hood_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.stanchionW * 0.34), 0, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const relReelY = L.reelCenterY - L.lidHingeY;
  const relReelZ = L.reelCenterZ - L.lidHingeZ;
  const archTopY = relReelY + L.hoodArchR;
  const archFrontZ = relReelZ + 0.105 * S;

  const railPts = [
    [0, 0, 0],
    [0, archTopY * 0.85, relReelZ * 0.42],
    [0, archTopY, relReelZ],
    [0, archTopY * 0.88, archFrontZ * 0.86],
    [0, relReelY + L.rReel * 0.42, archFrontZ]
  ];
  const sideBarGeo = makeTaperedTube(railPts, 0.011 * S, lodSeg(18, 12), 8, {
    profile: 'round',
    capEnds: true
  });
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`hood_arch_rail_${sx > 0 ? 'l' : 'r'}`, sideBarGeo, matFlange);
    rail.position.set(sx * (L.stanchionW * 0.38), 0, 0);
    lidOffset.add(rail);
  }
  sideBarGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionW * 0.84, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const frontLipBar = markNamedPart(makeMesh('hood_front_handle', handleBarGeo, matAccent));
  frontLipBar.position.set(0, relReelY + L.rReel * 0.42, archFrontZ);
  lidOffset.add(frontLipBar);
  handleBarGeo.dispose();

  const rearTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionW * 0.82, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const rearTieBar = makeMesh('hood_rear_tie_bar', rearTieGeo, matFlange);
  rearTieBar.position.set(0, 0, 0);
  lidOffset.add(rearTieBar);
  rearTieGeo.dispose();

  const visorGeo = makeCurvedPatch(L.stanchionW * 0.78, 0.255 * S, 0.006 * S, 0.012 * S, 0.056 * S, {
    segX: 10, segY: 12, oval: 0.0
  });
  const visorMesh = markNamedPart(makeMesh('hood_acrylic_visor', visorGeo, matGlass, false));
  visorMesh.rotation.x = -Math.PI * 0.46;
  visorMesh.position.set(0, archTopY - 0.024 * S, relReelZ + 0.004 * S);
  lidOffset.add(visorMesh);
  visorGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.reelCenterY, L.reelCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, archTopY + 0.006 * S, relReelZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.18 * S, L.deckY + 0.010 * S, 0.11 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addAutoCollider(animGroup, {
    name: 'col_magnetic_tape_reel',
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