// Asset: quantum_processor_cube | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized sci-fi quantum processor cube with hollow chamber, hinged armored lid, and levitating gyroscopic qubit core.
// Rig: hinge_mechanism (lid_pivot -> lid_open_offset + core_pivot energy_core).

export const meta = {
  id: 'quantum_processor_cube',
  name: 'Quantum Processor Cube',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'activatable_trigger', 'customizable_colorway'],
  sceneTags: ['scifi', 'quantum', 'processor', 'cube', 'core', 'tech', 'trigger', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed quantum chamber for qubit core modules or energy pickups',
    top_stack: 'Top center of closed armored lid for stacking relays, scanners, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cryo_titanium',
      options: ['cryo_titanium', 'obsidian_gold', 'ceramic_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cubeSize: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 0.98,
      step: 0.04
    },
    heatsinkFins: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cryo Titanium Core',
      values: { colorway: 'cryo_titanium', accentColor: '', cubeSize: 0.76, heatsinkFins: 4, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Module',
      values: { colorway: 'ceramic_lab', accentColor: '', cubeSize: 0.56, heatsinkFins: 0, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Mainframe',
      values: { colorway: 'obsidian_gold', accentColor: '', cubeSize: 0.98, heatsinkFins: 6, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Overclock Core',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', cubeSize: 0.80, heatsinkFins: 4, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Calibration Cube',
      values: { colorway: 'ceramic_lab', accentColor: '#FF9E2C', cubeSize: 0.88, heatsinkFins: 2, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cryo_data_conduit',
    'quantum_relay_pylon',
    'holographic_diagnostic_pad',
    'magnetic_containment_cell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cryo_titanium', 'obsidian_gold', 'ceramic_lab'], 'cryo_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cubeSize = clamp(options.cubeSize, 0.56, 0.98, 0.76);
  const heatsinkFins = clampInt(Math.round(clamp(options.heatsinkFins, 0, 6, 4) / 2) * 2, 0, 6, 4);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cubeSize, heatsinkFins, openAmount, nightMode, scale: scaleVal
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
    cryo_titanium: { chassis: '#4B5768', rubber: '#282E38', metal: '#B8C4D0', gold: '#D4A24C', glass: '#8FD3F4', core: '#00E5FF' },
    obsidian_gold: { chassis: '#2D323D', rubber: '#1D2129', metal: '#7E8A99', gold: '#E5B24C', glass: '#7BC8F6', core: '#FF3B6B' },
    ceramic_lab:   { chassis: '#DCE4EC', rubber: '#3A414A', metal: '#9AA7B6', gold: '#D4A24C', glass: '#9CE0FF', core: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cryo_titanium;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const cubeW = cubeSize * S;
  const cubeD = cubeSize * S;
  const plinthH = 0.056 * S;
  const baseH = cubeSize * 0.68 * S;
  const lidH = cubeSize * 0.24 * S;
  const wallThick = Math.max(0.056 * S, cubeW * 0.115);
  const lidHingeY = plinthH + baseH;
  const lidHingeZ = -cubeD * 0.5;
  const cavityFloorY = plinthH + baseH * 0.26;
  const coreY = plinthH + baseH * 0.66;
  const rCore = Math.min(cubeW, cubeD) * 0.145;
  const rRingOuter = Math.min(cubeW, cubeD) * 0.255;
  const rRingInner = Math.min(cubeW, cubeD) * 0.195;
  const rBolt = 0.011 * S;
  const rPipe = 0.014 * S;
  const bevelSmooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, cubeW, cubeD, plinthH, baseH, lidH, wallThick,
    lidHingeY, lidHingeZ, cavityFloorY, coreY,
    rCore, rRingOuter, rRingInner, rBolt, rPipe,
    finCount: heatsinkFins, bevelSmooth
  });

  const matChassis = makeMat('mat_qcube_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.44,
    metalness: 0.18,
    hdrMetalness: 0.42,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_qcube_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_qcube_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matGold = makeMat('mat_qcube_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_qcube_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCore = makeMat('mat_qcube_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_qcube_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1420';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3C54';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i <= 18; i++) {
      const px = 18 + (i / 18) * (w - 36);
      const py = h * 0.58 + Math.sin(i * 0.85) * 16;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('Q-CORE 128Q', 18, 34, w - 36);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('15mK  LOCKED', 18, h - 18, w - 36);
  }, {
    width: 256,
    height: 128,
    roughness: 0.16,
    metalness: 0.08,
    transparent: false,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.24,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matTopBadge = makeCanvasDecal('mat_qcube_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1C2430';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy, w * 0.30, w * 0.13, Math.PI * 0.25, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy, w * 0.30, w * 0.13, -Math.PI * 0.25, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.30,
    metalness: 0.35,
    clipCircle: true
  });

  const matRearPlate = makeCanvasDecal('mat_qcube_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232A35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(18, 18, w - 36, 22);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('CRYO-BUS HV', 24, 34, w - 48);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('SN-QPC-01', 24, 68, w - 48);
  }, {
    width: 192,
    height: 96,
    roughness: 0.36,
    metalness: 0.22,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cryo_titanium;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_qcube_chassis) matByName.mat_qcube_chassis.color.set(p.chassis);
    if (matByName.mat_qcube_rubber) matByName.mat_qcube_rubber.color.set(p.rubber);
    if (matByName.mat_qcube_metal) matByName.mat_qcube_metal.color.set(p.metal);
    if (matByName.mat_qcube_gold) matByName.mat_qcube_gold.color.set(p.gold);
    if (matByName.mat_qcube_glass) matByName.mat_qcube_glass.color.set(p.glass);
    if (matByName.mat_qcube_core) {
      matByName.mat_qcube_core.color.set(cHex);
      setDayEmissive(matByName.mat_qcube_core, cHex, 0.32);
      setNightEmissive(matByName.mat_qcube_core, cHex, 1.45);
    }
    if (matByName.mat_qcube_screen) {
      setDayEmissive(matByName.mat_qcube_screen, cHex, 0.24);
      setNightEmissive(matByName.mat_qcube_screen, cHex, 0.95);
    }
  });

  // 1. Isolation Plinth & 4 Corner Shock-Absorbing Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cubeW * 0.90, L.plinthH * 0.72, L.cubeD * 0.90, 0.014 * S, 2, L.bevelSmooth, 1.04));
  const plinthMesh = markNamedPart(makeMesh('qcube_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.plinthH * 0.64, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.plinthH, 0.13 * S, 0.016 * S, 2, L.bevelSmooth));
  const cornerArmorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH * 0.94, 0.068 * S, 0.014 * S, 2, L.bevelSmooth));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`qcube_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.cubeW * 0.5 - 0.062 * S), L.plinthH * 0.5, sz * (L.cubeD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`qcube_corner_${tag}`, cornerArmorGeo, matRubber);
      bumper.position.set(sx * (L.cubeW * 0.5 - 0.016 * S), L.plinthH + L.baseH * 0.49, sz * (L.cubeD * 0.5 - 0.016 * S));
      animGroup.add(bumper);

      const bolt = makeMesh(`qcube_bolt_${tag}`, boltGeo, matGold);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.cubeW * 0.5 - 0.016 * S), L.plinthH + L.baseH * 0.80, sz * (L.cubeD * 0.5 + 0.018 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  cornerArmorGeo.dispose();
  boltGeo.dispose();

  // 2. Main Hollow Chassis Housing
  const baseGeo = makeRecessedPanel(L.cubeW, L.baseH, L.cubeD, L.wallThick, L.baseH * 0.74, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('qcube_chassis_base', baseGeo, matChassis));
  baseMesh.position.set(0, L.plinthH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Front Recessed Telemetry Bay + Display + Status LEDs + Magnetic Clasp
  const frontBayW = L.cubeW * 0.56;
  const frontBayH = L.baseH * 0.46;
  const frontBayD = 0.036 * S;
  const frontBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(frontBayW, frontBayH, frontBayD, 0.022 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }));
  const frontBay = markNamedPart(makeMesh('qcube_front_console', frontBayGeo, matMetal));
  frontBay.position.set(0, L.plinthH + L.baseH * 0.48, L.cubeD * 0.5 + 0.008 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  mountSurfaceDecal('qcube_front_screen', frontBay, matScreenDecal, [frontBayW - 0.056 * S, frontBayH - 0.054 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const ledGeo = makeRoundedBox(0.014 * S, frontBayH * 0.72, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const led = makeMesh(`qcube_front_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matCore, false);
    led.position.set(sx * (frontBayW * 0.5 + 0.028 * S), L.plinthH + L.baseH * 0.48, L.cubeD * 0.5 + 0.006 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.062 * S, 0.042 * S], [0.062 * S, 0.042 * S], [0.048 * S, -0.048 * S], [0, -0.068 * S], [-0.048 * S, -0.048 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const frontClasp = markNamedPart(makeMesh('qcube_front_clasp', claspGeo, matGold));
  frontClasp.position.set(0, L.lidHingeY - 0.048 * S, L.cubeD * 0.5 + 0.012 * S);
  animGroup.add(frontClasp);
  claspGeo.dispose();

  // Rear Cryo-Manifold & Coolant Pipes (Back-3/4 Polish)
  const rearBayW = L.cubeW * 0.52;
  const rearBayH = L.baseH * 0.42;
  const rearBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(rearBayW, rearBayH, 0.036 * S, 0.022 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' }));
  const rearBay = markNamedPart(makeMesh('qcube_rear_manifold', rearBayGeo, matMetal));
  rearBay.position.set(0, L.plinthH + L.baseH * 0.44, -L.cubeD * 0.5 - 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  mountSurfaceDecal('qcube_rear_serial', rearBay, matRearPlate, [rearBayW - 0.06 * S, rearBayH - 0.05 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  for (const sx of [-1, 1]) {
    const pipePts = [
      [sx * (rearBayW * 0.34), L.plinthH + L.baseH * 0.56, -L.cubeD * 0.5 - 0.012 * S],
      [sx * (rearBayW * 0.42), L.plinthH + L.baseH * 0.50, -L.cubeD * 0.5 - 0.056 * S],
      [sx * (rearBayW * 0.42), L.plinthH + L.baseH * 0.24, -L.cubeD * 0.5 - 0.056 * S],
      [sx * (rearBayW * 0.34), L.plinthH + L.baseH * 0.18, -L.cubeD * 0.5 + 0.008 * S]
    ];
    const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 14, 8, { profile: 'round', capEnds: true });
    const pipeMesh = makeMesh(`qcube_cryo_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matGold);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();
  }

  // Side Carrying Handles & Structure Knob: Heatsink Fin Arrays
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const handlePts = [
      [sx * (L.cubeW * 0.5 - 0.012 * S), L.plinthH + L.baseH * 0.78, -0.09 * S],
      [sx * (L.cubeW * 0.5 + 0.044 * S), L.plinthH + L.baseH * 0.78, -0.075 * S],
      [sx * (L.cubeW * 0.5 + 0.044 * S), L.plinthH + L.baseH * 0.78, 0.075 * S],
      [sx * (L.cubeW * 0.5 - 0.012 * S), L.plinthH + L.baseH * 0.78, 0.09 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 12, 8, { profile: 'round', capEnds: true });
    const handleMesh = makeMesh(`qcube_side_handle_${sideTag}`, handleGeo, matMetal);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    if (L.finCount > 0) {
      const finSpanY = L.baseH * 0.48;
      const finYStart = L.plinthH + L.baseH * 0.16;
      const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.018 * S, L.cubeD * 0.56, 0.005 * S, 1, 2.5));
      for (let i = 0; i < L.finCount; i++) {
        const fy = finYStart + (L.finCount > 1 ? (i / (L.finCount - 1)) * finSpanY : finSpanY * 0.5);
        const fin = makeMesh(`qcube_heatsink_${sideTag}_${i + 1}`, finGeo, matMetal);
        fin.position.set(sx * (L.cubeW * 0.5 + 0.015 * S), fy, 0);
        animGroup.add(fin);
      }
      finGeo.dispose();

      for (const sz of [-1, 1]) {
        const zPipe = sz * (L.cubeD * 0.19);
        makeStrutBetween(
          `qcube_heatpipe_${sideTag}_${sz > 0 ? 'f' : 'b'}`,
          [sx * (L.cubeW * 0.5 + 0.022 * S), finYStart - 0.012 * S, zPipe],
          [sx * (L.cubeW * 0.5 + 0.022 * S), finYStart + finSpanY + 0.012 * S, zPipe],
          0.010 * S,
          matGold,
          { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
  }

  // 3. Interior Chamber Pedestal, Busbars & Levitating Quantum Core (`core_pivot`)
  const pedProfile = [
    [0, 0],
    [L.rRingOuter * 0.78, 0],
    [L.rRingOuter * 0.72, 0.024 * S],
    [L.rRingOuter * 0.44, 0.036 * S],
    [L.rRingOuter * 0.36, 0.072 * S],
    [L.rRingOuter * 0.24, 0.082 * S],
    [0, 0.082 * S]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, 16));
  const pedMesh = markNamedPart(makeMesh('qcube_inner_pedestal', pedGeo, matGold));
  pedMesh.position.set(0, L.cavityFloorY - 0.006 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const innerHalf = L.cubeW * 0.5 - L.wallThick + 0.008 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `qcube_busbar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [sx * innerHalf, L.cavityFloorY + 0.018 * S, sz * innerHalf],
        [sx * (L.rRingOuter * 0.48), L.cavityFloorY + 0.044 * S, sz * (L.rRingOuter * 0.48)],
        0.010 * S,
        matGold,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  const crystalMesh = markNamedPart(makeMesh('qcube_qubit_crystal', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.014 * S, 8, 24);
  const outerRing = markNamedPart(makeMesh('qcube_gimbal_outer', outerRingGeo, matGold));
  outerRing.rotation.set(0.42, 0.0, 0.32);
  outerRing.userData.allowFloat = true;
  corePivot.add(outerRing);
  outerRingGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.011 * S, 8, 20);
  const innerRing = markNamedPart(makeMesh('qcube_gimbal_inner', innerRingGeo, matMetal));
  innerRing.rotation.set(-0.55, 0.40, -0.25);
  innerRing.userData.allowFloat = true;
  corePivot.add(innerRing);
  innerRingGeo.dispose();

  const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const qNode = makeMesh(`qcube_qubit_node_${i + 1}`, nodeGeo, matCore, false);
    qNode.position.set(Math.cos(ang) * L.rRingOuter, 0, Math.sin(ang) * L.rRingOuter);
    qNode.userData.allowFloat = true;
    outerRing.add(qNode);
  }
  nodeGeo.dispose();

  // 4. Hinged Armored Lid (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Twin Rear Hinge Knuckles bridging lid & rear rim
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.048 * S, 0.010 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`qcube_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sx * (L.cubeW * 0.28), 0, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Hollow downward-opening lid shell so levitating core never clips when closed
  const lidShellGeo = makeRecessedPanel(L.cubeW * 0.99, L.lidH, L.cubeD * 0.99, L.wallThick * 0.92, L.lidH * 0.68, 0.018 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('qcube_armored_lid', lidShellGeo, matChassis));
  lidMesh.position.set(0, L.lidH * 0.5, L.cubeD * 0.5);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  // Top-Down Hero Detail: Armored Crown Ring, Smoked Sapphire Viewport, 4 Corner Latches & Emblem
  const rBezel = Math.min(L.cubeW, L.cubeD) * 0.30;
  const crownProfile = [
    [0, 0],
    [rBezel * 1.06, 0],
    [rBezel * 1.02, 0.022 * S],
    [rBezel * 0.86, 0.032 * S],
    [rBezel * 0.72, 0.022 * S],
    [0, 0.022 * S]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile(crownProfile, 8));
  const crownMesh = markNamedPart(makeMesh('qcube_lid_crown', crownGeo, matMetal));
  crownMesh.position.set(0, L.lidH - 0.004 * S, L.cubeD * 0.5);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  const domeProfile = [
    [0, 0],
    [rBezel * 0.74, 0],
    [rBezel * 0.66, 0.022 * S],
    [rBezel * 0.38, 0.036 * S],
    [0, 0.040 * S]
  ];
  const domeGeo = makeLatheProfile(domeProfile, 16);
  const domeMesh = markNamedPart(makeMesh('qcube_lid_viewport', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.lidH + 0.012 * S, L.cubeD * 0.5);
  lidOffset.add(domeMesh);
  domeGeo.dispose();

  mountSurfaceDecal('qcube_top_emblem', crownMesh, matTopBadge, [rBezel * 1.15, rBezel * 1.15], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.030 * S, 0.088 * S, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const latch = makeMesh(`qcube_lid_latch_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, latchGeo, matGold);
      latch.position.set(sx * (L.cubeW * 0.37), L.lidH + 0.004 * S, L.cubeD * 0.5 + sz * (L.cubeD * 0.35));
      latch.rotation.y = sx * sz * (Math.PI * 0.25);
      lidOffset.add(latch);
    }
  }
  latchGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.084 * S, 0.024 * S, 0.007 * S, 1, 2.5));
  const lidHasp = markNamedPart(makeMesh('qcube_lid_hasp', haspGeo, matGold));
  lidHasp.position.set(0, -0.010 * S, L.cubeD + 0.014 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // 5. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.052 * S, L.cubeD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_qcube_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_qcube_lid',
    type: 'box',
    parentNode: lidOffset,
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