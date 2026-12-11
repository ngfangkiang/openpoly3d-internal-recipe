// Asset: broadcast_tally_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Broadcast studio camera-top tally light with articulating cold-shoe mount, Fresnel LED dome & rear telemetry panel

export const meta = {
  id: 'broadcast_tally_light',
  name: 'Broadcast Tally Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_emitter', 'broadcast_indicator', 'customizable_colorway'],
  sceneTags: ['studio', 'broadcast', 'camera', 'tally', 'lamp', 'on_air', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top accessory shoe rail for mini flags, receivers, or status FX',
    slot_1: 'Front Fresnel tally lens anchor for live broadcast glow or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'program_red',
      options: ['program_red', 'preview_green', 'retro_broadcast']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    housingWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasAntennaAndHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -0.45,
      max: 0.45,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Program Live Tally',
      values: { colorway: 'program_red', accentColor: '', housingWidth: 0.24, hasAntennaAndHood: true, tiltAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Tally',
      values: { colorway: 'preview_green', accentColor: '', housingWidth: 0.18, hasAntennaAndHood: false, tiltAngle: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Studio Boom Tally',
      values: { colorway: 'retro_broadcast', accentColor: '', housingWidth: 0.32, hasAntennaAndHood: true, tiltAngle: -0.2, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Dark Stage On-Air',
      values: { colorway: 'program_red', accentColor: '#FF2A4A', housingWidth: 0.26, hasAntennaAndHood: true, tiltAngle: 0.15, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Cue Light',
      values: { colorway: 'preview_green', accentColor: '#00E5FF', housingWidth: 0.28, hasAntennaAndHood: false, tiltAngle: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_boom_microphone',
    'broadcast_monitor_stand',
    'on_air_studio_sign',
    'camera_tripod_head'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['program_red', 'preview_green', 'retro_broadcast'], 'program_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const housingWidth = clamp(options.housingWidth, 0.18, 0.32, 0.24);
  const hasAntennaAndHood = options.hasAntennaAndHood !== undefined ? Boolean(options.hasAntennaAndHood) : true;
  const tiltAngle = clamp(options.tiltAngle, -0.45, 0.45, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, housingWidth, hasAntennaAndHood, tiltAngle, nightMode, scale: scaleVal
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
    program_red:     { chassis: '#3A414A', rubber: '#252930', metal: '#B8C4D0', brass: '#D4A24C', tally: '#FF3B4B', tag: 'ON AIR' },
    preview_green:   { chassis: '#5A6470', rubber: '#2A3038', metal: '#C6D2DE', brass: '#CFA052', tally: '#2EE66B', tag: 'PREVIEW' },
    retro_broadcast: { chassis: '#D8CFC0', rubber: '#383430', metal: '#9AA6B2', brass: '#D9A13B', tally: '#FF9E2C', tag: 'CUE 01' }
  };
  const pal = PALETTES[colorway] || PALETTES.program_red;
  const tallyHex = resolveHex(accentColor, pal.tally);

  const S = scaleVal;
  const headW = housingWidth * S;
  const headH = 0.165 * S;
  const headD = 0.135 * S;
  const footPadH = 0.012 * S;
  const footPlateW = 0.135 * S;
  const footPlateH = 0.018 * S;
  const footPlateD = 0.125 * S;
  const thumbH = 0.024 * S;
  const rThumb = 0.036 * S;
  const stemH = 0.028 * S;
  const yokeH = 0.046 * S;
  const hingeY = footPadH + footPlateH + thumbH + stemH + yokeH * 0.62;
  const headCenterLocalY = yokeH * 0.32 + headH * 0.5;
  const frontBezelD = 0.034 * S;
  const rearBezelD = 0.026 * S;
  const rPin = 0.010 * S;
  const rKnob = 0.022 * S;
  const rDial = 0.016 * S;
  const rLed = 0.010 * S;
  const rAntenna = 0.0085 * S;
  const rBnc = 0.011 * S;

  const L = strictLayout({
    S, headW, headH, headD, footPadH, footPlateW, footPlateH, footPlateD,
    thumbH, rThumb, stemH, yokeH, hingeY, headCenterLocalY,
    frontBezelD, rearBezelD, rPin, rKnob, rDial, rLed, rAntenna, rBnc,
    hasAntennaAndHood
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matChassis = makeMat('mat_tally_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.08,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_tally_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microKind: 'rubber'
  });
  const matRecess = makeMat('mat_tally_recess', 'secondary_trim', {
    color: '#1E2228', roughness: 0.76, metalness: 0.05
  });
  const matMetal = makeMat('mat_tally_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_tally_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLensGlass = makeMat('mat_tally_glass', 'glass_clear', {
    color: '#EEF6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matTallyCore = makeMat('mat_tally_core', 'emissive_core', {
    color: tallyHex, roughness: 0.18, metalness: 0.05,
    emissive: tallyHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: tallyHex, dayEmissiveIntensity: 0.42,
    nightEmissive: tallyHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.program_red;
    const tHex = rHex(applied.accentColor, p.tally);
    if (matByName.mat_tally_chassis) matByName.mat_tally_chassis.color.set(p.chassis);
    if (matByName.mat_tally_rubber) matByName.mat_tally_rubber.color.set(p.rubber);
    if (matByName.mat_tally_metal) matByName.mat_tally_metal.color.set(p.metal);
    if (matByName.mat_tally_brass) matByName.mat_tally_brass.color.set(p.brass);
    if (matByName.mat_tally_core) {
      matByName.mat_tally_core.color.set(tHex);
      setDayEmissive(matByName.mat_tally_core, tHex, 0.42);
      setNightEmissive(matByName.mat_tally_core, tHex, 1.65);
    }
  });

  // 1. Cold-Shoe Base & Articulating Clevis Mount
  const padGeo = makeRoundedBox(L.footPlateW * 1.04, L.footPadH, L.footPlateD * 1.04, 0.004 * S, 2, 2.4);
  const footPad = markNamedPart(makeMesh('cold_shoe_pad', padGeo, matRubber));
  footPad.position.set(0, L.footPadH * 0.5, 0);
  animGroup.add(footPad);
  padGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footPlateW, L.footPlateH, L.footPlateD, 0.005 * S, 2, 2.4, 0.94));
  const footPlate = markNamedPart(makeMesh('cold_shoe_plate', plateGeo, matMetal));
  footPlate.position.set(0, L.footPadH + L.footPlateH * 0.5 - 0.002 * S, 0);
  animGroup.add(footPlate);
  plateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.footPlateW * 0.38), L.footPadH + L.footPlateH, sz * (L.footPlateD * 0.36));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const thumbGeo = makeLatheProfile([
    [0, 0],
    [L.rThumb * 0.65, 0],
    [L.rThumb, L.thumbH * 0.18],
    [L.rThumb * 0.94, L.thumbH * 0.50],
    [L.rThumb, L.thumbH * 0.82],
    [L.rThumb * 0.62, L.thumbH],
    [0, L.thumbH]
  ], 18);
  const thumbWheel = markNamedPart(makeMesh('locking_thumbwheel', thumbGeo, matMetal));
  thumbWheel.position.set(0, L.footPadH + L.footPlateH - 0.004 * S, 0);
  animGroup.add(thumbWheel);
  thumbGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.017 * S, L.stemH * 0.5],
    [0.022 * S, L.stemH],
    [0, L.stemH]
  ], 14);
  const clevisStem = makeMesh('clevis_stem', stemGeo, matRubber);
  clevisStem.position.set(0, L.footPadH + L.footPlateH + L.thumbH - 0.006 * S, 0);
  animGroup.add(clevisStem);
  stemGeo.dispose();

  const yokeEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.yokeH, 0.036 * S, 0.005 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`clevis_ear_${sx > 0 ? 'l' : 'r'}`, yokeEarGeo, matMetal);
    ear.position.set(sx * 0.028 * S, L.hingeY - L.yokeH * 0.14, 0);
    animGroup.add(ear);
  }
  yokeEarGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.088 * S, 12);
  const pivotPin = makeMesh('tilt_pivot_pin', pinGeo, matBrass);
  pivotPin.rotation.z = Math.PI * 0.5;
  pivotPin.position.set(0, L.hingeY, 0);
  animGroup.add(pivotPin);
  pinGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.72, 0],
    [L.rKnob, 0.008 * S],
    [L.rKnob, 0.022 * S],
    [L.rKnob * 0.78, 0.028 * S],
    [0, 0.028 * S]
  ], 16);
  const tensionKnob = markNamedPart(makeMesh('tilt_tension_knob', knobGeo, matRubber));
  tensionKnob.rotation.z = -Math.PI * 0.5;
  tensionKnob.position.set(0.038 * S, L.hingeY, 0);
  animGroup.add(tensionKnob);
  knobGeo.dispose();

  // 2. Articulated Tally Head Pivot (Zeroed Rest Pose + Offset Sink)
  const tiltPivot = markNamedPart(mountPivotAtLocal('tilt_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const tiltOffset = makeOffsetGroup(tiltPivot, 'tilt_offset', { rot: [tiltAngle, 0, 0] });

  const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.yokeH * 0.86, 0.034 * S, 0.006 * S, 2, 2.3));
  const hingeTongue = makeMesh('head_hinge_tongue', tongueGeo, matMetal);
  hingeTongue.position.set(0, L.yokeH * 0.16, 0);
  tiltOffset.add(hingeTongue);
  tongueGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.020 * S, 3, smoothVal, 0.96));
  const headHousing = markNamedPart(makeMesh('tally_housing', housingGeo, matChassis));
  headHousing.position.set(0, L.headCenterLocalY, 0);
  tiltOffset.add(headHousing);
  housingGeo.dispose();

  // Protective Rubber Side Bumpers
  const bumperGeo = makeRoundedBox(0.018 * S, L.headH * 0.88, L.headD * 0.84, 0.007 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const bumper = markNamedPart(makeMesh(`side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber));
    bumper.position.set(sx * (L.headW * 0.5 + 0.002 * S), L.headCenterLocalY, 0);
    tiltOffset.add(bumper);
  }
  bumperGeo.dispose();

  // Front Recessed Tally Lens Bezel (+Z)
  const frontBezelW = L.headW * 0.82;
  const frontBezelH = L.headH * 0.58;
  const frontBezelY = L.headCenterLocalY + L.headH * 0.12;
  const frontBezelZ = L.headD * 0.5 + L.frontBezelD * 0.5 - 0.005 * S;
  const frontBezelGeo = makeRecessedPanel(frontBezelW, frontBezelH, L.frontBezelD, 0.016 * S, L.frontBezelD * 0.62, 0.006 * S, { face: '+z' });
  const frontBezel = markNamedPart(makeMesh('front_tally_bezel', frontBezelGeo, matRecess));
  frontBezel.position.set(0, frontBezelY, frontBezelZ);
  tiltOffset.add(frontBezel);
  frontBezelGeo.dispose();

  // Energy Core Node (`core_pivot`) for Tally LED Dome & Bars
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', tiltOffset, [0, frontBezelY, frontBezelZ + 0.004 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-15, 15] }
  }));

  const coreDomeW = frontBezelW - 0.036 * S;
  const coreDomeH = frontBezelH - 0.036 * S;
  const coreDomeGeo = makeRoundedBox(coreDomeW, coreDomeH, 0.022 * S, 0.009 * S, 3, 2.2);
  const tallyCore = markNamedPart(makeMesh('tally_led_dome', coreDomeGeo, matTallyCore, false));
  tallyCore.position.set(0, 0, 0.002 * S);
  corePivot.add(tallyCore);
  coreDomeGeo.dispose();

  const ribBarGeo = makeRoundedBox(coreDomeW * 0.86, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  for (const [idx, ry] of [[-1, -coreDomeH * 0.22], [1, coreDomeH * 0.22]]) {
    const rib = makeMesh(`tally_fresnel_rib_${idx > 0 ? 'top' : 'bot'}`, ribBarGeo, matTallyCore, false);
    rib.position.set(0, ry, 0.013 * S);
    corePivot.add(rib);
  }
  ribBarGeo.dispose();

  const glassGeo = makeRoundedBox(frontBezelW - 0.026 * S, frontBezelH - 0.026 * S, 0.008 * S, 0.004 * S, 2, 2.2);
  const lensGlass = markNamedPart(makeMesh('tally_front_glass', glassGeo, matLensGlass, false));
  lensGlass.position.set(0, frontBezelY, frontBezelZ + L.frontBezelD * 0.5 - 0.003 * S);
  tiltOffset.add(lensGlass);
  glassGeo.dispose();

  // Front Lower Nameplate Decal (`CAM 01 • ON AIR`)
  const matFrontBadge = makeCanvasDecal('mat_tally_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = tallyHex;
    ctx2d.beginPath();
    ctx2d.arc(46, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`CAM 01  ${pal.tag}`, 78, h * 0.52, w - 98);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.15, transparent: false });
  mountSurfaceDecal('front_cam_badge', headHousing, matFrontBadge, [L.headW * 0.72, L.headH * 0.19], {
    face: '+z',
    offsetUV: [0, -L.headH * 0.31],
    surfaceOffset: 0.0045 * S,
    parent: tiltOffset
  });

  // Top Deck Plate & Cooling Louvers (`top_down` detail)
  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.78, 0.012 * S, L.headD * 0.72, 0.004 * S, 2, 2.4));
  const topPlate = markNamedPart(makeMesh('top_heatsink_plate', topPlateGeo, matMetal));
  topPlate.position.set(0, L.headCenterLocalY + L.headH * 0.5 + 0.003 * S, 0);
  tiltOffset.add(topPlate);
  topPlateGeo.dispose();

  const finGeo = makeRoundedBox(L.headW * 0.54, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const fin = makeMesh(`cooling_fin_${i + 1}`, finGeo, matRecess);
    fin.position.set(0, L.headCenterLocalY + L.headH * 0.5 + 0.010 * S, (-0.022 + i * 0.022) * S);
    tiltOffset.add(fin);
  }
  finGeo.dispose();

  // Rear Operator Panel (`-Z`, `back_34` detail)
  const rearBezelW = L.headW * 0.76;
  const rearBezelH = L.headH * 0.72;
  const rearBezelZ = -(L.headD * 0.5 + L.rearBezelD * 0.5 - 0.005 * S);
  const rearBezelGeo = makeRecessedPanel(rearBezelW, rearBezelH, L.rearBezelD, 0.012 * S, L.rearBezelD * 0.55, 0.004 * S, { face: '-z' });
  const rearBezel = markNamedPart(makeMesh('rear_operator_bezel', rearBezelGeo, matRecess));
  rearBezel.position.set(0, L.headCenterLocalY, rearBezelZ);
  tiltOffset.add(rearBezel);
  rearBezelGeo.dispose();

  const matRearLcd = makeCanvasDecal('mat_tally_rear_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#385068';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CH:01  2.4GHz', 24, 58, w - 48);
    ctx2d.fillStyle = '#9FE870';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('BATT 94%  LOCK', 24, 108, w - 48);
  }, { width: 384, height: 144, roughness: 0.22, metalness: 0.10, transparent: false });
  mountSurfaceDecal('rear_telemetry_lcd', rearBezel, matRearLcd, [rearBezelW * 0.62, rearBezelH * 0.36], {
    face: '-z',
    offsetUV: [-rearBezelW * 0.10, rearBezelH * 0.14],
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: L.rearBezelD * 0.52,
    parent: tiltOffset
  });

  // Rear Operator Pilot Indicator LED
  const pilotGeo = new THREE.SphereGeometry(L.rLed, 12, 10);
  const rearPilot = markNamedPart(makeMesh('rear_pilot_led', pilotGeo, matTallyCore, false));
  rearPilot.position.set(rearBezelW * 0.30, L.headCenterLocalY + rearBezelH * 0.16, rearBezelZ - L.rearBezelD * 0.22);
  tiltOffset.add(rearPilot);
  pilotGeo.dispose();

  // Rear Channel Rotary Dial & Battery Door Seam
  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.012 * S],
    [L.rDial * 0.82, 0.016 * S],
    [0, 0.016 * S]
  ], 14);
  const rearDial = markNamedPart(makeMesh('rear_channel_dial', dialGeo, matMetal));
  rearDial.rotation.x = -Math.PI * 0.5;
  rearDial.position.set(rearBezelW * 0.26, L.headCenterLocalY - rearBezelH * 0.20, rearBezelZ - L.rearBezelD * 0.18);
  tiltOffset.add(rearDial);
  dialGeo.dispose();

  const dialCapGeo = new THREE.CylinderGeometry(L.rDial * 0.45, L.rDial * 0.45, 0.005 * S, 10);
  const rearDialCap = makeMesh('rear_dial_cap', dialCapGeo, matBrass);
  rearDialCap.rotation.x = Math.PI * 0.5;
  rearDialCap.position.set(rearBezelW * 0.26, L.headCenterLocalY - rearBezelH * 0.20, rearBezelZ - L.rearBezelD * 0.18 - 0.016 * S);
  tiltOffset.add(rearDialCap);
  dialCapGeo.dispose();

  const battDoorGeo = makeRoundedBox(rearBezelW * 0.50, rearBezelH * 0.28, 0.010 * S, 0.003 * S, 1, 2.2);
  const battDoor = makeMesh('rear_battery_latch', battDoorGeo, matChassis);
  battDoor.position.set(-rearBezelW * 0.14, L.headCenterLocalY - rearBezelH * 0.20, rearBezelZ - L.rearBezelD * 0.14);
  tiltOffset.add(battDoor);
  battDoorGeo.dispose();

  // Right Side (+X) Mode Toggle Switch & Lanyard Loop
  const swBaseGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.026 * S, 0.004 * S, 1, 2.2);
  const swBase = makeMesh('side_switch_guard', swBaseGeo, matMetal);
  swBase.position.set(L.headW * 0.5 + 0.010 * S, L.headCenterLocalY + 0.012 * S, 0.010 * S);
  tiltOffset.add(swBase);
  swBaseGeo.dispose();

  const swLeverGeo = makeLatheProfile([
    [0, 0],
    [0.0045 * S, 0],
    [0.004 * S, 0.016 * S],
    [0.007 * S, 0.022 * S],
    [0, 0.024 * S]
  ], 10);
  const swLever = markNamedPart(makeMesh('mode_toggle_lever', swLeverGeo, matBrass));
  swLever.rotation.z = -Math.PI * 0.42;
  swLever.position.set(L.headW * 0.5 + 0.014 * S, L.headCenterLocalY + 0.014 * S, 0.010 * S);
  tiltOffset.add(swLever);
  swLeverGeo.dispose();

  const loopGeo = new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 8, 14);
  const lanyardLoop = makeMesh('lanyard_ring', loopGeo, matMetal);
  lanyardLoop.rotation.y = Math.PI * 0.5;
  lanyardLoop.position.set(L.headW * 0.5 + 0.012 * S, L.headCenterLocalY - 0.036 * S, -0.016 * S);
  tiltOffset.add(lanyardLoop);
  loopGeo.dispose();

  // 3. Structural Option: Wireless UHF Antenna, Anti-Glare Sun Hood & Side BNC I/O Bay
  if (L.hasAntennaAndHood) {
    const hoodPts = [
      [-L.headW * 0.44, 0],
      [L.headW * 0.44, 0],
      [L.headW * 0.44, -0.044 * S],
      [L.headW * 0.36, -0.044 * S],
      [L.headW * 0.36, -0.012 * S],
      [-L.headW * 0.36, -0.012 * S],
      [-L.headW * 0.36, -0.044 * S],
      [-L.headW * 0.44, -0.044 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.068 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }));
    const sunHood = markNamedPart(makeMesh('anti_glare_hood', hoodGeo, matRubber));
    sunHood.position.set(0, L.headCenterLocalY + L.headH * 0.5 + 0.006 * S, L.headD * 0.5 + 0.022 * S);
    tiltOffset.add(sunHood);
    hoodGeo.dispose();

    // Asymmetric UHF Wireless Antenna on -X Top-Rear Corner
    const antX = -L.headW * 0.32;
    const antZ = -L.headD * 0.24;
    const antBaseY = L.headCenterLocalY + L.headH * 0.5 + 0.004 * S;

    const smaGeo = makeLatheProfile([
      [0, 0],
      [L.rAntenna * 1.45, 0],
      [L.rAntenna * 1.45, 0.014 * S],
      [L.rAntenna * 1.15, 0.018 * S],
      [L.rAntenna * 1.15, 0.026 * S],
      [0, 0.026 * S]
    ], 12);
    const smaCollar = markNamedPart(makeMesh('antenna_sma_collar', smaGeo, matBrass));
    smaCollar.position.set(antX, antBaseY, antZ);
    tiltOffset.add(smaCollar);
    smaGeo.dispose();

    const whipGeo = makeTaperedTube(
      [
        [antX, antBaseY + 0.020 * S, antZ],
        [antX - 0.004 * S, antBaseY + 0.095 * S, antZ - 0.003 * S],
        [antX - 0.008 * S, antBaseY + 0.165 * S, antZ - 0.006 * S]
      ],
      [L.rAntenna * 0.95, L.rAntenna * 0.65, L.rAntenna * 0.42],
      10, 10
    );
    const antennaWhip = markNamedPart(makeMesh('uhf_antenna_whip', whipGeo, matRubber));
    tiltOffset.add(antennaWhip);
    whipGeo.dispose();

    const tipGeo = new THREE.SphereGeometry(L.rAntenna * 0.62, 10, 8);
    const antennaTip = makeMesh('antenna_cap_tip', tipGeo, matBrass);
    antennaTip.position.set(antX - 0.008 * S, antBaseY + 0.166 * S, antZ - 0.006 * S);
    tiltOffset.add(antennaTip);
    tipGeo.dispose();

    // Left Side (-X) BNC Sync Jack & USB-C Port Module
    const ioBayGeo = makeRecessedPanel(0.018 * S, 0.068 * S, 0.056 * S, 0.007 * S, 0.008 * S, 0.003 * S, { face: '-x' });
    const ioBay = markNamedPart(makeMesh('side_io_bay', ioBayGeo, matRecess));
    ioBay.position.set(-(L.headW * 0.5 + 0.012 * S), L.headCenterLocalY, 0);
    tiltOffset.add(ioBay);
    ioBayGeo.dispose();

    const bncGeo = makeLatheProfile([
      [0, 0],
      [L.rBnc, 0],
      [L.rBnc, 0.012 * S],
      [L.rBnc * 0.78, 0.015 * S],
      [L.rBnc * 0.78, 0.022 * S],
      [0, 0.022 * S]
    ], 12);
    const bncJack = markNamedPart(makeMesh('bnc_sync_jack', bncGeo, matMetal));
    bncJack.rotation.z = Math.PI * 0.5;
    bncJack.position.set(-(L.headW * 0.5 + 0.012 * S), L.headCenterLocalY + 0.014 * S, 0);
    tiltOffset.add(bncJack);
    bncGeo.dispose();

    const usbcGeo = makeRoundedBox(0.008 * S, 0.008 * S, 0.018 * S, 0.0025 * S, 1, 2.2);
    const usbcPort = makeMesh('usbc_power_port', usbcGeo, matBrass);
    usbcPort.position.set(-(L.headW * 0.5 + 0.016 * S), L.headCenterLocalY - 0.016 * S, 0);
    tiltOffset.add(usbcPort);
    usbcGeo.dispose();
  }

  // 4. Sockets & Colliders
  addSocket('top_stack', tiltOffset, [0, L.headCenterLocalY + L.headH * 0.5 + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', corePivot, [0, 0, 0.018 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([footPad, footPlate, thumbWheel], {
    name: 'col_tally_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(tiltOffset, {
    name: 'col_tally_head',
    type: 'box',
    parentNode: tiltOffset,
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