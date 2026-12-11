// Asset: laboratory_safety_shower | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical ANSI Z358.1 emergency drench shower & eyewash station with articulated lever, push paddle, and flip dust caps.
// Rig: hinge_mechanism (lever_pivot, lid_pivot, eyewash_paddle_pivot) | Alignment: bottom-only

export const meta = {
  id: 'laboratory_safety_shower',
  name: 'Laboratory Safety Shower',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'emergency_drench',
    'eyewash_station',
    'interactive_lever',
    'customizable_colorway'
  ],
  sceneTags: ['laboratory', 'safety', 'shower', 'eyewash', 'clinical', 'emergency', 'hospital', 'fixture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Eyewash basin center for rinsing VFX or water spray attachment',
    overhead_nozzle_fx: 'Underside center of drench shower head for overhead deluge water VFX',
    wall_mount: 'Rear standpipe wall-anchor bracket for flush lab plumbing attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'ansi_green', 'clinical_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    showerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.25,
      min: 2.05,
      max: 2.45,
      step: 0.05
    },
    hasEyewashStation: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAlarmBeacon: {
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
      label: 'ANSI Safety Yellow Station',
      values: {
        colorway: 'safety_yellow',
        accentColor: '',
        showerHeight: 2.25,
        hasEyewashStation: true,
        hasAlarmBeacon: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Clinical Drench',
      values: {
        colorway: 'clinical_steel',
        accentColor: '',
        showerHeight: 2.05,
        hasEyewashStation: false,
        hasAlarmBeacon: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Activated Green Unit',
      values: {
        colorway: 'ansi_green',
        accentColor: '',
        showerHeight: 2.45,
        hasEyewashStation: true,
        hasAlarmBeacon: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Emergency Alarm Active',
      values: {
        colorway: 'safety_yellow',
        accentColor: '#FF3B30',
        showerHeight: 2.30,
        hasEyewashStation: true,
        hasAlarmBeacon: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Standard Eyewash Combo',
      values: {
        colorway: 'ansi_green',
        accentColor: '#00E5FF',
        showerHeight: 2.20,
        hasEyewashStation: true,
        hasAlarmBeacon: false,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'lab_fume_hood',
    'biohazard_waste_bin',
    'clinical_lab_workbench',
    'emergency_first_aid_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'ansi_green', 'clinical_steel'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const showerHeight = clamp(options.showerHeight, 2.05, 2.45, 2.25);
  const hasEyewashStation = options.hasEyewashStation !== undefined ? Boolean(options.hasEyewashStation) : true;
  const hasAlarmBeacon = options.hasAlarmBeacon !== undefined ? Boolean(options.hasAlarmBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    showerHeight,
    hasEyewashStation,
    hasAlarmBeacon,
    openAmount,
    nightMode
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
    safety_yellow: {
      pipe: '#F2B705',
      accent: '#1F9D55',
      bowl: '#F5C419',
      steel: '#C4CFD9',
      brass: '#D4A24C',
      rubber: '#2E353E',
      glow: '#FF3B30',
      signBg: '#1C8A4B'
    },
    ansi_green: {
      pipe: '#238C55',
      accent: '#F5C518',
      bowl: '#C8D3DC',
      steel: '#C8D3DC',
      brass: '#CFA049',
      rubber: '#2B323A',
      glow: '#FF9E2C',
      signBg: '#197D45'
    },
    clinical_steel: {
      pipe: '#C8D3DD',
      accent: '#24A159',
      bowl: '#EEF3F8',
      steel: '#B8C4D0',
      brass: '#D1A14E',
      rubber: '#343D47',
      glow: '#00E5FF',
      signBg: '#1D8B4E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const pipeZ = -0.22 * S;
  const showerZ = 0.28 * S;
  const bowlZ = 0.14 * S;
  const showerH = showerHeight * S;
  const valveY = showerH - 0.14 * S;
  const headTopY = showerH - 0.04 * S;
  const headBotY = showerH - 0.21 * S;
  const eyewashY = 0.98 * S;
  const signY = 1.58 * S;
  const rPipe = 0.026 * S;
  const rFlange = 0.115 * S;
  const rHead = 0.128 * S;
  const rBowl = 0.155 * S;
  const rGauge = 0.046 * S;
  const rDome = 0.056 * S;
  const sm = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, pipeZ, showerZ, bowlZ, showerH, valveY, headTopY, headBotY,
    eyewashY, signY, rPipe, rFlange, rHead, rBowl, rGauge, rDome,
    hasEyewashStation, hasAlarmBeacon,
    padW: 0.62 * S,
    padD: 0.86 * S,
    padH: 0.028 * S,
    flangeH: 0.036 * S,
    pullRodX: 0.16 * S,
    pullRodBotY: 1.56 * S
  });

  const matPipe = makeMat('mat_shower_pipe', 'primary_surface', {
    color: pal.pipe,
    roughness: 0.40,
    metalness: 0.10,
    clearcoat: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matAccent = makeMat('mat_shower_accent', 'secondary_trim', {
    color: pal.accent,
    roughness: 0.36,
    metalness: 0.06,
    clearcoat: 0.18
  });
  const matBowl = makeMat('mat_shower_bowl', 'primary_surface', {
    color: pal.bowl,
    roughness: 0.32,
    metalness: colorway === 'safety_yellow' ? 0.08 : 0.42,
    hdrMetalness: colorway === 'safety_yellow' ? 0.12 : 0.82
  });
  const matSteel = makeMat('mat_shower_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_shower_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_shower_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_shower_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeaconGlow = makeMat('mat_shower_beacon_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matSignLed = makeMat('mat_shower_sign_led', 'emissive_core', {
    color: '#4CFF91',
    roughness: 0.16,
    metalness: 0.06,
    emissive: '#4CFF91',
    emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: '#4CFF91',
    dayEmissiveIntensity: 0.18,
    nightEmissive: '#4CFF91',
    nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shower_pipe) matByName.mat_shower_pipe.color.set(p.pipe);
    if (matByName.mat_shower_accent) matByName.mat_shower_accent.color.set(p.accent);
    if (matByName.mat_shower_bowl) matByName.mat_shower_bowl.color.set(p.bowl);
    if (matByName.mat_shower_steel) matByName.mat_shower_steel.color.set(p.steel);
    if (matByName.mat_shower_brass) matByName.mat_shower_brass.color.set(p.brass);
    if (matByName.mat_shower_rubber) matByName.mat_shower_rubber.color.set(p.rubber);
    if (matByName.mat_shower_beacon_glow) {
      matByName.mat_shower_beacon_glow.color.set(g);
      setDayEmissive(matByName.mat_shower_beacon_glow, g, 0.24);
      setNightEmissive(matByName.mat_shower_beacon_glow, g, 1.65);
    }
    if (matByName.mat_shower_sign_led) {
      setDayEmissive(matByName.mat_shower_sign_led, '#4CFF91', 0.18);
      setNightEmissive(matByName.mat_shower_sign_led, '#4CFF91', 1.25);
    }
  });

  // 1. Floor Drain Pad, Grate & Standpipe Flange
  const padMesh = markNamedPart(makeMesh(
    'shower_floor_pad',
    makeRoundedBox(L.padW, L.padH, L.padD, 0.014 * S, 2, sm),
    matRubber
  ));
  padMesh.position.set(0, L.padH * 0.5, 0.06 * S);
  animGroup.add(padMesh);

  const grateW = 0.44 * S;
  const grateD = 0.44 * S;
  const grateMesh = markNamedPart(makeMesh(
    'shower_drain_grate',
    makeRecessedPanel(grateW, 0.022 * S, grateD, 0.032 * S, 0.015 * S, 0.005 * S, { upAxis: '+y' }),
    matSteel
  ));
  grateMesh.position.set(0, L.padH + 0.008 * S, L.showerZ - 0.02 * S);
  animGroup.add(grateMesh);

  const slatGeo = makeRoundedBox(grateW - 0.072 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.4);
  for (let i = -3; i <= 3; i++) {
    const slat = makeMesh(`drain_grate_slat_${i + 4}`, slatGeo, matSteel);
    slat.position.set(0, L.padH + 0.013 * S, L.showerZ - 0.02 * S + i * 0.052 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, 0.018 * S],
    [L.rFlange * 0.62, 0.024 * S],
    [L.rPipe * 1.48, L.flangeH],
    [L.rPipe * 1.38, L.flangeH + 0.045 * S],
    [0, L.flangeH + 0.045 * S]
  ], 16);
  const flangeMesh = markNamedPart(makeMesh('standpipe_floor_flange', flangeGeo, matPipe));
  flangeMesh.position.set(0, L.padH - 0.004 * S, L.pipeZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.018 * S, 6);
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const bolt = makeMesh(`flange_bolt_${b + 1}`, boltGeo, matSteel);
    bolt.position.set(
      Math.cos(ang) * (L.rFlange * 0.78),
      L.padH + 0.018 * S,
      L.pipeZ + Math.sin(ang) * (L.rFlange * 0.78)
    );
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Vertical Standpipe, Couplings & Rear Plumbing Details
  const pipeTopY = L.hasAlarmBeacon ? L.showerH + 0.14 * S : L.showerH + 0.03 * S;
  const standpipeGeo = makeLatheProfile([
    [0, 0.02 * S],
    [L.rPipe, 0.02 * S],
    [L.rPipe, pipeTopY],
    [0, pipeTopY]
  ], 14);
  const standpipeMesh = markNamedPart(makeMesh('standpipe_column', standpipeGeo, matPipe));
  standpipeMesh.position.set(0, 0, L.pipeZ);
  animGroup.add(standpipeMesh);
  standpipeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rPipe * 1.48, -0.028 * S],
    [L.rPipe * 1.56, -0.018 * S],
    [L.rPipe * 1.56, 0.018 * S],
    [L.rPipe * 1.48, 0.028 * S],
    [0, 0.028 * S]
  ], 14);
  for (const [cIdx, cy] of [[1, 0.44 * S], [2, L.eyewashY], [3, 1.56 * S], [4, L.valveY]]) {
    const collar = makeMesh(`standpipe_collar_${cIdx}`, collarGeo, matSteel);
    collar.position.set(0, cy, L.pipeZ);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // Rear cold-water supply inlet + shutoff wheel + pressure gauge + wall anchor brackets (Back 3/4 polish)
  const supplyElbowGeo = makeTaperedTube([
    [0, 0.44 * S, L.pipeZ],
    [0, 0.44 * S, L.pipeZ - 0.11 * S],
    [0, 0.34 * S, L.pipeZ - 0.13 * S],
    [0, 0.02 * S, L.pipeZ - 0.13 * S]
  ], 0.019 * S, 14, 10, { capEnds: true });
  const supplyElbow = markNamedPart(makeMesh('rear_supply_inlet', supplyElbowGeo, matSteel));
  animGroup.add(supplyElbow);
  supplyElbowGeo.dispose();

  const gateBody = makeMesh('rear_shutoff_valve_body', makeRoundedBox(0.058 * S, 0.064 * S, 0.058 * S, 0.010 * S, 2, 2.4), matBrass);
  gateBody.position.set(0, 0.28 * S, L.pipeZ - 0.13 * S);
  const wheelStem = makeMesh('rear_valve_stem', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.045 * S, 8), matBrass);
  wheelStem.rotation.x = Math.PI / 2;
  wheelStem.position.set(0, 0.28 * S, L.pipeZ - 0.165 * S);
  const wheelRim = makeMesh('rear_shutoff_wheel', new THREE.TorusGeometry(0.044 * S, 0.008 * S, 8, 16), matAccent);
  wheelRim.position.set(0, 0.28 * S, L.pipeZ - 0.188 * S);
  animGroup.add(gateBody, wheelStem, wheelRim);

  const gaugeStem = makeMesh('pressure_gauge_stem', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.05 * S, 8), matBrass);
  gaugeStem.rotation.x = Math.PI / 2;
  gaugeStem.position.set(0, 1.32 * S, L.pipeZ - 0.042 * S);
  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rGauge, -0.016 * S],
    [L.rGauge, 0.016 * S],
    [L.rGauge * 0.88, 0.020 * S],
    [0, 0.020 * S]
  ], 18);
  const gaugeBody = markNamedPart(makeMesh('rear_pressure_gauge', gaugeBodyGeo, matBrass));
  gaugeBody.rotation.x = -Math.PI / 2;
  gaugeBody.position.set(0, 1.32 * S, L.pipeZ - 0.072 * S);
  animGroup.add(gaugeStem, gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
    ctx2d.strokeStyle = '#2B323A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1F9D55';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.85, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E53E3E';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.75, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1A202C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + 56, w * 0.5);
    ctx2d.strokeStyle = '#E53E3E';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + 42, cy - 38);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B323A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.05 });

  mountSurfaceDecal('rear_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  for (const [wIdx, wy] of [[1, 0.74 * S], [2, 1.56 * S]]) {
    makeStrutBetween(
      `wall_brace_strut_${wIdx}`,
      [0, wy, L.pipeZ - 0.01 * S],
      [0, wy, L.pipeZ - 0.135 * S],
      0.014 * S,
      matSteel,
      { parent: animGroup, embed: 0.01 * S }
    );
    const plate = makeMesh(`wall_anchor_plate_${wIdx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.016 * S, 0.006 * S, 1, 2.6)), matSteel);
    plate.position.set(0, wy, L.pipeZ - 0.14 * S);
    animGroup.add(plate);
  }

  // 3. Overhead Deluge Arm, Ball Valve, Pull Rod & Bell Shower Head
  const armGeo = makeTaperedTube([
    [0, L.valveY, L.pipeZ],
    [0, L.valveY, L.pipeZ + 0.24 * S],
    [0, L.valveY, L.showerZ - 0.05 * S],
    [0, L.valveY - 0.03 * S, L.showerZ],
    [0, L.headTopY - 0.01 * S, L.showerZ]
  ], L.rPipe * 0.92, 18, 12, { capEnds: true });
  const armMesh = markNamedPart(makeMesh('overhead_supply_arm', armGeo, matPipe));
  animGroup.add(armMesh);
  armGeo.dispose();

  const valveBlock = markNamedPart(makeMesh(
    'overhead_ball_valve',
    bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.084 * S, 0.105 * S, 0.014 * S, 2, sm)),
    matBrass
  ));
  valveBlock.position.set(0, L.valveY, L.pipeZ + 0.15 * S);
  animGroup.add(valveBlock);

  const headGeo = makeLatheProfile([
    [0, 0],
    [L.rHead * 0.88, 0],
    [L.rHead, 0.016 * S],
    [L.rHead * 0.96, 0.038 * S],
    [L.rHead * 0.56, 0.105 * S],
    [L.rPipe * 1.45, 0.148 * S],
    [L.rPipe * 1.45, 0.172 * S],
    [0, 0.172 * S]
  ], 22);
  const headMesh = markNamedPart(makeMesh('drench_shower_head', headGeo, matAccent));
  headMesh.position.set(0, L.headBotY, L.showerZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const diffuserMesh = makeMesh(
    'drench_spray_diffuser',
    new THREE.CylinderGeometry(L.rHead * 0.78, L.rHead * 0.78, 0.014 * S, 18),
    matSteel
  );
  diffuserMesh.position.set(0, L.headBotY - 0.002 * S, L.showerZ);
  animGroup.add(diffuserMesh);

  // Articulated Pull Lever & Triangular Handle (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.044 * S, L.valveY, L.pipeZ + 0.15 * S], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 48] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 0.62, 0, 0] });

  const leverArm = makeMesh(
    'valve_lever_arm',
    bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6)),
    matSteel
  );
  leverArm.position.set(0.062 * S, 0, 0);
  leverOff.add(leverArm);

  const rodLen = L.valveY - L.pullRodBotY;
  const pullRod = markNamedPart(makeMesh(
    'shower_pull_rod',
    new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, rodLen, 8),
    matSteel
  ));
  pullRod.position.set(0.118 * S, -rodLen * 0.5, 0);
  leverOff.add(pullRod);

  const triTopY = -rodLen;
  const triW = 0.095 * S;
  const triH = 0.145 * S;
  const triGeo = makeTaperedTube([
    [0.118 * S, triTopY + 0.008 * S, 0],
    [0.118 * S + triW, triTopY - triH, 0],
    [0.118 * S - triW, triTopY - triH, 0],
    [0.118 * S, triTopY + 0.008 * S, 0]
  ], 0.010 * S, 18, 10, { closed: true });
  const pullTriangle = markNamedPart(makeMesh('shower_pull_triangle', triGeo, matPipe));
  leverOff.add(pullTriangle);
  triGeo.dispose();

  const gripSleeve = makeMesh(
    'pull_handle_grip',
    makeRoundedBox(triW * 1.45, 0.024 * S, 0.024 * S, 0.009 * S, 2, 2.4),
    matAccent
  );
  gripSleeve.position.set(0.118 * S, triTopY - triH, 0);
  leverOff.add(gripSleeve);

  // 4. ANSI Safety Shower & Eyewash Signboard
  const signW = 0.34 * S;
  const signH = 0.22 * S;
  const signD = 0.024 * S;
  const signBoard = markNamedPart(makeMesh(
    'safety_sign_board',
    bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.009 * S, 2, sm)),
    matAccent
  ));
  signBoard.position.set(0, L.signY, L.pipeZ + L.rPipe + signD * 0.5 + 0.006 * S);
  animGroup.add(signBoard);

  for (const sy of [-0.068 * S, 0.068 * S]) {
    const clampBand = makeMesh(
      `sign_clamp_${sy > 0 ? 'top' : 'bot'}`,
      makeRoundedBox(0.088 * S, 0.024 * S, 0.068 * S, 0.006 * S, 1, 2.4),
      matSteel
    );
    clampBand.position.set(0, L.signY + sy, L.pipeZ + 0.006 * S);
    animGroup.add(clampBand);
  }

  const signLedStrip = makeMesh(
    'safety_sign_led_strip',
    makeRoundedBox(signW * 0.86, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4),
    matSignLed,
    false
  );
  signLedStrip.position.set(0, L.signY + signH * 0.5 + 0.005 * S, L.pipeZ + L.rPipe + signD * 0.5 + 0.006 * S);
  animGroup.add(signLedStrip);

  const matSignDecal = makeCanvasDecal('mat_safety_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Emergency cross badge
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(54, 72, 26, 78);
    ctx2d.fillRect(28, 98, 78, 26);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SAFETY SHOWER', 132, 108, w - 168);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillStyle = '#FFF5B8';
    ctx2d.fillText('& EYEWASH', 132, 158, w - 168);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#E6FFFA';
    ctx2d.fillText('PULL HANDLE  •  PUSH PADDLE', 132, 202, w - 168);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.06 });

  mountSurfaceDecal('safety_sign_front_decal', signBoard, matSignDecal, [signW * 0.92, signH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Eyewash Bowl, Twin Aerator Nozzles, Flip Dust Caps & Push Paddle
  if (L.hasEyewashStation) {
    const feedGeo = makeTaperedTube([
      [0, L.eyewashY, L.pipeZ],
      [0, L.eyewashY, L.bowlZ - 0.02 * S],
      [0, L.eyewashY + 0.04 * S, L.bowlZ]
    ], 0.018 * S, 12, 10, { capEnds: true });
    const feedPipe = makeMesh('eyewash_supply_pipe', feedGeo, matPipe);
    animGroup.add(feedPipe);
    feedGeo.dispose();

    const drainGeo = makeTaperedTube([
      [0, L.eyewashY - 0.02 * S, L.bowlZ],
      [0, L.eyewashY - 0.14 * S, L.bowlZ],
      [0, L.eyewashY - 0.17 * S, L.bowlZ - 0.16 * S],
      [0, L.eyewashY - 0.17 * S, L.pipeZ]
    ], 0.017 * S, 14, 10, { capEnds: true });
    const drainPipe = makeMesh('eyewash_drain_trap', drainGeo, matSteel);
    animGroup.add(drainPipe);
    drainGeo.dispose();

    // Double-walled concave eyewash basin (watertight closed lathe)
    const bowlGeo = makeLatheProfile([
      [0, -0.022 * S],
      [0.045 * S, -0.022 * S],
      [L.rBowl * 0.78, 0.006 * S],
      [L.rBowl, 0.058 * S],
      [L.rBowl * 1.03, 0.078 * S],
      [L.rBowl * 0.94, 0.084 * S],
      [L.rBowl * 0.86, 0.072 * S],
      [L.rBowl * 0.64, 0.014 * S],
      [0.032 * S, 0.004 * S],
      [0, 0.004 * S]
    ], 24);
    const bowlMesh = markNamedPart(makeMesh('eyewash_basin_bowl', bowlGeo, matBowl));
    bowlMesh.position.set(0, L.eyewashY + 0.018 * S, L.bowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const strainer = makeMesh('eyewash_drain_strainer', new THREE.CylinderGeometry(0.030 * S, 0.028 * S, 0.008 * S, 12), matSteel);
    strainer.position.set(0, L.eyewashY + 0.023 * S, L.bowlZ);
    animGroup.add(strainer);

    const manifoldBar = makeMesh('eyewash_nozzle_manifold', makeRoundedBox(0.145 * S, 0.024 * S, 0.026 * S, 0.008 * S, 2, 2.4), matBrass);
    manifoldBar.position.set(0, L.eyewashY + 0.062 * S, L.bowlZ - 0.025 * S);
    animGroup.add(manifoldBar);

    const nozGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.018 * S, 0.026 * S],
      [0.022 * S, 0.042 * S],
      [0, 0.042 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
      const noz = makeMesh(`eyewash_nozzle_${sgn > 0 ? 'l' : 'r'}`, nozGeo, matSteel);
      noz.position.set(sgn * 0.056 * S, L.eyewashY + 0.068 * S, L.bowlZ - 0.020 * S);
      noz.rotation.x = 0.22;
      animGroup.add(noz);
    }
    nozGeo.dispose();

    // Flip-open eyewash dust covers on lid_pivot (Zeroed Rest Pose, opens around -X)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.eyewashY + 0.106 * S, L.bowlZ - 0.036 * S], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

    const capTieBar = makeMesh('eyewash_cap_hinge_bar', makeRoundedBox(0.138 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4), matSteel);
    capTieBar.position.set(0, 0, 0);
    lidOff.add(capTieBar);

    const capGeo = makeLatheProfile([
      [0, 0],
      [0.025 * S, 0],
      [0.025 * S, 0.014 * S],
      [0.018 * S, 0.020 * S],
      [0, 0.020 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
      const cap = makeMesh(`eyewash_dust_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matAccent);
      cap.position.set(sgn * 0.056 * S, -0.002 * S, 0.024 * S);
      lidOff.add(cap);
    }
    capGeo.dispose();

    // Right-side Eyewash Push Flag Paddle (Zeroed Rest Pose)
    const ewValve = makeMesh('eyewash_valve_block', makeRoundedBox(0.052 * S, 0.046 * S, 0.052 * S, 0.008 * S, 1, 2.4), matBrass);
    ewValve.position.set(-L.rBowl - 0.026 * S, L.eyewashY + 0.048 * S, L.bowlZ - 0.015 * S);
    animGroup.add(ewValve);

    const paddlePivot = markNamedPart(mountPivotAtLocal('eyewash_paddle_pivot', animGroup, [-L.rBowl - 0.048 * S, L.eyewashY + 0.058 * S, L.bowlZ - 0.015 * S], {
      role: 'push_paddle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 38] },
      defaultOpenRatio: openAmount
    }));
    const paddleOff = makeOffsetGroup(paddlePivot, 'eyewash_paddle_offset', { rot: [openAmount * 0.55, 0, 0] });

    const paddleStem = makeMesh('eyewash_paddle_stem', makeRoundedBox(0.036 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.4), matSteel);
    paddleStem.position.set(-0.016 * S, 0.012 * S, 0);
    const paddlePlate = markNamedPart(makeMesh(
      'eyewash_push_paddle',
      bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.105 * S, 0.016 * S, 0.006 * S, 2, sm)),
      matAccent
    ));
    paddlePlate.position.set(-0.052 * S, 0.068 * S, 0);
    paddleOff.add(paddleStem, paddlePlate);

    const matPushDecal = makeCanvasDecal('mat_push_paddle_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.accent;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PUSH', w * 0.5, h * 0.58, w - 40);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.04 });

    mountSurfaceDecal('eyewash_push_decal', paddlePlate, matPushDecal, [0.098 * S, 0.088 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: paddleOff
    });
  }

  // 6. Optional Top Emergency Strobe Beacon, Alarm Horn & Rear Conduit
  if (L.hasAlarmBeacon) {
    const jboxY = L.showerH + 0.14 * S;
    const jbox = markNamedPart(makeMesh(
      'alarm_junction_box',
      bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.072 * S, 0.115 * S, 0.012 * S, 2, sm)),
      matRubber
    ));
    jbox.position.set(0, jboxY, L.pipeZ);
    animGroup.add(jbox);

    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rDome * 1.12, 0],
      [L.rDome * 1.12, 0.024 * S],
      [L.rDome * 0.96, 0.032 * S],
      [0, 0.032 * S]
    ], 16);
    const beaconBase = makeMesh('alarm_beacon_base', beaconBaseGeo, matSteel);
    beaconBase.position.set(0, jboxY + 0.032 * S, L.pipeZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0],
      [L.rDome * 0.55, 0],
      [L.rDome * 0.48, 0.078 * S],
      [0, 0.088 * S]
    ], 14);
    const beaconCore = markNamedPart(makeMesh('alarm_strobe_core', coreGeo, matBeaconGlow, false));
    beaconCore.position.set(0, jboxY + 0.056 * S, L.pipeZ);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rDome, 0],
      [L.rDome * 0.96, 0.078 * S],
      [L.rDome * 0.68, 0.112 * S],
      [0, 0.122 * S]
    ], 18);
    const beaconDome = markNamedPart(makeMesh('alarm_strobe_dome', domeGeo, matGlass, false));
    beaconDome.position.set(0, jboxY + 0.058 * S, L.pipeZ);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const hornGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.026 * S, 0.032 * S],
      [0.044 * S, 0.068 * S],
      [0, 0.068 * S]
    ], 14);
    const alarmHorn = makeMesh('alarm_siren_horn', hornGeo, matAccent);
    alarmHorn.rotation.z = -Math.PI * 0.5;
    alarmHorn.position.set(0.055 * S, jboxY, L.pipeZ);
    animGroup.add(alarmHorn);
    hornGeo.dispose();

    const conduitGeo = makeTaperedTube([
      [-0.035 * S, jboxY - 0.02 * S, L.pipeZ - 0.038 * S],
      [-0.042 * S, jboxY - 0.08 * S, L.pipeZ - 0.046 * S],
      [-0.042 * S, 0.48 * S, L.pipeZ - 0.046 * S],
      [-0.020 * S, 0.44 * S, L.pipeZ - 0.095 * S]
    ], 0.0085 * S, 16, 8, { capEnds: true });
    const conduitMesh = makeMesh('alarm_power_conduit', conduitGeo, matSteel);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.hasEyewashStation ? L.eyewashY + 0.055 * S : 0.85 * S, L.hasEyewashStation ? L.bowlZ : 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('overhead_nozzle_fx', animGroup, [0, L.headBotY, L.showerZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('wall_mount', animGroup, [0, 1.56 * S, L.pipeZ - 0.148 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_safety_shower_main',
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