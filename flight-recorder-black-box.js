// Asset: flight_recorder_black_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Ruggedized aviation Flight Data Recorder (FDR) with hinged armored hatch, ULB pinger & CSMU core.

export const meta = {
  id: 'flight_recorder_black_box',
  name: 'Flight Recorder Black Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'inspectable_device', 'customizable_colorway'],
  sceneTags: ['aviation', 'flight_recorder', 'black_box', 'avionics', 'industrial', 'emergency', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside armored telemetry bay for memory module, drive, or status beacon VFX',
    top_stack: 'Top center of closed armored hatch for stacking tools, logs, or small instruments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aviation_orange',
      options: ['aviation_orange', 'test_yellow', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    recorderWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasMemoryCore: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeaconAndCage: {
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
      label: 'International Orange FDR',
      values: {
        colorway: 'aviation_orange',
        accentColor: '',
        recorderWidth: 0.56,
        hasMemoryCore: true,
        hasBeaconAndCage: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Empty Chassis',
      values: {
        colorway: 'tactical_slate',
        accentColor: '',
        recorderWidth: 0.44,
        hasMemoryCore: false,
        hasBeaconAndCage: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Wide Open Inspection Unit',
      values: {
        colorway: 'aviation_orange',
        accentColor: '',
        recorderWidth: 0.72,
        hasMemoryCore: true,
        hasBeaconAndCage: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Active Locator Beacon',
      values: {
        colorway: 'tactical_slate',
        accentColor: '#00E5FF',
        recorderWidth: 0.60,
        hasMemoryCore: true,
        hasBeaconAndCage: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Flight Test Yellow Recorder',
      values: {
        colorway: 'test_yellow',
        accentColor: '#FF9E2C',
        recorderWidth: 0.64,
        hasMemoryCore: true,
        hasBeaconAndCage: false,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'avionics_diagnostic_deck',
    'emergency_locator_transponder',
    'cockpit_voice_cassette_pack',
    'crash_recovery_beacon_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aviation_orange', 'test_yellow', 'tactical_slate'], 'aviation_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const recorderWidth = clamp(options.recorderWidth, 0.44, 0.72, 0.56);
  const hasMemoryCore = options.hasMemoryCore !== undefined ? Boolean(options.hasMemoryCore) : true;
  const hasBeaconAndCage = options.hasBeaconAndCage !== undefined ? Boolean(options.hasBeaconAndCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, recorderWidth, hasMemoryCore, hasBeaconAndCage, openAmount, nightMode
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
    aviation_orange: {
      shell: '#F25C19',
      shellDark: '#C8430D',
      rubber: '#2A2F36',
      steel: '#BCC6D1',
      darkMetal: '#3A414B',
      brass: '#D4A24C',
      tape: '#EEF4FA',
      led: '#FF3B30'
    },
    test_yellow: {
      shell: '#E8B824',
      shellDark: '#BC8F14',
      rubber: '#2B3038',
      steel: '#C0C9D4',
      darkMetal: '#3D444E',
      brass: '#D8A648',
      tape: '#F2F6FA',
      led: '#FF9E2C'
    },
    tactical_slate: {
      shell: '#4B5563',
      shellDark: '#333B46',
      rubber: '#23272E',
      steel: '#B2BDC9',
      darkMetal: '#2E343D',
      brass: '#CC9A44',
      tape: '#F25C19',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aviation_orange;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const boxW = recorderWidth * S;
  const boxH = 0.34 * S;
  const boxD = 0.78 * S;
  const footH = 0.032 * S;
  const wallT = 0.044 * S;
  const recessDepth = boxH * 0.72;
  const cavityFloorY = footH + boxH - recessDepth;
  const lidH = 0.068 * S;
  const gasketH = 0.008 * S;
  const lidHingeY = footH + boxH + gasketH;
  const lidHingeZ = -boxD * 0.5;
  const rUlb = 0.034 * S;
  const ulbLen = Math.min(boxW * 0.62, 0.32 * S);
  const rCsmu = Math.min((boxW - wallT * 2) * 0.24, 0.095 * S);
  const csmuLen = Math.min((boxD - wallT * 2) * 0.42, 0.26 * S);

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallT, recessDepth, cavityFloorY,
    lidH, gasketH, lidHingeY, lidHingeZ, rUlb, ulbLen, rCsmu, csmuLen
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.48);

  const matShell = makeMat('mat_fdr_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.42,
    metalness: 0.14,
    hdrMetalness: 0.28,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matShellDark = makeMat('mat_fdr_shell_dark', 'primary_surface', {
    color: pal.shellDark,
    roughness: 0.52,
    metalness: 0.12,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_fdr_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_fdr_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matDarkMetal = makeMat('mat_fdr_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_fdr_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matTape = makeMat('mat_fdr_tape', 'secondary_trim', {
    color: pal.tape,
    roughness: 0.30,
    metalness: 0.36,
    hdrMetalness: 0.62
  });
  const matCable = makeMat('mat_fdr_cable', 'cloth_accent', {
    color: '#2F3640',
    roughness: 0.74,
    metalness: 0.04,
    microTexture: true,
    microKind: 'carbon_weave'
  });
  const matGlass = makeMat('mat_fdr_glass', 'glass_clear', {
    color: '#9BE0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_fdr_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aviation_orange;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fdr_shell) matByName.mat_fdr_shell.color.set(p.shell);
    if (matByName.mat_fdr_shell_dark) matByName.mat_fdr_shell_dark.color.set(p.shellDark);
    if (matByName.mat_fdr_rubber) matByName.mat_fdr_rubber.color.set(p.rubber);
    if (matByName.mat_fdr_steel) matByName.mat_fdr_steel.color.set(p.steel);
    if (matByName.mat_fdr_dark_metal) matByName.mat_fdr_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_fdr_brass) matByName.mat_fdr_brass.color.set(p.brass);
    if (matByName.mat_fdr_tape) matByName.mat_fdr_tape.color.set(p.tape);
    if (matByName.mat_fdr_led) {
      matByName.mat_fdr_led.color.set(lHex);
      setDayEmissive(matByName.mat_fdr_led, lHex, 0.24);
      setNightEmissive(matByName.mat_fdr_led, lHex, 1.55);
    }
  });

  // 1. Primary Hollow Armored Chassis (Upward-Opening Cavity)
  const baseGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('fdr_chassis_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Waterproof perimeter weather-seal gasket on upper rim
  const gasketGeo = makeRecessedPanel(L.boxW - 0.014 * S, L.gasketH + 0.008 * S, L.boxD - 0.014 * S, 0.022 * S, L.gasketH + 0.004 * S, 0.002 * S, { upAxis: '+y', omitBack: true });
  const gasketMesh = makeMesh('fdr_rim_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, L.footH + L.boxH + L.gasketH * 0.5 - 0.002 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 2. Shock-Isolation Feet, Avionics Rack Slide Rails & Corner Bumpers
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.012 * S, 0.088 * S, 0.012 * S, 2, smoothVal));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.082 * S, 0.056 * S, 0.012 * S, 2, smoothVal));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, L.boxD * 0.84, 0.006 * S, 1, 2.8));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.boxH * 0.80, 0.036 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const rail = makeMesh(`fdr_rack_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matDarkMetal);
    rail.position.set(sx * (L.boxW * 0.5 - 0.028 * S), L.footH - 0.004 * S, 0);
    animGroup.add(rail);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`fdr_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.062 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.boxD * 0.5 - 0.072 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`fdr_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.boxW * 0.5 - 0.016 * S), L.footH + 0.044 * S, sz * (L.boxD * 0.5 - 0.016 * S));
      animGroup.add(bumper);

      const rib = makeMesh(`fdr_side_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matShellDark);
      rib.position.set(sx * (L.boxW * 0.5 + 0.002 * S), L.footH + L.boxH * 0.52, sz * (L.boxD * 0.34));
      animGroup.add(rib);

      const rivet = makeMesh(`fdr_side_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boxW * 0.5 + 0.010 * S), L.footH + L.boxH * 0.84, sz * (L.boxD * 0.34));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); bumperGeo.dispose(); railGeo.dispose(); ribGeo.dispose(); rivetGeo.dispose();

  // 3. Front Panel Hardware (+Z): Heavy Pull Handle, Diagnostic Port, Status LED & Optional ULB Pinger
  const handleSpan = L.boxW * 0.44;
  const handleY = L.footH + L.boxH * 0.74;
  const handleGeo = makeTaperedTube([
    [-handleSpan * 0.5, handleY, L.boxD * 0.5 - 0.010 * S],
    [-handleSpan * 0.5, handleY, L.boxD * 0.5 + 0.056 * S],
    [-handleSpan * 0.42, handleY, L.boxD * 0.5 + 0.068 * S],
    [handleSpan * 0.42, handleY, L.boxD * 0.5 + 0.068 * S],
    [handleSpan * 0.5, handleY, L.boxD * 0.5 + 0.056 * S],
    [handleSpan * 0.5, handleY, L.boxD * 0.5 - 0.010 * S]
  ], 0.013 * S, 18, 10);
  const handleMesh = markNamedPart(makeMesh('fdr_front_handle', handleGeo, matSteel));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripSleeveGeo = makeLatheProfile([
    [0, -handleSpan * 0.30], [0.017 * S, -handleSpan * 0.30], [0.019 * S, -handleSpan * 0.27],
    [0.019 * S, handleSpan * 0.27], [0.017 * S, handleSpan * 0.30], [0, handleSpan * 0.30]
  ], 12);
  const gripSleeve = makeMesh('fdr_handle_grip', gripSleeveGeo, matRubber);
  gripSleeve.rotation.z = Math.PI / 2;
  gripSleeve.position.set(0, handleY, L.boxD * 0.5 + 0.068 * S);
  animGroup.add(gripSleeve);
  gripSleeveGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.030 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const clevis = makeMesh(`fdr_handle_mount_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matDarkMetal);
    clevis.position.set(sx * handleSpan * 0.5, handleY, L.boxD * 0.5 + 0.004 * S);
    animGroup.add(clevis);
  }
  clevisGeo.dispose();

  // Front Diagnostic Connector Port & Glowing Status Beacon LED
  const diagX = L.boxW * 0.31;
  const diagY = L.footH + L.boxH * 0.54;
  const diagCollarGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.030 * S, 0.022 * S], [0.024 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const diagCollar = markNamedPart(makeMesh('fdr_diag_port', diagCollarGeo, matDarkMetal));
  diagCollar.rotation.x = Math.PI / 2;
  diagCollar.position.set(diagX, diagY, L.boxD * 0.5 - 0.006 * S);
  animGroup.add(diagCollar);
  diagCollarGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.016 * S], [0.015 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  const ledBezel = makeMesh('fdr_led_bezel', ledBezelGeo, matDarkMetal);
  ledBezel.rotation.x = Math.PI / 2;
  ledBezel.position.set(-diagX, diagY, L.boxD * 0.5 - 0.006 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledDomeGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('fdr_status_led', ledDomeGeo, matLed, false));
  ledMesh.position.set(-diagX, diagY, L.boxD * 0.5 + 0.014 * S);
  animGroup.add(ledMesh);
  ledDomeGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
  const ledLens = makeMesh('fdr_led_lens', ledLensGeo, matGlass, false);
  ledLens.position.set(-diagX, diagY, L.boxD * 0.5 + 0.014 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Underwater Locator Beacon (ULB Acoustic Pinger) on Front Face
  if (hasBeaconAndCage) {
    const ulbY = L.footH + L.boxH * 0.30;
    const ulbZ = L.boxD * 0.5 + L.rUlb + 0.012 * S;
    const ulbGeo = makeLatheProfile([
      [0, -L.ulbLen * 0.5],
      [L.rUlb * 0.85, -L.ulbLen * 0.5],
      [L.rUlb, -L.ulbLen * 0.44],
      [L.rUlb, L.ulbLen * 0.36],
      [L.rUlb * 0.92, L.ulbLen * 0.42],
      [L.rUlb * 0.72, L.ulbLen * 0.5],
      [0, L.ulbLen * 0.5]
    ], 16);
    const ulbMesh = markNamedPart(makeMesh('fdr_ulb_pinger', ulbGeo, matSteel));
    ulbMesh.rotation.z = -Math.PI / 2;
    ulbMesh.position.set(0, ulbY, ulbZ);
    animGroup.add(ulbMesh);
    ulbGeo.dispose();

    const ulbTipGeo = makeLatheProfile([
      [0, 0], [L.rUlb * 0.74, 0], [L.rUlb * 0.74, 0.016 * S], [L.rUlb * 0.55, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const ulbTip = makeMesh('fdr_ulb_sensor_tip', ulbTipGeo, matBrass);
    ulbTip.rotation.z = -Math.PI / 2;
    ulbTip.position.set(L.ulbLen * 0.48, ulbY, ulbZ);
    animGroup.add(ulbTip);
    ulbTipGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.rUlb * 2.25, L.rUlb * 2.35, 0.006 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const strap = makeMesh(`fdr_ulb_clamp_${sx > 0 ? 'l' : 'r'}`, strapGeo, matDarkMetal);
      strap.position.set(sx * L.ulbLen * 0.28, ulbY, L.boxD * 0.5 + L.rUlb * 0.88);
      animGroup.add(strap);
    }
    strapGeo.dispose();
  }

  // 4. Rear Face (-Z): ARINC 600 Multi-Pin Avionics Connector & Cooling Heatsink Fins
  const arincW = L.boxW * 0.38;
  const arincH = L.boxH * 0.46;
  const arincGeo = makeRecessedPanel(arincW, arincH, 0.032 * S, 0.016 * S, 0.018 * S, 0.005 * S, { face: '-z' });
  const arincBlock = markNamedPart(makeMesh('fdr_rear_arinc_connector', arincGeo, matDarkMetal));
  arincBlock.position.set(L.boxW * 0.20, L.footH + L.boxH * 0.48, -L.boxD * 0.5 - 0.008 * S);
  animGroup.add(arincBlock);
  arincGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.024 * S, 6);
  for (const [pi, px, py] of [[1, -0.042, 0.024], [2, 0.042, 0.024], [3, -0.042, -0.024], [4, 0.042, -0.024]]) {
    const pin = makeMesh(`fdr_arinc_pin_${pi}`, pinGeo, matBrass);
    pin.rotation.x = Math.PI / 2;
    pin.position.set(L.boxW * 0.20 + px * S, L.footH + L.boxH * 0.48 + py * S, -L.boxD * 0.5 - 0.018 * S);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.boxH * 0.56, 0.026 * S, 0.003 * S, 1, 2.8));
  for (let fi = 0; fi < 4; fi++) {
    const fx = -L.boxW * 0.34 + fi * 0.034 * S;
    const fin = makeMesh(`fdr_rear_heatsink_${fi + 1}`, finGeo, matDarkMetal);
    fin.position.set(fx, L.footH + L.boxH * 0.48, -L.boxD * 0.5 - 0.006 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 5. Interior Bay: Crash-Survivable Memory Unit (CSMU) Drum, Shock Cradles & Telemetry Board
  if (hasMemoryCore) {
    const csmuY = L.cavityFloorY + L.rCsmu + 0.018 * S;
    const csmuZ = -L.boxD * 0.14;
    const csmuGeo = makeLatheProfile([
      [0, -L.csmuLen * 0.5],
      [L.rCsmu * 0.88, -L.csmuLen * 0.5],
      [L.rCsmu, -L.csmuLen * 0.42],
      [L.rCsmu, L.csmuLen * 0.42],
      [L.rCsmu * 0.88, L.csmuLen * 0.5],
      [0, L.csmuLen * 0.5]
    ], 18);
    const csmuMesh = markNamedPart(makeMesh('fdr_csmu_memory_core', csmuGeo, matSteel));
    csmuMesh.rotation.x = Math.PI / 2;
    csmuMesh.position.set(0, csmuY, csmuZ);
    animGroup.add(csmuMesh);
    csmuGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCsmu * 2.35, L.rCsmu * 1.15, 0.030 * S, 0.008 * S, 1, 2.6));
    for (const sz of [-1, 1]) {
      const cradle = makeMesh(`fdr_csmu_cradle_${sz > 0 ? 'f' : 'b'}`, cradleGeo, matRubber);
      cradle.position.set(0, L.cavityFloorY + L.rCsmu * 0.55, csmuZ + sz * L.csmuLen * 0.30);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const pcbW = (L.boxW - L.wallT * 2) * 0.78;
    const pcbD = (L.boxD - L.wallT * 2) * 0.32;
    const pcbGeo = bakeConvexEdgeHighlight(makeRoundedBox(pcbW, 0.022 * S, pcbD, 0.005 * S, 1, 2.8));
    const pcbMesh = markNamedPart(makeMesh('fdr_telemetry_pcb', pcbGeo, matDarkMetal));
    pcbMesh.position.set(0, L.cavityFloorY + 0.014 * S, L.boxD * 0.22);
    animGroup.add(pcbMesh);
    pcbGeo.dispose();

    const matPcbDecal = makeCanvasDecal('mat_fdr_pcb_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#183C2E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#1E242B';
      ctx2d.fillRect(w * 0.14, h * 0.22, w * 0.28, h * 0.56);
      ctx2d.fillRect(w * 0.56, h * 0.26, w * 0.30, h * 0.48);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CSMU-NV', w * 0.28, h * 0.55, w * 0.24);
      ctx2d.fillText('FDR-BUS', w * 0.71, h * 0.55, w * 0.26);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.22 });
    mountSurfaceDecal('fdr_pcb_graphic', pcbMesh, matPcbDecal, [pcbW * 0.88, pcbD * 0.82], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const cableGeo = makeTaperedTube([
      [0, csmuY, csmuZ + L.csmuLen * 0.46],
      [0.032 * S, csmuY - 0.020 * S, csmuZ + L.csmuLen * 0.62],
      [0.024 * S, L.cavityFloorY + 0.026 * S, L.boxD * 0.14]
    ], 0.011 * S, 12, 8);
    const cableMesh = makeMesh('fdr_telemetry_harness', cableGeo, matCable);
    animGroup.add(cableMesh);
    cableGeo.dispose();

    const coreLedGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const coreLed = makeMesh('fdr_interior_led', coreLedGeo, matLed, false);
    coreLed.position.set(-pcbW * 0.36, L.cavityFloorY + 0.028 * S, L.boxD * 0.22);
    animGroup.add(coreLed);
    coreLedGeo.dispose();
  }

  // 6. Side & Rear Stencil Decals
  const matSideEnDecal = makeCanvasDecal('mat_fdr_side_en_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.fillRect(8, 12, w - 16, 18);
    ctx2d.fillRect(8, h - 30, w - 16, 18);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLIGHT RECORDER', w * 0.5, h * 0.47, w - 32);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('DO NOT OPEN', w * 0.5, h * 0.72, w - 32);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.12 });

  const matSideFrDecal = makeCanvasDecal('mat_fdr_side_fr_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.fillRect(8, 12, w - 16, 18);
    ctx2d.fillRect(8, h - 30, w - 16, 18);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ENREGISTREUR DE VOL', w * 0.5, h * 0.47, w - 32);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('NE PAS OUVRIR', w * 0.5, h * 0.72, w - 32);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('fdr_side_stencil_l', baseMesh, matSideEnDecal, [L.boxD * 0.54, L.boxH * 0.54], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('fdr_side_stencil_r', baseMesh, matSideFrDecal, [L.boxD * 0.54, L.boxH * 0.54], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Hinged Armored Top Hatch (`lid_pivot` -> `lid_open_offset`, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidW = L.boxW + 0.010 * S;
  const lidD = L.boxD + 0.010 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidH, lidD, 0.014 * S, 2, smoothVal));
  const lidMesh = markNamedPart(makeMesh('fdr_armored_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top retroreflective safety stripes (front & rear edges, clear of center stencil)
  const stripeGeo = makeRoundedBox(lidW * 0.74, 0.008 * S, 0.044 * S, 0.002 * S, 1, 2.8);
  for (const sz of [-1, 1]) {
    const stripe = makeMesh(`fdr_top_stripe_${sz > 0 ? 'f' : 'b'}`, stripeGeo, matTape);
    stripe.position.set(0, L.lidH + 0.002 * S, L.boxD * 0.5 + sz * (L.boxD * 0.36));
    lidOffset.add(stripe);
  }
  stripeGeo.dispose();

  // Top Warning Stencil Decal
  const matTopDecal = makeCanvasDecal('mat_fdr_top_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#181C22';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLIGHT RECORDER', w * 0.5, h * 0.42, w - 48);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('DO NOT OPEN', w * 0.5, h * 0.66, w - 48);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TSO-C124B · 260C / 3400G', w * 0.5, h * 0.84, w - 48);
  }, { width: 512, height: 320, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('fdr_top_stencil', lidMesh, matTopDecal, [L.boxW * 0.66, L.boxD * 0.46], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Rear Hinge Barrels bridging chassis and lid at Z = lidHingeZ
  const hingeGeo = makeLatheProfile([
    [0, -0.044 * S], [0.018 * S, -0.044 * S], [0.018 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`fdr_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(sx * L.boxW * 0.32, 0, -0.006 * S);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  // Front Over-Center Locking Latches (lid) + Catch Plates (base)
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.028 * S], [0.024 * S, 0.028 * S], [0.020 * S, -0.044 * S], [-0.020 * S, -0.044 * S]],
    0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const lx = sx * L.boxW * 0.30;
    const latch = makeMesh(`fdr_lid_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matSteel);
    latch.position.set(lx, 0.014 * S, L.boxD + 0.014 * S);
    lidOffset.add(latch);

    const catchPlate = makeMesh(`fdr_base_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matBrass);
    catchPlate.position.set(lx, L.footH + L.boxH - 0.022 * S, L.boxD * 0.5 + 0.006 * S);
    animGroup.add(catchPlate);
  }
  latchGeo.dispose(); catchGeo.dispose();

  // Optional Top Protective Roll-Bar Rails on Lid Edges
  if (hasBeaconAndCage) {
    for (const sx of [-1, 1]) {
      const rx = sx * (L.boxW * 0.5 - 0.036 * S);
      const rollBarGeo = makeTaperedTube([
        [rx, L.lidH - 0.008 * S, L.boxD * 0.14],
        [rx, L.lidH + 0.036 * S, L.boxD * 0.18],
        [rx, L.lidH + 0.036 * S, L.boxD * 0.82],
        [rx, L.lidH - 0.008 * S, L.boxD * 0.86]
      ], 0.010 * S, 16, 8);
      const rollBar = markNamedPart(makeMesh(`fdr_top_rollbar_${sx > 0 ? 'l' : 'r'}`, rollBarGeo, matDarkMetal));
      lidOffset.add(rollBar);
      rollBarGeo.dispose();
    }
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_fdr_chassis',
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