// Asset: dual_antenna_theremin | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Dual-antenna vintage theremin with sculpted walnut/enamel cabinet, recessed control deck,
// optional glowing vacuum tube bay, vertical pitch rod, horizontal volume loop, and stage stand.

export const meta = {
  id: 'dual_antenna_theremin',
  name: 'Dual Antenna Theremin',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_instrument', 'customizable_colorway', 'night_glow'],
  sceneTags: ['retro_tech', 'theremin', 'synthesizer', 'music', 'vintage', 'instrument', 'electronic', 'audio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    audio_out_port: 'Rear 1/4-inch audio output jack for amplifier or studio patch cable',
    pitch_field_fx: 'Vertical pitch antenna field anchor for musical wave or aura VFX',
    volume_field_fx: 'Horizontal volume loop anchor for modulation or shimmer VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_walnut',
      options: ['vintage_walnut', 'studio_ebony', 'atomic_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.66,
      step: 0.04
    },
    standStyle: {
      type: 'select',
      group: 'structure',
      default: 'tripod_stand',
      options: ['tripod_stand', 'tabletop_feet', 'pedestal_column']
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
      label: 'Vintage Walnut Stage',
      values: {
        colorway: 'vintage_walnut',
        accentColor: '',
        cabinetWidth: 0.52,
        standStyle: 'tripod_stand',
        hasVacuumTubes: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Tabletop Compact',
      values: {
        colorway: 'studio_ebony',
        accentColor: '',
        cabinetWidth: 0.42,
        standStyle: 'tabletop_feet',
        hasVacuumTubes: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Pedestal Pro',
      values: {
        colorway: 'atomic_teal',
        accentColor: '',
        cabinetWidth: 0.66,
        standStyle: 'pedestal_column',
        hasVacuumTubes: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Tube Glow',
      values: {
        colorway: 'vintage_walnut',
        accentColor: '#FF9E2C',
        cabinetWidth: 0.54,
        standStyle: 'tripod_stand',
        hasVacuumTubes: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Ebony Tabletop Tubes',
      values: {
        colorway: 'studio_ebony',
        accentColor: '#00E5FF',
        cabinetWidth: 0.58,
        standStyle: 'tabletop_feet',
        hasVacuumTubes: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'vintage_tube_amplifier',
    'analog_oscilloscope_monitor',
    'reel_to_reel_tape_deck',
    'retro_ribbon_microphone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_walnut', 'studio_ebony', 'atomic_teal'], 'vintage_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.42, 0.66, 0.52);
  const standStyle = pick(options.standStyle, ['tripod_stand', 'tabletop_feet', 'pedestal_column'], 'tripod_stand');
  const hasVacuumTubes = options.hasVacuumTubes !== undefined ? Boolean(options.hasVacuumTubes) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, standStyle, hasVacuumTubes, nightMode, scale: scaleVal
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
    vintage_walnut: {
      cabinet: '#7D4E2D',
      trim: '#3E2819',
      faceplate: '#E8DFCE',
      chrome: '#CFD8E2',
      brass: '#D4A24C',
      iron: '#363C45',
      rubber: '#262A30',
      glow: '#FF9E2C',
      filament: '#FF6A1A',
      glass: '#D6ECFA'
    },
    studio_ebony: {
      cabinet: '#343A44',
      trim: '#23272F',
      faceplate: '#C8D1DA',
      chrome: '#DCE4EC',
      brass: '#C9B282',
      iron: '#2A2F38',
      rubber: '#1E2228',
      glow: '#00E5FF',
      filament: '#38D6FF',
      glass: '#CBE8F8'
    },
    atomic_teal: {
      cabinet: '#3A8C8C',
      trim: '#E8DEC8',
      faceplate: '#F2E9D8',
      chrome: '#D6DFE8',
      brass: '#DDA94B',
      iron: '#37414C',
      rubber: '#283038',
      glow: '#FF6B4A',
      filament: '#FF8533',
      glass: '#D8F1FA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);
  const filamentHex = resolveHex(accentColor, pal.filament);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.155 * S;
  const cabD = 0.265 * S;
  const standH = standStyle === 'tripod_stand'
    ? 0.78 * S
    : standStyle === 'pedestal_column'
      ? 0.76 * S
      : 0.032 * S;
  const cabBotY = standH;
  const cabMidY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const cheekW = 0.026 * S;
  const pitchX = cabW * 0.36;
  const pitchZ = -0.022 * S;
  const pitchH = 0.42 * S;
  const loopOutX = 0.205 * S;
  const loopHalfZ = 0.072 * S;
  const rRod = 0.0068 * S;
  const rLoop = 0.0062 * S;
  const rKnob = 0.021 * S;
  const rTube = 0.020 * S;
  const rLeg = 0.013 * S;
  const rFoot = 0.020 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, standH, cabBotY, cabMidY, cabTopY,
    cheekW, pitchX, pitchZ, pitchH, loopOutX, loopHalfZ,
    rRod, rLoop, rKnob, rTube, rLeg, rFoot
  });

  const matCabinet = makeMat('mat_theremin_cabinet', 'wood_natural', {
    color: pal.cabinet,
    roughness: 0.68,
    metalness: 0.03,
    microTexture: true,
    microKind: colorway === 'atomic_teal' ? 'panel_lines' : 'wood'
  });
  const matTrim = makeMat('mat_theremin_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.72,
    metalness: 0.04
  });
  const matFaceplate = makeMat('mat_theremin_faceplate_metal', 'secondary_trim', {
    color: pal.faceplate,
    roughness: 0.36,
    metalness: 0.36,
    hdrMetalness: 0.72
  });
  const matChrome = makeMat('mat_theremin_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_theremin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_theremin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.44,
    metalness: 0.48,
    hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_theremin_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_theremin_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matGlow = makeMat('mat_theremin_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFilament = makeMat('mat_theremin_filament', 'emissive_core', {
    color: filamentHex,
    roughness: 0.18,
    metalness: 0.10,
    emissive: filamentHex,
    emissiveIntensity: nightMode ? 1.85 : 0.34,
    dayEmissive: filamentHex,
    dayEmissiveIntensity: 0.34,
    nightEmissive: filamentHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    const fHex = rHex(applied.accentColor, p.filament);
    if (matByName.mat_theremin_cabinet) matByName.mat_theremin_cabinet.color.set(p.cabinet);
    if (matByName.mat_theremin_trim) matByName.mat_theremin_trim.color.set(p.trim);
    if (matByName.mat_theremin_faceplate_metal) matByName.mat_theremin_faceplate_metal.color.set(p.faceplate);
    if (matByName.mat_theremin_chrome) matByName.mat_theremin_chrome.color.set(p.chrome);
    if (matByName.mat_theremin_brass) matByName.mat_theremin_brass.color.set(p.brass);
    if (matByName.mat_theremin_iron) matByName.mat_theremin_iron.color.set(p.iron);
    if (matByName.mat_theremin_rubber) matByName.mat_theremin_rubber.color.set(p.rubber);
    if (matByName.mat_theremin_glass) matByName.mat_theremin_glass.color.set(p.glass);
    if (matByName.mat_theremin_glow) {
      matByName.mat_theremin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_theremin_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_theremin_glow, gHex, 1.65);
    }
    if (matByName.mat_theremin_filament) {
      matByName.mat_theremin_filament.color.set(fHex);
      setDayEmissive(matByName.mat_theremin_filament, fHex, 0.34);
      setNightEmissive(matByName.mat_theremin_filament, fHex, 1.85);
    }
  });

  const standGroup = makeGroup('theremin_stand_group');
  animGroup.add(standGroup);

  if (standStyle === 'tripod_stand') {
    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.14 * S, 0.008 * S, 1, 2.6));
    const mountPlate = markNamedPart(makeMesh('stand_mount_plate', mountPlateGeo, matIron));
    mountPlate.position.set(0, L.cabBotY - 0.004 * S, 0);
    standGroup.add(mountPlate);
    mountPlateGeo.dispose();

    const upperPoleGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.015 * S, 0.34 * S], [0.022 * S, 0.345 * S], [0.022 * S, 0.37 * S], [0, 0.37 * S]
    ], 14);
    const upperPole = markNamedPart(makeMesh('stand_upper_pole', upperPoleGeo, matChrome));
    upperPole.position.set(0, 0.42 * S, 0);
    standGroup.add(upperPole);
    upperPoleGeo.dispose();

    const lowerPoleGeo = makeLatheProfile([
      [0, 0], [0.021 * S, 0], [0.021 * S, 0.28 * S], [0.029 * S, 0.285 * S], [0.029 * S, 0.33 * S], [0.023 * S, 0.335 * S], [0, 0.335 * S]
    ], 14);
    const lowerPole = markNamedPart(makeMesh('stand_lower_pole', lowerPoleGeo, matIron));
    lowerPole.position.set(0, 0.14 * S, 0);
    standGroup.add(lowerPole);
    lowerPoleGeo.dispose();

    const clutchRingGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.034 * S, 0.014 * S], [0.032 * S, 0.032 * S], [0, 0.032 * S]
    ], 14);
    const clutchRing = makeMesh('stand_clutch_collar', clutchRingGeo, matBrass);
    clutchRing.position.set(0, 0.43 * S, 0);
    standGroup.add(clutchRing);
    clutchRingGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.044 * S, 0.018 * S], [0.044 * S, 0.056 * S], [0.034 * S, 0.070 * S], [0, 0.070 * S]
    ], 14);
    const hub = markNamedPart(makeMesh('stand_tripod_hub', hubGeo, matIron));
    hub.position.set(0, 0.23 * S, 0);
    standGroup.add(hub);
    hubGeo.dispose();

    const footCapGeo = makeLatheProfile([
      [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.018 * S], [L.rFoot * 0.72, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const legAngles = [Math.PI * 0.18, Math.PI * 0.82, -Math.PI * 0.5];
    const footSpread = 0.255 * S;
    for (const [idx, ang] of legAngles.entries()) {
      const fx = Math.cos(ang) * footSpread;
      const fz = Math.sin(ang) * footSpread;
      const hx = Math.cos(ang) * 0.028 * S;
      const hz = Math.sin(ang) * 0.028 * S;
      const leg = makeStrutBetween(
        `stand_tripod_leg_${idx + 1}`,
        [hx, 0.265 * S, hz],
        [fx, 0.020 * S, fz],
        [L.rLeg, L.rLeg * 0.86],
        matIron,
        { embed: 0.014 * S, radialSeg: 10, parent: standGroup }
      );
      markNamedPart(leg);

      const mx = fx * 0.54;
      const mz = fz * 0.54;
      makeStrutBetween(
        `stand_tripod_brace_${idx + 1}`,
        [Math.cos(ang) * 0.018 * S, 0.155 * S, Math.sin(ang) * 0.018 * S],
        [mx, 0.135 * S, mz],
        [0.007 * S, 0.007 * S],
        matChrome,
        { embed: 0.010 * S, radialSeg: 8, parent: standGroup }
      );

      const footCap = makeMesh(`stand_rubber_foot_${idx + 1}`, footCapGeo, matRubber);
      footCap.position.set(fx, 0, fz);
      standGroup.add(footCap);
    }
    footCapGeo.dispose();
  } else if (standStyle === 'pedestal_column') {
    const plinthGeo = makeLatheProfile([
      [0, 0], [0.21 * S, 0], [0.21 * S, 0.022 * S], [0.185 * S, 0.044 * S],
      [0.14 * S, 0.064 * S], [0.088 * S, 0.095 * S], [0.062 * S, 0.13 * S], [0, 0.13 * S]
    ], 22);
    const plinth = markNamedPart(makeMesh('pedestal_base_plinth', plinthGeo, matIron));
    plinth.position.set(0, 0, 0);
    standGroup.add(plinth);
    plinthGeo.dispose();

    const plinthRingGeo = makeLatheProfile([
      [0, 0], [0.194 * S, 0], [0.196 * S, 0.010 * S], [0.188 * S, 0.018 * S], [0, 0.018 * S]
    ], 22);
    const plinthRing = makeMesh('pedestal_brass_ring', plinthRingGeo, matBrass);
    plinthRing.position.set(0, 0.022 * S, 0);
    standGroup.add(plinthRing);
    plinthRingGeo.dispose();

    const columnGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.046 * S, 0.24 * S], [0.038 * S, 0.56 * S],
      [0.052 * S, 0.61 * S], [0.068 * S, 0.65 * S], [0, 0.65 * S]
    ], 18);
    const column = markNamedPart(makeMesh('pedestal_column_shaft', columnGeo, matIron));
    column.position.set(0, 0.11 * S, 0);
    standGroup.add(column);
    columnGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.56, 0.032 * S, L.cabD * 0.64, 0.009 * S, 1, 2.4));
    const cradle = markNamedPart(makeMesh('pedestal_top_cradle', cradleGeo, matBrass));
    cradle.position.set(0, L.cabBotY - 0.008 * S, 0);
    standGroup.add(cradle);
    cradleGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.11 * S, 0], [0.11 * S, 0.026 * S], [0.026 * S, -0.085 * S], [0, -0.085 * S]],
      0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const br = makeMesh(`pedestal_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
      br.position.set(sx * 0.040 * S, L.cabBotY - 0.018 * S, 0);
      if (sx < 0) br.rotation.y = Math.PI;
      standGroup.add(br);
    }
    bracketGeo.dispose();
  } else {
    const tFootGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S], [0.022 * S, 0.032 * S], [0.018 * S, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const brassCollarGeo = makeLatheProfile([
      [0, 0], [0.027 * S, 0], [0.027 * S, 0.009 * S], [0, 0.009 * S]
    ], 14);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const fx = sx * (L.cabW * 0.5 - 0.052 * S);
        const fz = sz * (L.cabD * 0.5 - 0.046 * S);
        const foot = makeMesh(`table_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tFootGeo, matRubber);
        foot.position.set(fx, 0, fz);
        standGroup.add(foot);
        const collar = makeMesh(`table_foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, brassCollarGeo, matBrass);
        collar.position.set(fx, 0.021 * S, fz);
        standGroup.add(collar);
      }
    }
    tFootGeo.dispose();
    brassCollarGeo.dispose();
  }

  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.020 * S, 2, roleProfile.smoothness || 2.35, 0.96);
  const cabMesh = markNamedPart(makeMesh('theremin_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabMidY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.cabH + 0.008 * S, L.cabD + 0.012 * S, 0.010 * S, 2, 2.45, 0.96));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`cabinet_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim));
    cheek.position.set(sx * (L.cabW * 0.5 + L.cheekW * 0.28), L.cabMidY, 0);
    animGroup.add(cheek);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`cabinet_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.cabW * 0.5 + L.cheekW * 0.78), L.cabMidY + 0.036 * S, sz * (L.cabD * 0.36));
      animGroup.add(rv);
    }
  }
  cheekGeo.dispose();
  rivetGeo.dispose();

  const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.92, 0.012 * S, L.cabD * 0.88, 0.005 * S, 1, 2.5));
  const topTrim = makeMesh('cabinet_top_trim', topTrimGeo, matBrass);
  topTrim.position.set(0, L.cabTopY + 0.002 * S, 0);
  animGroup.add(topTrim);
  topTrimGeo.dispose();

  const frontPanelW = L.cabW * 0.84;
  const frontPanelH = L.cabH * 0.72;
  const frontPanelD = 0.026 * S;
  const frontRecessD = 0.012 * S;
  const frontPanelGeo = makeRecessedPanel(frontPanelW, frontPanelH, frontPanelD, 0.014 * S, frontRecessD, 0.005 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('front_control_panel', frontPanelGeo, matFaceplate));
  frontPanel.position.set(0, L.cabMidY, L.cabD * 0.5 + 0.002 * S);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const matFaceDecal = makeCanvasDecal('mat_theremin_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = colorway === 'studio_ebony' ? '#242A34' : '#2C241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#F2E8D2';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ETHERWAVE MK-II THEREMIN', w * 0.5, 32, w - 48);

    const knobXs = [0.22, 0.39, 0.56, 0.73];
    const labels = ['PITCH', 'WAVE', 'BRIGHT', 'VOLUME'];
    for (let i = 0; i < 4; i++) {
      const cx = w * knobXs[i];
      const cy = h * 0.56;
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 2;
      for (let t = 0; t <= 8; t++) {
        const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24);
        ctx2d.lineTo(cx + Math.cos(a) * 31, cy + Math.sin(a) * 31);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#E8DFCE';
      ctx2d.font = 'bold 12px sans-serif';
      ctx2d.fillText(labels[i], cx, h - 18, 72);
    }

    ctx2d.fillStyle = '#E8DFCE';
    ctx2d.font = 'bold 11px sans-serif';
    ctx2d.fillText('PWR', w * 0.88, h - 18, 48);
  }, { width: 512, height: 160, roughness: 0.34, metalness: 0.20, transparent: false });

  mountSurfaceDecal('front_faceplate_decal', frontPanel, matFaceDecal, [frontPanelW - 0.032 * S, frontPanelH - 0.032 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: frontRecessD,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const panelFaceZ = L.cabD * 0.5 + 0.002 * S + frontPanelD * 0.5 - frontRecessD;
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob * 0.96, 0.010 * S], [L.rKnob * 0.78, 0.014 * S],
    [L.rKnob * 0.72, 0.026 * S], [L.rKnob * 0.58, 0.029 * S], [0, 0.029 * S]
  ], 14);
  knobGeo.rotateX(Math.PI * 0.5);
  const knobCapGeo = makeRoundedBox(0.005 * S, L.rKnob * 0.65, 0.005 * S, 0.0015 * S, 1, 2.2);

  const knobFracs = [-0.28, -0.11, 0.06, 0.23];
  const knobNames = ['dial_pitch', 'dial_wave', 'dial_bright', 'dial_vol'];
  for (const [idx, frac] of knobFracs.entries()) {
    const kx = frac * frontPanelW;
    const ky = L.cabMidY - 0.006 * S;
    if (idx === 0 || idx === 3) {
      const kPivot = markNamedPart(mountPivotAtLocal(`${knobNames[idx]}_pivot`, animGroup, [kx, ky, panelFaceZ], {
        role: 'rotary_knob',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-135, 135] }
      }));
      const kOff = makeOffsetGroup(kPivot, `${knobNames[idx]}_offset`, { rot: [0, 0, idx === 0 ? -0.35 : 0.42] });
      const kMesh = makeMesh(`${knobNames[idx]}_body`, knobGeo, matRubber);
      kMesh.position.set(0, 0, -0.003 * S);
      kOff.add(kMesh);
      const kPtr = makeMesh(`${knobNames[idx]}_pointer`, knobCapGeo, matBrass);
      kPtr.position.set(0, L.rKnob * 0.28, 0.026 * S);
      kOff.add(kPtr);
    } else {
      const kGroup = makeGroup(`${knobNames[idx]}_group`);
      kGroup.position.set(kx, ky, panelFaceZ);
      kGroup.rotation.z = idx === 1 ? 0.22 : -0.18;
      animGroup.add(kGroup);
      const kMesh = makeMesh(`${knobNames[idx]}_body`, knobGeo, matRubber);
      kMesh.position.set(0, 0, -0.003 * S);
      kGroup.add(kMesh);
      const kPtr = makeMesh(`${knobNames[idx]}_pointer`, knobCapGeo, matBrass);
      kPtr.position.set(0, L.rKnob * 0.28, 0.026 * S);
      kGroup.add(kPtr);
    }
  }
  knobGeo.dispose();
  knobCapGeo.dispose();

  const swX = 0.38 * frontPanelW;
  const swY = L.cabMidY - 0.012 * S;
  const swNutGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.009 * S, 6);
  swNutGeo.rotateX(Math.PI * 0.5);
  const swNut = makeMesh('power_switch_nut', swNutGeo, matBrass);
  swNut.position.set(swX, swY, panelFaceZ + 0.002 * S);
  animGroup.add(swNut);
  swNutGeo.dispose();

  const powerSwitchPivot = markNamedPart(mountPivotAtLocal('power_switch_pivot', animGroup, [swX, swY, panelFaceZ + 0.005 * S], {
    role: 'toggle_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 30] }
  }));
  const swOff = makeOffsetGroup(powerSwitchPivot, 'power_switch_offset', { rot: [nightMode ? -0.35 : 0.25, 0, 0] });
  const swBatGeo = makeLatheProfile([
    [0, 0], [0.0032 * S, 0], [0.0052 * S, 0.020 * S], [0.0038 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  swBatGeo.rotateX(Math.PI * 0.5);
  const swBat = makeMesh('power_switch_bat', swBatGeo, matChrome);
  swOff.add(swBat);
  swBatGeo.dispose();

  const pilotX = -0.41 * frontPanelW;
  const pilotY = L.cabMidY - 0.004 * S;
  const pilotBezelGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.008 * S], [0.010 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  pilotBezelGeo.rotateX(Math.PI * 0.5);
  const pilotBezel = makeMesh('pilot_lamp_bezel', pilotBezelGeo, matBrass);
  pilotBezel.position.set(pilotX, pilotY, panelFaceZ - 0.002 * S);
  animGroup.add(pilotBezel);
  pilotBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [pilotX, pilotY, panelFaceZ + 0.008 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const pilotJewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 1)));
  const pilotJewel = markNamedPart(makeMesh('pilot_lamp_jewel', pilotJewelGeo, matGlow, false));
  corePivot.add(pilotJewel);
  pilotJewelGeo.dispose();

  const pitchBushingGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.014 * S], [0.021 * S, 0.022 * S],
    [0.016 * S, 0.036 * S], [0.012 * S, 0.044 * S], [0, 0.044 * S]
  ], 16);
  const pitchBushing = markNamedPart(makeMesh('pitch_antenna_bushing', pitchBushingGeo, matBrass));
  pitchBushing.position.set(L.pitchX, L.cabTopY - 0.006 * S, L.pitchZ);
  animGroup.add(pitchBushing);
  pitchBushingGeo.dispose();

  const pitchRodPts = [
    [L.pitchX, L.cabTopY + 0.020 * S, L.pitchZ],
    [L.pitchX, L.cabTopY + L.pitchH * 0.35, L.pitchZ],
    [L.pitchX, L.cabTopY + L.pitchH * 0.72, L.pitchZ],
    [L.pitchX, L.cabTopY + L.pitchH, L.pitchZ]
  ];
  const pitchRodGeo = makeTaperedTube(pitchRodPts, [L.rRod, L.rRod * 0.96, L.rRod * 0.90, L.rRod * 0.82], 14, 10, { capEnds: true });
  const pitchRod = markNamedPart(makeMesh('pitch_antenna_rod', pitchRodGeo, matChrome));
  animGroup.add(pitchRod);
  pitchRodGeo.dispose();

  const pitchTipGeo = new THREE.SphereGeometry(0.0115 * S, 12, 10);
  const pitchTip = makeMesh('pitch_antenna_tip', pitchTipGeo, matChrome);
  pitchTip.position.set(L.pitchX, L.cabTopY + L.pitchH + 0.005 * S, L.pitchZ);
  animGroup.add(pitchTip);
  pitchTipGeo.dispose();

  const loopMountX = -(L.cabW * 0.5 + L.cheekW * 0.62);
  const loopBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.145 * S, 0.006 * S, 1, 2.4));
  const loopBoss = markNamedPart(makeMesh('volume_antenna_boss', loopBossGeo, matBrass));
  loopBoss.position.set(loopMountX, L.cabMidY + 0.008 * S, 0);
  animGroup.add(loopBoss);
  loopBossGeo.dispose();

  const sideBushGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  sideBushGeo.rotateZ(Math.PI * 0.5);
  for (const sz of [-1, 1]) {
    const sb = makeMesh(`volume_bushing_${sz > 0 ? 'f' : 'b'}`, sideBushGeo, matChrome);
    sb.position.set(loopMountX - 0.004 * S, L.cabMidY + 0.008 * S, sz * 0.046 * S);
    animGroup.add(sb);
  }
  sideBushGeo.dispose();

  const loopY = L.cabMidY + 0.008 * S;
  const loopPts = [
    [loopMountX + 0.006 * S, loopY, 0.046 * S],
    [loopMountX - L.loopOutX * 0.35, loopY, 0.050 * S],
    [loopMountX - L.loopOutX * 0.72, loopY, L.loopHalfZ],
    [loopMountX - L.loopOutX * 0.96, loopY, L.loopHalfZ * 0.62],
    [loopMountX - L.loopOutX, loopY, 0],
    [loopMountX - L.loopOutX * 0.96, loopY, -L.loopHalfZ * 0.62],
    [loopMountX - L.loopOutX * 0.72, loopY, -L.loopHalfZ],
    [loopMountX - L.loopOutX * 0.35, loopY, -0.050 * S],
    [loopMountX + 0.006 * S, loopY, -0.046 * S]
  ];
  const loopGeo = makeTaperedTube(loopPts, L.rLoop, 28, 10, { capEnds: true });
  const loopMesh = markNamedPart(makeMesh('volume_antenna_loop', loopGeo, matChrome));
  animGroup.add(loopMesh);
  loopGeo.dispose();

  if (hasVacuumTubes) {
    const bayW = L.cabW * 0.44;
    const bayD = L.cabD * 0.48;
    const bayGeo = makeRecessedPanel(bayW, 0.022 * S, bayD, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
    const bayMesh = markNamedPart(makeMesh('vacuum_tube_bay', bayGeo, matIron));
    bayMesh.position.set(-L.cabW * 0.12, L.cabTopY + 0.004 * S, -0.018 * S);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    const tubeSocketGeo = makeLatheProfile([
      [0, 0], [L.rTube * 1.15, 0], [L.rTube * 1.15, 0.012 * S], [L.rTube * 0.92, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const tubeAnodeGeo = makeLatheProfile([
      [0, 0], [L.rTube * 0.48, 0], [L.rTube * 0.48, 0.040 * S], [L.rTube * 0.34, 0.046 * S], [0, 0.046 * S]
    ], 10);
    const tubeFilGeo = makeLatheProfile([
      [0, 0], [L.rTube * 0.24, 0], [L.rTube * 0.28, 0.026 * S], [L.rTube * 0.18, 0.050 * S], [0, 0.054 * S]
    ], 10);
    const tubeGlassGeo = makeLatheProfile([
      [0, 0], [L.rTube, 0], [L.rTube * 1.02, 0.052 * S], [L.rTube * 0.82, 0.068 * S],
      [L.rTube * 0.36, 0.078 * S], [L.rTube * 0.12, 0.084 * S], [0, 0.086 * S]
    ], 16);

    const tubeBaseY = L.cabTopY + 0.002 * S;
    for (const [tIdx, txOff] of [-0.042 * S, 0.042 * S].entries()) {
      const tx = -L.cabW * 0.12 + txOff;
      const tz = -0.018 * S;
      const sock = makeMesh(`vacuum_tube_socket_${tIdx + 1}`, tubeSocketGeo, matBrass);
      sock.position.set(tx, tubeBaseY, tz);
      animGroup.add(sock);

      const anode = makeMesh(`vacuum_tube_anode_${tIdx + 1}`, tubeAnodeGeo, matIron);
      anode.position.set(tx, tubeBaseY + 0.014 * S, tz);
      animGroup.add(anode);

      const fil = markNamedPart(makeMesh(`vacuum_tube_filament_${tIdx + 1}`, tubeFilGeo, matFilament, false));
      fil.position.set(tx, tubeBaseY + 0.016 * S, tz);
      animGroup.add(fil);

      const bulb = markNamedPart(makeMesh(`vacuum_tube_glass_${tIdx + 1}`, tubeGlassGeo, matGlass, false));
      bulb.position.set(tx, tubeBaseY + 0.012 * S, tz);
      animGroup.add(bulb);
    }
    tubeSocketGeo.dispose();
    tubeAnodeGeo.dispose();
    tubeFilGeo.dispose();
    tubeGlassGeo.dispose();

    const guardSpanX = bayW * 0.44;
    for (const [gIdx, gzOff] of [-0.044 * S, 0.044 * S].entries()) {
      const gz = -0.018 * S + gzOff;
      const cx = -L.cabW * 0.12;
      const guardPts = [
        [cx - guardSpanX, L.cabTopY, gz],
        [cx - guardSpanX, L.cabTopY + 0.098 * S, gz],
        [cx - guardSpanX * 0.65, L.cabTopY + 0.112 * S, gz],
        [cx + guardSpanX * 0.65, L.cabTopY + 0.112 * S, gz],
        [cx + guardSpanX, L.cabTopY + 0.098 * S, gz],
        [cx + guardSpanX, L.cabTopY, gz]
      ];
      const guardGeo = makeTaperedTube(guardPts, 0.0042 * S, 20, 8, { capEnds: true });
      const guardMesh = makeMesh(`tube_guard_hoop_${gIdx + 1}`, guardGeo, matBrass);
      animGroup.add(guardMesh);
      guardGeo.dispose();
    }
  } else {
    const ventPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.42, 0.010 * S, L.cabD * 0.44, 0.003 * S, 1, 2.4));
    const ventPlate = markNamedPart(makeMesh('top_vent_plate', ventPlateGeo, matIron));
    ventPlate.position.set(-L.cabW * 0.12, L.cabTopY + 0.008 * S, -0.016 * S);
    animGroup.add(ventPlate);
    ventPlateGeo.dispose();

    const slatGeo = makeRoundedBox(L.cabW * 0.34, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
      const slat = makeMesh(`top_vent_slat_${i + 1}`, slatGeo, matBrass);
      slat.position.set(-L.cabW * 0.12, L.cabTopY + 0.014 * S, -0.052 * S + i * 0.024 * S);
      animGroup.add(slat);
    }
    slatGeo.dispose();
  }

  const rearW = L.cabW * 0.72;
  const rearH = L.cabH * 0.62;
  const rearPanelGeo = makeRecessedPanel(rearW, rearH, 0.020 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_io_panel', rearPanelGeo, matIron));
  rearPanel.position.set(0, L.cabMidY, -(L.cabD * 0.5 + 0.002 * S));
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_theremin_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B89B5E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8DFCE';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUDIO OUT   ·   CV OUT   ·   12V DC', w * 0.5, 34, w - 28);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '12px monospace';
    ctx2d.fillText('MODEL ET-1928  ·  SER. 0421', w * 0.5, h - 20, w - 28);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.25, transparent: false });

  mountSurfaceDecal('rear_io_decal', rearPanel, matRearDecal, [rearW - 0.028 * S, rearH - 0.026 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const jackGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  jackGeo.rotateX(-Math.PI * 0.5);
  for (const [jIdx, jx] of [-L.cabW * 0.16, 0, L.cabW * 0.16].entries()) {
    const jack = makeMesh(`rear_io_jack_${jIdx + 1}`, jackGeo, jIdx === 2 ? matBrass : matChrome);
    jack.position.set(jx, L.cabMidY - 0.006 * S, -(L.cabD * 0.5 + 0.002 * S));
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const handlePts = [
    [-0.075 * S, L.cabMidY + 0.024 * S, -(L.cabD * 0.5 - 0.004 * S)],
    [-0.075 * S, L.cabMidY + 0.024 * S, -(L.cabD * 0.5 + 0.036 * S)],
    [0.075 * S, L.cabMidY + 0.024 * S, -(L.cabD * 0.5 + 0.036 * S)],
    [0.075 * S, L.cabMidY + 0.024 * S, -(L.cabD * 0.5 - 0.004 * S)]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0055 * S, 16, 8, { capEnds: true });
  const rearHandle = markNamedPart(makeMesh('rear_carry_handle', handleGeo, matBrass));
  animGroup.add(rearHandle);
  handleGeo.dispose();

  addSocket('audio_out_port', animGroup, [-L.cabW * 0.16, L.cabMidY - 0.006 * S, -(L.cabD * 0.5 + 0.022 * S)], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('pitch_field_fx', animGroup, [L.pitchX, L.cabTopY + L.pitchH * 0.55, L.pitchZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('volume_field_fx', animGroup, [loopMountX - L.loopOutX * 0.55, loopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(cabMesh, {
    name: 'col_theremin_cabinet',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02 * S,
    layer: 'prop'
  });
  if (standStyle !== 'tabletop_feet') {
    addAutoCollider(standGroup, {
      name: 'col_theremin_stand',
      type: 'box',
      parentNode: animGroup,
      pad: 0.01 * S,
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