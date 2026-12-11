// Asset: retro_theremin | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'retro_theremin',
  name: 'Retro Analog Theremin',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'customizable_colorway', 'night_emissive'],
  sceneTags: ['retro', 'theremin', 'music', 'synthesizer', 'analog', 'sci_fi', 'prop', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the theremin cabinet for sheet music clips or small studio props',
    pitch_field: 'Tip of the vertical pitch antenna for electromagnetic wave or musical note VFX',
    volume_field: 'Center of the horizontal volume loop for reactive audio aura VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_studio',
      options: ['walnut_studio', 'bakelite_noir', 'atomic_turquoise']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    hasStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVacuumTubes: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Walnut Studio Theremin',
      values: {
        colorway: 'walnut_studio',
        accentColor: '',
        cabinetWidth: 0.48,
        hasStand: true,
        hasVacuumTubes: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Tabletop Solid-State',
      values: {
        colorway: 'bakelite_noir',
        accentColor: '',
        cabinetWidth: 0.38,
        hasStand: false,
        hasVacuumTubes: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Concert Theremin',
      values: {
        colorway: 'walnut_studio',
        accentColor: '#FF9E2C',
        cabinetWidth: 0.62,
        hasStand: true,
        hasVacuumTubes: true,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Noir Studio Night Session',
      values: {
        colorway: 'bakelite_noir',
        accentColor: '#00E5FF',
        cabinetWidth: 0.50,
        hasStand: true,
        hasVacuumTubes: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Atomic Tabletop Tube Edition',
      values: {
        colorway: 'atomic_turquoise',
        accentColor: '#FF3B6B',
        cabinetWidth: 0.54,
        hasStand: false,
        hasVacuumTubes: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'vintage_tube_amplifier',
    'reel_to_reel_recorder',
    'retro_oscilloscope_monitor',
    'studio_condenser_microphone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_studio', 'bakelite_noir', 'atomic_turquoise'], 'walnut_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.38, 0.62, 0.48);
  const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
  const hasVacuumTubes = options.hasVacuumTubes !== undefined ? Boolean(options.hasVacuumTubes) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasStand, hasVacuumTubes, nightMode, scale: scaleVal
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
    walnut_studio: {
      wood: '#7E4E2B',
      cheek: '#5B3419',
      panel: '#2A2F36',
      chrome: '#C8D2DC',
      brass: '#D4A24C',
      rubber: '#262A30',
      glow: '#FF9E2C'
    },
    bakelite_noir: {
      wood: '#333840',
      cheek: '#22262C',
      panel: '#1E2228',
      chrome: '#CFD8E2',
      brass: '#C99A48',
      rubber: '#1A1D22',
      glow: '#00E5FF'
    },
    atomic_turquoise: {
      wood: '#2F8F9D',
      cheek: '#EAE0CC',
      panel: '#29323B',
      chrome: '#D4DDE6',
      brass: '#E2B454',
      rubber: '#2B3038',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.145 * S;
  const cabD = 0.24 * S;
  const cheekW = 0.028 * S;
  const footH = 0.026 * S;
  const standH = hasStand ? 0.74 * S : footH;
  const cabBotY = standH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const pitchRodH = 0.45 * S;
  const rPitchRod = 0.0055 * S;
  const rPitchBall = 0.015 * S;
  const rVolTube = 0.0052 * S;
  const volReachX = 0.23 * S;
  const volLoopHalfZ = 0.078 * S;
  const rStandPole = 0.016 * S;
  const rStandLeg = 0.011 * S;
  const standSpread = 0.29 * S;
  const rKnob = 0.019 * S;
  const rTubeGlass = 0.015 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, cheekW, footH, standH,
    cabBotY, cabCenterY, cabTopY,
    pitchRodH, rPitchRod, rPitchBall, rVolTube,
    volReachX, volLoopHalfZ, rStandPole, rStandLeg, standSpread,
    rKnob, rTubeGlass
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matWood = makeMat('mat_theremin_wood', 'wood_natural', {
    color: pal.wood,
    roughness: colorway === 'walnut_studio' ? 0.72 : 0.44,
    metalness: 0.03
  });
  const matCheek = makeMat('mat_theremin_cheek', 'wood_natural', {
    color: pal.cheek,
    roughness: colorway === 'walnut_studio' ? 0.68 : 0.42,
    metalness: 0.03
  });
  const matPanel = makeMat('mat_theremin_panel', 'secondary_trim', {
    color: pal.panel,
    roughness: 0.46,
    metalness: 0.26,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_theremin_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_theremin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_theremin_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_theremin_glass', 'glass_clear', {
    color: '#D8EEF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matGlow = makeMat('mat_theremin_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_studio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_theremin_wood) matByName.mat_theremin_wood.color.set(p.wood);
    if (matByName.mat_theremin_cheek) matByName.mat_theremin_cheek.color.set(p.cheek);
    if (matByName.mat_theremin_panel) matByName.mat_theremin_panel.color.set(p.panel);
    if (matByName.mat_theremin_chrome) matByName.mat_theremin_chrome.color.set(p.chrome);
    if (matByName.mat_theremin_brass) matByName.mat_theremin_brass.color.set(p.brass);
    if (matByName.mat_theremin_rubber) matByName.mat_theremin_rubber.color.set(p.rubber);
    if (matByName.mat_theremin_glow) {
      matByName.mat_theremin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_theremin_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_theremin_glow, gHex, 1.45);
    }
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cabCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-15, 15] }
  }));

  const cabinetMeshes = [];
  const standMeshes = [];

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.016 * S, {
    segments: 2, smoothness: smooth, taper: 0.96, taperAnchor: 'bottom'
  }));
  const bodyMesh = markNamedPart(makeMesh('theremin_cabinet', bodyGeo, matWood));
  bodyMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(bodyMesh);
  cabinetMeshes.push(bodyMesh);
  bodyGeo.dispose();

  const cheekPts = [
    [-L.cabD * 0.52, -L.cabH * 0.52],
    [L.cabD * 0.53, -L.cabH * 0.52],
    [L.cabD * 0.50, L.cabH * 0.54],
    [-L.cabD * 0.52, L.cabH * 0.54]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.006 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`theremin_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCheek));
    cheek.position.set(sx * (L.cabW * 0.5 + L.cheekW * 0.36), L.cabCenterY, 0);
    animGroup.add(cheek);
    cabinetMeshes.push(cheek);
  }
  cheekGeo.dispose();

  const frontPanelW = L.cabW * 0.88;
  const frontPanelH = L.cabH * 0.72;
  const frontPanelD = 0.022 * S;
  const frontPanelGeo = makeRecessedPanel(frontPanelW, frontPanelH, frontPanelD, 0.011 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('theremin_front_panel', frontPanelGeo, matPanel));
  frontPanel.position.set(0, L.cabCenterY - 0.002 * S, L.cabD * 0.5 + frontPanelD * 0.36);
  animGroup.add(frontPanel);
  cabinetMeshes.push(frontPanel);
  frontPanelGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_theremin_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E5C9';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ETHER-WAVE MK.IV', w * 0.5, 42, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px monospace';
    const labels = ['PITCH', 'WAVE', 'BRIGHT', 'VOLUME'];
    for (let i = 0; i < 4; i++) {
      const lx = w * (0.20 + i * 0.20);
      ctx2d.fillText(labels[i], lx, h - 22, 92);
      ctx2d.strokeStyle = '#9BA7B4';
      ctx2d.lineWidth = 2;
      for (let a = -135; a <= 135; a += 45) {
        const rad = ((a - 90) * Math.PI) / 180;
        const r1 = 26;
        const r2 = 34;
        ctx2d.beginPath();
        ctx2d.moveTo(lx + Math.cos(rad) * r1, h * 0.58 + Math.sin(rad) * r1);
        ctx2d.lineTo(lx + Math.cos(rad) * r2, h * 0.58 + Math.sin(rad) * r2);
        ctx2d.stroke();
      }
    }
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.18, transparent: false });

  mountSurfaceDecal('theremin_front_graphics', frontPanel, matFrontDecal, [frontPanelW * 0.90, frontPanelH * 0.80], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.12, 0],
    [L.rKnob * 1.12, 0.005 * S],
    [L.rKnob * 0.96, 0.007 * S],
    [L.rKnob * 0.88, 0.022 * S],
    [L.rKnob * 0.78, 0.025 * S],
    [0, 0.025 * S]
  ], 14);
  const knobCapGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.64, 0],
    [L.rKnob * 0.60, 0.004 * S],
    [0, 0.004 * S]
  ], 12);
  const knobFaceZ = L.cabD * 0.5 + frontPanelD * 0.36 + frontPanelD * 0.5 - 0.008 * S;
  const knobY = L.cabCenterY - 0.010 * S;
  const knobNames = ['pitch', 'wave', 'bright', 'volume'];
  for (let i = 0; i < 4; i++) {
    const kx = (-0.30 + i * 0.20) * frontPanelW;
    const knob = makeMesh(`theremin_knob_${knobNames[i]}`, knobGeo, matRubber);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, knobY, knobFaceZ);
    animGroup.add(knob);

    const cap = makeMesh(`theremin_knob_cap_${knobNames[i]}`, knobCapGeo, matBrass);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(kx, knobY, knobFaceZ + 0.023 * S);
    animGroup.add(cap);
  }
  knobGeo.dispose();
  knobCapGeo.dispose();

  const switchNutGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0.006 * S, 0.010 * S], [0, 0.010 * S]
  ], 6);
  const switchNut = makeMesh('theremin_power_nut', switchNutGeo, matChrome);
  switchNut.rotation.x = Math.PI * 0.5;
  switchNut.position.set(-frontPanelW * 0.42, L.cabCenterY - 0.004 * S, knobFaceZ);
  animGroup.add(switchNut);
  switchNutGeo.dispose();

  const toggleBatGeo = makeLatheProfile([
    [0, 0], [0.0032 * S, 0], [0.0052 * S, 0.020 * S], [0.0042 * S, 0.024 * S], [0, 0.025 * S]
  ], 10);
  const toggleBat = makeMesh('theremin_power_toggle', toggleBatGeo, matChrome);
  toggleBat.rotation.set(Math.PI * 0.36, 0, 0);
  toggleBat.position.set(-frontPanelW * 0.42, L.cabCenterY - 0.004 * S, knobFaceZ + 0.006 * S);
  animGroup.add(toggleBat);
  toggleBatGeo.dispose();

  const pilotBezelGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.007 * S], [0.011 * S, 0.011 * S], [0, 0.011 * S]
  ], 12);
  const pilotBezel = makeMesh('theremin_pilot_bezel', pilotBezelGeo, matBrass);
  pilotBezel.rotation.x = Math.PI * 0.5;
  pilotBezel.position.set(frontPanelW * 0.42, L.cabCenterY + 0.016 * S, knobFaceZ);
  animGroup.add(pilotBezel);
  pilotBezelGeo.dispose();

  const pilotJewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 1)));
  const pilotJewel = markNamedPart(makeMesh('theremin_pilot_lamp', pilotJewelGeo, matGlow, false));
  pilotJewel.position.set(frontPanelW * 0.42, 0.016 * S, knobFaceZ + 0.011 * S);
  corePivot.add(pilotJewel);
  pilotJewelGeo.dispose();

  const rearPanelW = L.cabW * 0.80;
  const rearPanelH = L.cabH * 0.62;
  const rearPanelD = 0.018 * S;
  const rearPanelGeo = makeRecessedPanel(rearPanelW, rearPanelH, rearPanelD, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('theremin_rear_io_panel', rearPanelGeo, matPanel));
  rearPanel.position.set(0, L.cabCenterY, -L.cabD * 0.5 - rearPanelD * 0.32);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_theremin_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99A48';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8DEC8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUDIO OUT  |  PITCH CV  |  110V AC', w * 0.5, 36, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('SER. NO. 1928-TH-04', w * 0.5, 68, w - 24);
  }, { width: 256, height: 96, roughness: 0.48, metalness: 0.15, transparent: false });

  mountSurfaceDecal('theremin_rear_spec_plate', rearPanel, matRearDecal, [rearPanelW * 0.56, rearPanelH * 0.48], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    offsetUV: [-rearPanelW * 0.12, 0.010 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const jackGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.009 * S], [0.006 * S, 0.012 * S], [0, 0.012 * S]
  ], 8);
  const rearFaceZ = -L.cabD * 0.5 - rearPanelD * 0.32 - rearPanelD * 0.5 + 0.006 * S;
  for (const [jName, jx] of [['audio', -rearPanelW * 0.32], ['cv', -rearPanelW * 0.18]]) {
    const jack = makeMesh(`theremin_jack_${jName}`, jackGeo, matBrass);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.cabCenterY - 0.018 * S, rearFaceZ);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.010 * S, 0.014 * S], [0.006 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const grommet = makeMesh('theremin_power_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(rearPanelW * 0.32, L.cabCenterY - 0.012 * S, rearFaceZ);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const pitchBaseX = L.cabW * 0.40;
  const pitchBaseZ = -L.cabD * 0.10;
  const insulatorGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.010 * S],
    [0.020 * S, 0.014 * S],
    [0.022 * S, 0.024 * S],
    [0.015 * S, 0.032 * S],
    [0.013 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 14);
  const pitchInsulator = markNamedPart(makeMesh('theremin_pitch_insulator', insulatorGeo, matBrass));
  pitchInsulator.position.set(pitchBaseX, L.cabTopY - 0.008 * S, pitchBaseZ);
  animGroup.add(pitchInsulator);
  cabinetMeshes.push(pitchInsulator);
  insulatorGeo.dispose();

  const pitchRodGeo = makeLatheProfile([
    [0, 0],
    [L.rPitchRod * 1.18, 0],
    [L.rPitchRod, L.pitchRodH * 0.45],
    [L.rPitchRod * 0.86, L.pitchRodH],
    [0, L.pitchRodH]
  ], 12);
  const pitchRod = markNamedPart(makeMesh('theremin_pitch_antenna', pitchRodGeo, matChrome));
  pitchRod.position.set(pitchBaseX, L.cabTopY + 0.028 * S, pitchBaseZ);
  animGroup.add(pitchRod);
  cabinetMeshes.push(pitchRod);
  pitchRodGeo.dispose();

  const pitchBallGeo = new THREE.SphereGeometry(L.rPitchBall, 12, 10);
  const pitchBall = makeMesh('theremin_pitch_tip_ball', pitchBallGeo, matChrome);
  pitchBall.position.set(pitchBaseX, L.cabTopY + 0.028 * S + L.pitchRodH, pitchBaseZ);
  animGroup.add(pitchBall);
  pitchBallGeo.dispose();

  const volMountX = -(L.cabW * 0.5 + L.cheekW * 0.80);
  const volMountY = L.cabCenterY + 0.008 * S;
  const volBushingGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0.009 * S, 0.020 * S], [0, 0.020 * S]
  ], 10);
  for (const sz of [-1, 1]) {
    const bush = makeMesh(`theremin_vol_bushing_${sz > 0 ? 'f' : 'b'}`, volBushingGeo, matBrass);
    bush.rotation.z = Math.PI * 0.5;
    bush.position.set(volMountX + 0.008 * S, volMountY, sz * L.volLoopHalfZ * 0.62);
    animGroup.add(bush);
  }
  volBushingGeo.dispose();

  const loopPts = [
    [volMountX + 0.006 * S, volMountY, -L.volLoopHalfZ * 0.62],
    [volMountX - L.volReachX * 0.30, volMountY, -L.volLoopHalfZ * 0.82],
    [volMountX - L.volReachX * 0.68, volMountY, -L.volLoopHalfZ],
    [volMountX - L.volReachX * 0.94, volMountY, -L.volLoopHalfZ * 0.72],
    [volMountX - L.volReachX, volMountY, 0],
    [volMountX - L.volReachX * 0.94, volMountY, L.volLoopHalfZ * 0.72],
    [volMountX - L.volReachX * 0.68, volMountY, L.volLoopHalfZ],
    [volMountX - L.volReachX * 0.30, volMountY, L.volLoopHalfZ * 0.82],
    [volMountX + 0.006 * S, volMountY, L.volLoopHalfZ * 0.62]
  ];
  const volLoopGeo = makeTaperedTube(loopPts, L.rVolTube, 26, 10, { capEnds: true });
  const volLoop = markNamedPart(makeMesh('theremin_volume_loop', volLoopGeo, matChrome));
  animGroup.add(volLoop);
  cabinetMeshes.push(volLoop);
  volLoopGeo.dispose();

  const deckBayW = L.cabW * 0.52;
  const deckBayD = L.cabD * 0.44;
  const deckBayH = 0.018 * S;
  const deckBayX = -L.cabW * 0.12;
  const deckBayZ = -L.cabD * 0.08;

  const deckRecessGeo = makeRecessedPanel(deckBayW, deckBayH, deckBayD, 0.012 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' });
  const deckRecess = markNamedPart(makeMesh('theremin_top_bay', deckRecessGeo, matPanel));
  deckRecess.position.set(deckBayX, L.cabTopY + 0.002 * S, deckBayZ);
  animGroup.add(deckRecess);
  deckRecessGeo.dispose();

  if (hasVacuumTubes) {
    const tubeBaseGeo = makeLatheProfile([
      [0, 0], [L.rTubeGlass * 1.15, 0], [L.rTubeGlass * 1.15, 0.012 * S], [L.rTubeGlass * 0.96, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const tubeGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rTubeGlass, 0],
      [L.rTubeGlass, 0.044 * S],
      [L.rTubeGlass * 0.84, 0.056 * S],
      [L.rTubeGlass * 0.32, 0.064 * S],
      [0, 0.068 * S]
    ], 12);
    const filamentGeo = makeLatheProfile([
      [0, 0], [L.rTubeGlass * 0.42, 0], [L.rTubeGlass * 0.36, 0.036 * S], [0, 0.038 * S]
    ], 8);

    const tubeSpacing = deckBayW * 0.27;
    for (let ti = -1; ti <= 1; ti++) {
      const tx = deckBayX + ti * tubeSpacing;
      const tBase = makeMesh(`theremin_tube_socket_${ti + 2}`, tubeBaseGeo, matBrass);
      tBase.position.set(tx, L.cabTopY, deckBayZ);
      animGroup.add(tBase);

      const filament = makeMesh(`theremin_tube_filament_${ti + 2}`, filamentGeo, matGlow, false);
      filament.position.set(tx, L.cabH * 0.5 + 0.012 * S, deckBayZ);
      corePivot.add(filament);

      const tGlass = makeMesh(`theremin_tube_glass_${ti + 2}`, tubeGlassGeo, matGlass, false);
      tGlass.position.set(tx, L.cabTopY + 0.010 * S, deckBayZ);
      animGroup.add(tGlass);
    }
    tubeBaseGeo.dispose();
    tubeGlassGeo.dispose();
    filamentGeo.dispose();

    const guardY = L.cabTopY + 0.076 * S;
    const guardHalfW = deckBayW * 0.44;
    const guardPts = [
      [deckBayX - guardHalfW, L.cabTopY - 0.004 * S, deckBayZ],
      [deckBayX - guardHalfW, guardY - 0.012 * S, deckBayZ],
      [deckBayX - guardHalfW + 0.016 * S, guardY, deckBayZ],
      [deckBayX + guardHalfW - 0.016 * S, guardY, deckBayZ],
      [deckBayX + guardHalfW, guardY - 0.012 * S, deckBayZ],
      [deckBayX + guardHalfW, L.cabTopY - 0.004 * S, deckBayZ]
    ];
    const guardGeo = makeTaperedTube(guardPts, 0.0038 * S, 18, 8, { capEnds: true });
    const guardMesh = markNamedPart(makeMesh('theremin_tube_guard', guardGeo, matBrass));
    animGroup.add(guardMesh);
    guardGeo.dispose();
  } else {
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckBayW * 0.84, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.5));
    for (let si = 0; si < 4; si++) {
      const sz = deckBayZ + (-0.33 + si * 0.22) * deckBayD;
      const slat = makeMesh(`theremin_louver_${si + 1}`, slatGeo, matBrass);
      slat.position.set(deckBayX, L.cabTopY + 0.008 * S, sz);
      animGroup.add(slat);
    }
    slatGeo.dispose();
  }

  if (hasStand) {
    const flangeGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.056 * S, 0.014 * S],
      [0.026 * S, 0.022 * S],
      [0.022 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 14);
    const flange = markNamedPart(makeMesh('theremin_stand_flange', flangeGeo, matRubber));
    flange.rotation.x = Math.PI;
    flange.position.set(0, L.cabBotY + 0.006 * S, 0);
    animGroup.add(flange);
    standMeshes.push(flange);
    flangeGeo.dispose();

    const hubY = 0.24 * S;
    const poleGeo = makeLatheProfile([
      [0, 0],
      [L.rStandPole * 1.16, 0],
      [L.rStandPole * 1.16, (L.cabBotY - hubY) * 0.52],
      [L.rStandPole * 0.88, (L.cabBotY - hubY) * 0.54],
      [L.rStandPole * 0.88, L.cabBotY - hubY + 0.012 * S],
      [0, L.cabBotY - hubY + 0.012 * S]
    ], 14);
    const pole = markNamedPart(makeMesh('theremin_stand_pole', poleGeo, matChrome));
    pole.position.set(0, hubY, 0);
    animGroup.add(pole);
    standMeshes.push(pole);
    poleGeo.dispose();

    const clutchGeo = makeLatheProfile([
      [0, 0],
      [L.rStandPole * 1.65, 0],
      [L.rStandPole * 1.72, 0.022 * S],
      [L.rStandPole * 1.55, 0.044 * S],
      [0, 0.044 * S]
    ], 12);
    const clutch = makeMesh('theremin_stand_clutch', clutchGeo, matBrass);
    clutch.position.set(0, hubY + (L.cabBotY - hubY) * 0.48, 0);
    animGroup.add(clutch);
    clutchGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.042 * S, 0.024 * S],
      [0.036 * S, 0.056 * S],
      [0.022 * S, 0.068 * S],
      [0, 0.068 * S]
    ], 12);
    const hub = markNamedPart(makeMesh('theremin_tripod_hub', hubGeo, matRubber));
    hub.position.set(0, hubY - 0.024 * S, 0);
    animGroup.add(hub);
    standMeshes.push(hub);
    hubGeo.dispose();

    const footPadGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.022 * S, 0.014 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);

    for (let li = 0; li < 3; li++) {
      const ang = (li * Math.PI * 2) / 3 + Math.PI / 6;
      const fx = Math.cos(ang) * L.standSpread;
      const fz = Math.sin(ang) * L.standSpread;
      const leg = makeStrutBetween(
        `theremin_tripod_leg_${li + 1}`,
        [Math.cos(ang) * 0.020 * S, hubY + 0.014 * S, Math.sin(ang) * 0.020 * S],
        [fx, 0.014 * S, fz],
        [L.rStandLeg, L.rStandLeg * 0.84],
        matChrome,
        { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
      );
      standMeshes.push(leg);

      const pad = makeMesh(`theremin_tripod_foot_${li + 1}`, footPadGeo, matRubber);
      pad.position.set(fx, 0, fz);
      animGroup.add(pad);
      standMeshes.push(pad);
    }
    footPadGeo.dispose();
  } else {
    const footGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.020 * S, L.footH * 0.72], [0.016 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`theremin_table_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.cabW * 0.42), 0, sz * (L.cabD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.cabTopY + (hasVacuumTubes ? 0.080 * S : 0.014 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('pitch_field', animGroup, [pitchBaseX, L.cabTopY + 0.028 * S + L.pitchRodH + L.rPitchBall, pitchBaseZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('volume_field', animGroup, [volMountX - L.volReachX * 0.55, volMountY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(cabinetMeshes, {
    name: 'col_theremin_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasStand && standMeshes.length > 0) {
    addAutoCollider(standMeshes, {
      name: 'col_theremin_stand',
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