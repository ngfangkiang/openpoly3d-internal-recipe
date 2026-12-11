// Asset: biometric_dna_sequencer | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Clinical Lab DNA Sequencer Console

export const meta = {
  id: 'biometric_dna_sequencer',
  name: 'Biometric DNA Sequencer',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_container',
    'biometric_scanner',
    'customizable_colorway'
  ],
  sceneTags: ['scifi', 'lab', 'biometric', 'dna', 'sequencer', 'console', 'trigger', 'medical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the reaction chamber for DNA sample cartridges or glowing status VFX',
    slot_1: 'Front biometric palm scanner pad for hand/item verification props',
    top_stack: 'Top crown of the containment hood for stacking small lab tablets or sample racks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'biohazard_slate', 'cyber_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.16,
      step: 0.04
    },
    hasTelemetryArm: {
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
      label: 'Clinical Lab Sequencer',
      values: {
        colorway: 'clinical_white',
        accentColor: '',
        consoleWidth: 0.94,
        hasTelemetryArm: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Field Unit',
      values: {
        colorway: 'biohazard_slate',
        accentColor: '',
        consoleWidth: 0.78,
        hasTelemetryArm: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.78
      }
    },
    grand_max: {
      label: 'Obsidian Research Deck',
      values: {
        colorway: 'cyber_obsidian',
        accentColor: '',
        consoleWidth: 1.14,
        hasTelemetryArm: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Active Night Sequence',
      values: {
        colorway: 'cyber_obsidian',
        accentColor: '#00E5FF',
        consoleWidth: 0.98,
        hasTelemetryArm: true,
        openAmount: 0.55,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Biohazard Bench',
      values: {
        colorway: 'biohazard_slate',
        accentColor: '#FF9E2C',
        consoleWidth: 1.08,
        hasTelemetryArm: false,
        openAmount: 0.35,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'cryo_sample_rack',
    'biometric_wall_terminal',
    'centrifuge_reagent_pod',
    'lab_specimen_canister'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'biohazard_slate', 'cyber_obsidian'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.78, 1.16, 0.94);
  const hasTelemetryArm = options.hasTelemetryArm !== undefined ? Boolean(options.hasTelemetryArm) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasTelemetryArm, openAmount, nightMode, scale: scaleVal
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
    clinical_white: {
      chassis: '#E8EEF4',
      trim: '#3C4654',
      metal: '#B6C3D0',
      brass: '#D4A24C',
      rubber: '#2B313A',
      glass: '#8FD3F4',
      core: '#00E5FF',
      strandB: '#FF3B6B',
      screenBg: '#0B1B26'
    },
    biohazard_slate: {
      chassis: '#5A6572',
      trim: '#2D343E',
      metal: '#9CA8B6',
      brass: '#E2A83B',
      rubber: '#232830',
      glass: '#9EE2D8',
      core: '#38E58C',
      strandB: '#FF9E2C',
      screenBg: '#0E1F1A'
    },
    cyber_obsidian: {
      chassis: '#2F3642',
      trim: '#1D222B',
      metal: '#8A98A8',
      brass: '#D99B42',
      rubber: '#171B22',
      glass: '#7CC6F2',
      core: '#00E5FF',
      strandB: '#C94BFF',
      screenBg: '#0A1220'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const coreHex = resolveHex(accentColor, pal.core);
  const strandBHex = pal.strandB;

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const baseW = consoleWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.56 * S;
  const footH = 0.038 * S;
  const plinthY = footH + baseH * 0.5;
  const deckTopY = footH + baseH;
  const chamberFloorY = footH + baseH * 0.34;
  const chamberCenterZ = -0.02 * S;
  const lidW = baseW * 0.94;
  const lidD = baseD * 0.92;
  const lidH = 0.12 * S;
  const archH = 0.16 * S;
  const lidHingeY = deckTopY - 0.008 * S;
  const lidHingeZ = -baseD * 0.46;
  const frontConsoleW = baseW * 0.58;
  const frontConsoleH = 0.14 * S;
  const frontConsoleD = 0.20 * S;
  const frontConsoleZ = baseD * 0.5 + frontConsoleD * 0.36;
  const rRotor = Math.min(baseW * 0.28, baseD * 0.34);
  const rColumn = 0.068 * S;
  const rVial = 0.024 * S;
  const vialCount = consoleWidth >= 1.04 ? 8 : 6;
  const helixH = 0.24 * S;
  const rHelix = 0.038 * S;

  const L = strictLayout({
    S, smooth, baseW, baseH, baseD, footH, plinthY, deckTopY,
    chamberFloorY, chamberCenterZ, lidW, lidD, lidH, archH,
    lidHingeY, lidHingeZ, frontConsoleW, frontConsoleH, frontConsoleD,
    frontConsoleZ, rRotor, rColumn, rVial, vialCount, helixH, rHelix,
    hasTelemetryArm
  });

  const matChassis = makeMat('mat_seq_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_seq_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.05,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_seq_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_seq_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_seq_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_seq_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matDnaCore = makeMat('mat_seq_dna_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matDnaStrandB = makeMat('mat_seq_dna_strand_b', 'emissive_core', {
    color: strandBHex, roughness: 0.16, metalness: 0.10,
    emissive: strandBHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: strandBHex, dayEmissiveIntensity: 0.20,
    nightEmissive: strandBHex, nightEmissiveIntensity: 1.25
  });

  const matBiometricPad = makeCanvasDecal('mat_seq_biometric_pad', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    const cx = w * 0.5;
    const cy = h * 0.46;
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 3;
    for (let r = 18; r <= 76; r += 14) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, -Math.PI * 0.82, Math.PI * 0.82);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(26, cy);
    ctx2d.lineTo(w - 26, cy);
    ctx2d.stroke();

    ctx2d.fillStyle = coreHex;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BIO-SCAN READY', cx, h - 24, w - 36);
  }, {
    width: 256, height: 256, transparent: false,
    roughness: 0.18, metalness: 0.08,
    emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matRearSpec = makeCanvasDecal('mat_seq_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DNA-SEQ // BIO-L3', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('CALIBRATED 240V', w * 0.5, 86, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.20 });

  let matTelemetryScreen = null;
  if (L.hasTelemetryArm) {
    matTelemetryScreen = makeCanvasDecal('mat_seq_telemetry_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.screenBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = coreHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);

      ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.25)';
      ctx2d.lineWidth = 2;
      for (let gx = 48; gx < w - 24; gx += 48) {
        ctx2d.beginPath();
        ctx2d.moveTo(gx, 24);
        ctx2d.lineTo(gx, h - 54);
        ctx2d.stroke();
      }

      ctx2d.strokeStyle = coreHex;
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      for (let x = 28; x <= w - 28; x += 8) {
        const y = h * 0.44 + Math.sin(x * 0.045) * 44;
        if (x === 28) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();

      ctx2d.strokeStyle = strandBHex;
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      for (let x = 28; x <= w - 28; x += 8) {
        const y = h * 0.44 - Math.sin(x * 0.045) * 44;
        if (x === 28) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('SEQ-09 // 99.8% MATCH', 26, h - 24, w - 52);
    }, {
      width: 512, height: 256, transparent: false,
      roughness: 0.16, metalness: 0.08,
      emissive: coreHex, emissiveIntensity: nightMode ? 0.90 : 0.24,
      dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
      nightEmissive: coreHex, nightEmissiveIntensity: 0.90,
      nightUseAccent: true
    });
  }

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_seq_chassis) matByName.mat_seq_chassis.color.set(p.chassis);
    if (matByName.mat_seq_trim) matByName.mat_seq_trim.color.set(p.trim);
    if (matByName.mat_seq_metal) matByName.mat_seq_metal.color.set(p.metal);
    if (matByName.mat_seq_brass) matByName.mat_seq_brass.color.set(p.brass);
    if (matByName.mat_seq_rubber) matByName.mat_seq_rubber.color.set(p.rubber);
    if (matByName.mat_seq_glass) matByName.mat_seq_glass.color.set(p.glass);
    if (matByName.mat_seq_dna_core) {
      matByName.mat_seq_dna_core.color.set(cHex);
      setDayEmissive(matByName.mat_seq_dna_core, cHex, 0.24);
      setNightEmissive(matByName.mat_seq_dna_core, cHex, 1.45);
    }
    if (matByName.mat_seq_dna_strand_b) {
      matByName.mat_seq_dna_strand_b.color.set(p.strandB);
      setDayEmissive(matByName.mat_seq_dna_strand_b, p.strandB, 0.20);
      setNightEmissive(matByName.mat_seq_dna_strand_b, p.strandB, 1.25);
    }
    if (matByName.mat_seq_biometric_pad) {
      setDayEmissive(matByName.mat_seq_biometric_pad, cHex, 0.22);
      setNightEmissive(matByName.mat_seq_biometric_pad, cHex, 0.95);
    }
    if (matByName.mat_seq_telemetry_screen) {
      setDayEmissive(matByName.mat_seq_telemetry_screen, cHex, 0.24);
      setNightEmissive(matByName.mat_seq_telemetry_screen, cHex, 0.90);
    }
  });

  // 1. Primary Chassis & Isolation Feet
  const baseGeo = makeRecessedPanel(
    L.baseW, L.baseH, L.baseD,
    0.056 * S, L.baseH * 0.66, 0.018 * S,
    { upAxis: '+y' }
  );
  const baseMesh = markNamedPart(makeMesh('sequencer_chassis', baseGeo, matChassis));
  baseMesh.position.set(0, L.plinthY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const lowerSkirtGeo = makeRoundedBox(
    L.baseW + 0.018 * S, 0.068 * S, L.baseD + 0.018 * S,
    0.016 * S, 2, L.smooth
  );
  const lowerSkirt = makeMesh('sequencer_lower_bumper', lowerSkirtGeo, matTrim);
  lowerSkirt.position.set(0, L.footH + 0.036 * S, 0);
  animGroup.add(lowerSkirt);
  lowerSkirtGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.014 * S, 2, 2.4);
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.018 * S, 0.082 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`seq_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const collar = makeMesh(`seq_foot_collar_${tag}`, footCollarGeo, matMetal);
      collar.position.set(sx * (L.baseW * 0.5 - 0.068 * S), L.footH + 0.002 * S, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(collar);

      const rivet = makeMesh(`seq_corner_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.deckTopY - 0.028 * S, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rivet);
    }

    // Side recessed intake vents & carry handles
    const sideVentGeo = makeRecessedPanel(0.036 * S, 0.13 * S, 0.24 * S, 0.020 * S, 0.018 * S, 0.006 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const sideVent = makeMesh(`seq_side_vent_${sx > 0 ? 'l' : 'r'}`, sideVentGeo, matTrim);
    sideVent.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.plinthY + 0.015 * S, -0.02 * S);
    animGroup.add(sideVent);
    sideVentGeo.dispose();

    const handlePts = [
      [sx * (L.baseW * 0.5 - 0.008 * S), L.plinthY + 0.095 * S, -0.10 * S],
      [sx * (L.baseW * 0.5 + 0.036 * S), L.plinthY + 0.095 * S, -0.08 * S],
      [sx * (L.baseW * 0.5 + 0.036 * S), L.plinthY + 0.095 * S, 0.08 * S],
      [sx * (L.baseW * 0.5 - 0.008 * S), L.plinthY + 0.095 * S, 0.10 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 12, 8, { profile: 'round' });
    const handle = makeMesh(`seq_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matMetal);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  footGeo.dispose();
  footCollarGeo.dispose();
  rivetGeo.dispose();

  // 2. Front Biometric Palm Scanner Console (+Z)
  const frontHousingGeo = makeRoundedBox(
    L.frontConsoleW, L.frontConsoleH, L.frontConsoleD,
    0.018 * S, 2, L.smooth, 0.94
  );
  const frontHousing = markNamedPart(makeMesh('biometric_console_deck', frontHousingGeo, matTrim));
  frontHousing.position.set(0, L.footH + L.frontConsoleH * 0.5 + 0.012 * S, L.frontConsoleZ);
  animGroup.add(frontHousing);
  frontHousingGeo.dispose();

  const padFrameGeo = makeRecessedPanel(
    L.frontConsoleW * 0.56, 0.028 * S, L.frontConsoleD * 0.72,
    0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }
  );
  const padFrame = markNamedPart(makeMesh('biometric_pad_bezel', padFrameGeo, matMetal));
  padFrame.position.set(-L.frontConsoleW * 0.14, L.footH + L.frontConsoleH + 0.018 * S, L.frontConsoleZ + 0.004 * S);
  animGroup.add(padFrame);
  padFrameGeo.dispose();

  mountSurfaceDecal('biometric_pad_screen', padFrame, matBiometricPad, [L.frontConsoleW * 0.44, L.frontConsoleD * 0.54], {
    face: '+y',
    surfaceOffset: 0.002 * S,
    insideRecess: true,
    recessDepth: 0.011 * S,
    parent: animGroup
  });

  const padGlassGeo = makeRoundedBox(L.frontConsoleW * 0.46, 0.008 * S, L.frontConsoleD * 0.56, 0.003 * S, 1, 2.2);
  const padGlass = makeMesh('biometric_pad_glass', padGlassGeo, matGlass, false);
  padGlass.position.set(-L.frontConsoleW * 0.14, L.footH + L.frontConsoleH + 0.031 * S, L.frontConsoleZ + 0.004 * S);
  animGroup.add(padGlass);
  padGlassGeo.dispose();

  // Tactile status buttons & DNA lock toggle on right of biometric console
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.4));
  for (let bi = 0; bi < 3; bi++) {
    const btnMat = bi === 0 ? matDnaCore : (bi === 1 ? matDnaStrandB : matBrass);
    const btn = makeMesh(`seq_status_btn_${bi + 1}`, btnGeo, btnMat, false);
    btn.position.set(
      L.frontConsoleW * 0.24 + (bi - 1) * 0.048 * S,
      L.footH + L.frontConsoleH + 0.018 * S,
      L.frontConsoleZ - 0.016 * S
    );
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const toggleBaseGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.042 * S, 0.005 * S, 1, 2.4);
  const toggleBase = makeMesh('seq_lock_switch_base', toggleBaseGeo, matMetal);
  toggleBase.position.set(L.frontConsoleW * 0.24, L.footH + L.frontConsoleH + 0.016 * S, L.frontConsoleZ + 0.036 * S);
  animGroup.add(toggleBase);
  toggleBaseGeo.dispose();

  const frontLedStripGeo = makeRoundedBox(L.baseW * 0.62, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const frontLedStrip = makeMesh('seq_front_led_strip', frontLedStripGeo, matDnaCore, false);
  frontLedStrip.position.set(0, L.deckTopY - 0.045 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(frontLedStrip);
  frontLedStripGeo.dispose();

  // 3. Rear Cooling Manifold & Power Conduit (-Z back-3/4 detail)
  const rearBayGeo = makeRecessedPanel(L.baseW * 0.54, 0.16 * S, 0.042 * S, 0.024 * S, 0.022 * S, 0.008 * S, {
    upAxis: '-z'
  });
  const rearBay = markNamedPart(makeMesh('seq_rear_manifold', rearBayGeo, matTrim));
  rearBay.position.set(-L.baseW * 0.14, L.plinthY + 0.02 * S, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const finGeo = makeRoundedBox(L.baseW * 0.44, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4);
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`seq_rear_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(-L.baseW * 0.14, L.plinthY - 0.022 * S + fi * 0.028 * S, -L.baseD * 0.5 - 0.014 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const powerPortGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]
  ], 12);
  const powerPort = makeMesh('seq_rear_power_port', powerPortGeo, matBrass);
  powerPort.rotation.x = -Math.PI * 0.5;
  powerPort.position.set(L.baseW * 0.30, L.plinthY - 0.04 * S, -L.baseD * 0.5 + 0.004 * S);
  animGroup.add(powerPort);
  powerPortGeo.dispose();

  const cablePts = [
    [L.baseW * 0.30, L.plinthY - 0.04 * S, -L.baseD * 0.5 - 0.026 * S],
    [L.baseW * 0.30, L.plinthY - 0.07 * S, -L.baseD * 0.5 - 0.068 * S],
    [L.baseW * 0.22, L.footH + 0.055 * S, -L.baseD * 0.5 - 0.062 * S],
    [L.baseW * 0.16, L.footH + 0.055 * S, -L.baseD * 0.5 + 0.008 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.013 * S, 14, 8, { profile: 'round' });
  const cable = makeMesh('seq_rear_conduit_cable', cableGeo, matRubber);
  animGroup.add(cable);
  cableGeo.dispose();

  mountSurfaceDecal('seq_rear_spec_plate', baseMesh, matRearSpec, [0.22 * S, 0.10 * S], {
    face: '-z',
    offsetUV: [L.baseW * 0.26, 0.065 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Interior Reaction Chamber: Sample Vial Carousel (rotor_pivot) + Holographic DNA Helix (core_pivot)
  const chamberDeckGeo = makeLatheProfile([
    [0, 0], [L.rRotor + 0.045 * S, 0], [L.rRotor + 0.045 * S, 0.024 * S],
    [L.rRotor + 0.025 * S, 0.032 * S], [0, 0.032 * S]
  ], 24);
  const chamberDeck = makeMesh('seq_chamber_bed', chamberDeckGeo, matTrim);
  chamberDeck.position.set(0, L.chamberFloorY - 0.012 * S, L.chamberCenterZ);
  animGroup.add(chamberDeck);
  chamberDeckGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.chamberFloorY + 0.018 * S, L.chamberCenterZ], {
    role: 'rotary_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const carouselGeo = makeLatheProfile([
    [0, 0], [L.rRotor, 0], [L.rRotor, 0.024 * S], [L.rRotor * 0.88, 0.032 * S], [0, 0.032 * S]
  ], 24);
  const carousel = markNamedPart(makeMesh('seq_vial_carousel', carouselGeo, matMetal));
  rotorPivot.add(carousel);
  carouselGeo.dispose();

  const vialGlassGeo = makeLatheProfile([
    [0, 0], [L.rVial, 0], [L.rVial, 0.115 * S], [L.rVial * 0.72, 0.128 * S], [0, 0.128 * S]
  ], 10);
  const vialLiquidGeo = makeLatheProfile([
    [0, 0.008 * S], [L.rVial * 0.74, 0.008 * S], [L.rVial * 0.74, 0.078 * S], [0, 0.078 * S]
  ], 10);
  const vialCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.118 * S], [L.rVial * 0.86, 0.118 * S], [L.rVial * 0.86, 0.142 * S], [0, 0.142 * S]
  ], 10));

  for (let vi = 0; vi < L.vialCount; vi++) {
    const ang = (vi / L.vialCount) * Math.PI * 2 + Math.PI / L.vialCount;
    const vx = Math.cos(ang) * (L.rRotor * 0.74);
    const vz = Math.sin(ang) * (L.rRotor * 0.74);
    const liqMat = vi % 2 === 0 ? matDnaCore : matDnaStrandB;

    const vLiq = makeMesh(`seq_vial_reagent_${vi + 1}`, vialLiquidGeo, liqMat, false);
    vLiq.position.set(vx, 0.024 * S, vz);
    rotorPivot.add(vLiq);

    const vGlass = makeMesh(`seq_vial_tube_${vi + 1}`, vialGlassGeo, matGlass, false);
    vGlass.position.set(vx, 0.024 * S, vz);
    rotorPivot.add(vGlass);

    const vCap = makeMesh(`seq_vial_cap_${vi + 1}`, vialCapGeo, matBrass);
    vCap.position.set(vx, 0.024 * S, vz);
    rotorPivot.add(vCap);
  }
  vialGlassGeo.dispose();
  vialLiquidGeo.dispose();
  vialCapGeo.dispose();

  // Central Borosilicate Reaction Column + Glowing DNA Double Helix (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberFloorY + 0.048 * S, L.chamberCenterZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 0.8 }
  }));

  const colCapBotGeo = makeLatheProfile([
    [0, 0], [L.rColumn + 0.012 * S, 0], [L.rColumn + 0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const colCapBot = makeMesh('seq_core_base_ring', colCapBotGeo, matBrass);
  colCapBot.position.set(0, L.chamberFloorY + 0.040 * S, L.chamberCenterZ);
  animGroup.add(colCapBot);
  colCapBotGeo.dispose();

  const colTubeGeo = makeLatheProfile([
    [0, 0], [L.rColumn, 0], [L.rColumn, L.helixH + 0.03 * S], [0, L.helixH + 0.03 * S]
  ], 16);
  const colTube = makeMesh('seq_core_glass_column', colTubeGeo, matGlass, false);
  colTube.position.set(0, L.chamberFloorY + 0.056 * S, L.chamberCenterZ);
  animGroup.add(colTube);
  colTubeGeo.dispose();

  const strandPtsA = [];
  const strandPtsB = [];
  const helixSteps = 18;
  for (let hi = 0; hi <= helixSteps; hi++) {
    const t = hi / helixSteps;
    const y = 0.018 * S + t * L.helixH;
    const theta = t * Math.PI * 2.4;
    strandPtsA.push([Math.cos(theta) * L.rHelix, y, Math.sin(theta) * L.rHelix]);
    strandPtsB.push([Math.cos(theta + Math.PI) * L.rHelix, y, Math.sin(theta + Math.PI) * L.rHelix]);
  }
  const strandAGeo = makeTaperedTube(strandPtsA, 0.0085 * S, 20, 8, { profile: 'round' });
  const strandBGeo = makeTaperedTube(strandPtsB, 0.0085 * S, 20, 8, { profile: 'round' });
  const strandA = markNamedPart(makeMesh('dna_helix_strand_a', strandAGeo, matDnaCore, false));
  const strandB = markNamedPart(makeMesh('dna_helix_strand_b', strandBGeo, matDnaStrandB, false));
  corePivot.add(strandA);
  corePivot.add(strandB);
  strandAGeo.dispose();
  strandBGeo.dispose();

  for (let ri = 0; ri < 7; ri++) {
    const idx = Math.round(((ri + 0.5) / 7) * helixSteps);
    const pA = strandPtsA[idx];
    const pB = strandPtsB[idx];
    makeStrutBetween(
      `dna_base_pair_${ri + 1}`, pA, pB, 0.0055 * S,
      ri % 2 === 0 ? matDnaCore : matDnaStrandB,
      { embed: 0.004 * S, radialSeg: 6, shadow: false, parent: corePivot }
    );
  }

  // Optical Laser Readhead Assembly inside left chamber wall
  const laserArmMount = makeMesh(
    'seq_laser_mount',
    makeRoundedBox(0.044 * S, 0.16 * S, 0.054 * S, 0.008 * S, 1, 2.4),
    matMetal
  );
  laserArmMount.position.set(-L.baseW * 0.38, L.chamberFloorY + 0.095 * S, L.chamberCenterZ);
  animGroup.add(laserArmMount);

  const laserEmitterGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.016 * S, 0.056 * S], [0.011 * S, 0.064 * S], [0, 0.064 * S]
  ], 10);
  const laserEmitter = makeMesh('seq_laser_emitter', laserEmitterGeo, matBrass);
  laserEmitter.rotation.z = -Math.PI * 0.5;
  laserEmitter.position.set(-L.baseW * 0.36, L.chamberFloorY + 0.14 * S, L.chamberCenterZ);
  animGroup.add(laserEmitter);
  laserEmitterGeo.dispose();

  // 5. Hinged Bio-Containment Hood (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.lidW, L.lidW * 0.94, L.lidH,
    L.lidD, L.lidD * 0.94, L.archH,
    { hollow: true, wallThickness: 0.028 * S }
  );
  const lidMesh = markNamedPart(makeMesh('containment_hood_glass', lidGeo, matGlass, false));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.058 * S, 0.060 * S, L.lidH + 0.014 * S,
    L.lidD + 0.020 * S, L.lidD + 0.024 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.lidW * 0.36], [2, L.lidW * 0.36]]) {
    const band = makeMesh(`hood_frame_rib_${bIdx}`, bandGeo, matMetal);
    band.position.set(bx, L.lidH * 0.5, L.lidD * 0.5);
    lidOffset.add(band);

    const hingeKnuckle = makeMesh(
      `hood_hinge_knuckle_${bIdx}`,
      makeRoundedBox(0.068 * S, 0.044 * S, 0.046 * S, 0.010 * S, 1, 2.4),
      matTrim
    );
    hingeKnuckle.position.set(bx, 0, -0.004 * S);
    lidOffset.add(hingeKnuckle);
  }
  bandGeo.dispose();

  const hoodLatchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0.024 * S], [0.075 * S, 0.024 * S], [0.060 * S, -0.026 * S], [-0.060 * S, -0.026 * S]],
    0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const hoodLatch = markNamedPart(makeMesh('hood_front_handle', hoodLatchGeo, matMetal));
  hoodLatch.position.set(0, 0.024 * S, L.lidD + 0.016 * S);
  lidOffset.add(hoodLatch);
  hoodLatchGeo.dispose();

  const hoodCrownRailGeo = makeRoundedBox(L.lidW * 0.74, 0.022 * S, 0.048 * S, 0.008 * S, 1, 2.4);
  const hoodCrownRail = makeMesh('hood_crown_rail', hoodCrownRailGeo, matChassis);
  hoodCrownRail.position.set(0, L.lidH + L.archH + 0.004 * S, L.lidD * 0.5);
  lidOffset.add(hoodCrownRail);
  hoodCrownRailGeo.dispose();

  // 6. Optional Asymmetric Telemetry Monitor Arm (+X side, clear of lid sweep)
  let monitorHousing = null;
  if (L.hasTelemetryArm) {
    const armCollarGeo = makeRoundedBox(0.048 * S, 0.088 * S, 0.088 * S, 0.010 * S, 1, 2.4);
    const armCollar = makeMesh('telemetry_arm_mount', armCollarGeo, matMetal);
    armCollar.position.set(L.baseW * 0.5 + 0.014 * S, L.deckTopY - 0.085 * S, -0.10 * S);
    animGroup.add(armCollar);
    armCollarGeo.dispose();

    const pMount = [L.baseW * 0.5 + 0.026 * S, L.deckTopY - 0.085 * S, -0.10 * S];
    const pElbow = [L.baseW * 0.5 + 0.135 * S, L.deckTopY + 0.065 * S, -0.08 * S];
    const pScreenBack = [L.baseW * 0.5 + 0.145 * S, L.deckTopY + 0.205 * S, -0.02 * S];

    makeStrutBetween('telemetry_arm_lower', pMount, pElbow, [0.016 * S, 0.014 * S], matMetal, {
      embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('telemetry_arm_upper', pElbow, pScreenBack, [0.014 * S, 0.013 * S], matTrim, {
      embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });

    const elbowJoint = makeMesh(
      'telemetry_arm_joint',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 1))),
      matBrass
    );
    elbowJoint.position.set(pElbow[0], pElbow[1], pElbow[2]);
    animGroup.add(elbowJoint);

    const monW = 0.28 * S;
    const monH = 0.17 * S;
    const monD = 0.036 * S;
    const monGeo = makeRecessedPanel(monW, monH, monD, 0.018 * S, 0.012 * S, 0.008 * S, { upAxis: '+z' });
    monitorHousing = markNamedPart(makeMesh('telemetry_monitor_housing', monGeo, matTrim));
    monitorHousing.position.set(pScreenBack[0], pScreenBack[1], pScreenBack[2] + 0.012 * S);
    monitorHousing.rotation.y = -0.26;
    animGroup.add(monitorHousing);
    monGeo.dispose();

    if (matTelemetryScreen) {
      mountSurfaceDecal('telemetry_monitor_display', monitorHousing, matTelemetryScreen, [monW * 0.84, monH * 0.78], {
        face: '+z',
        surfaceOffset: 0.002 * S,
        insideRecess: true,
        recessDepth: 0.009 * S,
        parent: monitorHousing
      });
    }
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.chamberFloorY + 0.06 * S, L.chamberCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.frontConsoleW * 0.14, L.footH + L.frontConsoleH + 0.036 * S, L.frontConsoleZ + 0.004 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.016 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_sequencer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_sequencer_hood',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
  });
  if (monitorHousing) {
    addAutoCollider(monitorHousing, {
      name: 'col_telemetry_monitor',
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