// Asset: synthetic_organ_cooler | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Openable bio-cryo transport cooler with articulated hinged lid, OLED telemetry, external cryo pods, and sculpted synthetic organ.

export const meta = {
  id: 'synthetic_organ_cooler',
  name: 'Synthetic Organ Cooler',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'medical_cryo_case', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'medical', 'cryo', 'cooler', 'synthetic_organ', 'scifi', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bio-cryo chamber cradle for synthetic organ or cryo-vial pickups',
    top_stack: 'Top center of cooler lid for stacking medkits, data pads, or small props',
    slot_1: 'Side auxiliary cryo-port mount for external coolant canister or tether'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'trauma_crimson', 'black_market_slate']
    },
    coolerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.04,
      step: 0.04
    },
    hasSyntheticOrgan: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cryoPodCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 2,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Cryo Unit',
      values: { colorway: 'clinical_white', coolerWidth: 0.78, hasSyntheticOrgan: true, cryoPodCount: 2, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Case',
      values: { colorway: 'trauma_crimson', coolerWidth: 0.62, hasSyntheticOrgan: false, cryoPodCount: 0, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Dual-Pod Transport',
      values: { colorway: 'trauma_crimson', coolerWidth: 1.04, hasSyntheticOrgan: true, cryoPodCount: 2, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Bio-Stasis Night',
      values: { colorway: 'black_market_slate', coolerWidth: 0.82, hasSyntheticOrgan: true, cryoPodCount: 1, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Black-Market Empty Case',
      values: { colorway: 'black_market_slate', coolerWidth: 0.92, hasSyntheticOrgan: false, cryoPodCount: 1, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cryo_coolant_canister',
    'cyber_medkit_case',
    'bio_stasis_vial_rack',
    'surgical_scanner_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeImplicitBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'trauma_crimson', 'black_market_slate'], 'clinical_white');
  const coolerWidth = clamp(options.coolerWidth, 0.62, 1.04, 0.78);
  const hasSyntheticOrgan = options.hasSyntheticOrgan !== undefined ? Boolean(options.hasSyntheticOrgan) : true;
  const cryoPodCount = clampInt(options.cryoPodCount, 0, 2, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, coolerWidth, hasSyntheticOrgan, cryoPodCount, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white: {
      shell: '#DCE5EE', bumper: '#2E3540', metal: '#A8B5C4', liner: '#6D8DA6',
      accent: '#E04848', organ: '#D95B7A', glow: '#00E5FF', pod: '#4287B8'
    },
    trauma_crimson: {
      shell: '#B8343E', bumper: '#272C34', metal: '#B8C4D0', liner: '#5A768C',
      accent: '#F2B83B', organ: '#E06482', glow: '#FF9E2C', pod: '#D97B29'
    },
    black_market_slate: {
      shell: '#3F4856', bumper: '#1F242B', metal: '#8894A4', liner: '#465B6E',
      accent: '#FF4B6E', organ: '#C44D8A', glow: '#FF3B6B', pod: '#3C9E8C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;

  const S = scaleVal;
  const baseW = coolerWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.48 * S;
  const footH = 0.036 * S;
  const wallThick = 0.052 * S;
  const recessDepth = baseH * 0.76;
  const cavityFloorY = footH + baseH - recessDepth;
  const lidH = 0.112 * S;
  const lidArchH = 0.046 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rPod = 0.046 * S;
  const podH = baseH * 0.72;
  const rOrgan = Math.min(baseW * 0.15, baseD * 0.21);
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, recessDepth, cavityFloorY,
    lidH, lidArchH, lidHingeY, lidHingeZ, rPod, podH, rOrgan,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
  });

  const matShell = makeMat('mat_cooler_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBumper = makeMat('mat_cooler_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cooler_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_cooler_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.65
  });
  const matAccent = makeMat('mat_cooler_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.42, metalness: 0.08
  });
  const matPod = makeMat('mat_cryo_pod', 'metal_hardware', {
    color: pal.pod, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.85
  });
  const matOrgan = makeMat('mat_organ_tissue', 'organic_skin', {
    color: pal.organ, roughness: 0.32, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.22
  });
  const matGlass = makeMat('mat_cryo_glass', 'glass_clear', {
    color: '#9EE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_cryo_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  const matTelemetry = makeCanvasDecal('mat_front_telemetry', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('-196 C', 26, 76, w - 52);
    ctx2d.fillStyle = '#56E39F';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('BIO-STASIS: NOMINAL', 26, 122, w - 52);
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(26, 188);
    ctx2d.lineTo(118, 188);
    ctx2d.lineTo(146, 150);
    ctx2d.lineTo(176, 222);
    ctx2d.lineTo(204, 174);
    ctx2d.lineTo(234, 188);
    ctx2d.lineTo(w - 28, 188);
    ctx2d.stroke();
    ctx2d.fillStyle = '#8FB6CC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('UNIT SYN-04 // O2 99%', 26, 234, w - 52);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.08,
    transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });

  const matLidStencil = makeCanvasDecal('mat_lid_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D93848';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#D93848';
    ctx2d.fillRect(46, 86, 84, 28);
    ctx2d.fillRect(74, 58, 28, 84);
    ctx2d.fillStyle = '#252C36';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('BIO-CRYO', 156, 98, w - 182);
    ctx2d.fillStyle = '#D93848';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('SYNTHETIC ORGAN', 156, 142, w - 182);
    ctx2d.fillStyle = '#4B5563';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('KEEP SEALED // -196C', 46, 214, w - 92);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04, alphaTest: 0.35 });

  const matBackSpec = makeCanvasDecal('mat_back_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(16 + i * 40, 12, 22, 16);
    }
    ctx2d.fillStyle = '#DCE5EE';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('CRYO-MED MK4', 18, 66, w - 36);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('PRESSURIZED N2 VENT', 18, 102, w - 36);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    if (matByName.mat_cooler_shell) matByName.mat_cooler_shell.color.set(p.shell);
    if (matByName.mat_cooler_bumper) matByName.mat_cooler_bumper.color.set(p.bumper);
    if (matByName.mat_cooler_metal) matByName.mat_cooler_metal.color.set(p.metal);
    if (matByName.mat_cooler_liner) matByName.mat_cooler_liner.color.set(p.liner);
    if (matByName.mat_cooler_accent) matByName.mat_cooler_accent.color.set(p.accent);
    if (matByName.mat_cryo_pod) matByName.mat_cryo_pod.color.set(p.pod);
    if (matByName.mat_organ_tissue) matByName.mat_organ_tissue.color.set(p.organ);
    if (matByName.mat_cryo_glow) {
      matByName.mat_cryo_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_cryo_glow, p.glow, 0.28);
      setNightEmissive(matByName.mat_cryo_glow, p.glow, 1.45);
    }
    if (matByName.mat_front_telemetry) {
      setDayEmissive(matByName.mat_front_telemetry, p.glow, 0.25);
      setNightEmissive(matByName.mat_front_telemetry, p.glow, 1.15);
    }
  });

  // 1. Hollow Base Hull + Corner Bumpers + Feet
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('cooler_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.014 * S, 2, L.smoothness));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH * 0.88, 0.068 * S, 0.014 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`cooler_foot_${tag}`, footGeo, matBumper);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`cooler_bumper_${tag}`, bumperGeo, matBumper);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`cooler_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.82, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); bumperGeo.dispose(); rivetGeo.dispose();

  // Top Rim Pressurized Gasket
  const gw = L.baseW * 0.5 - L.wallThick * 0.5;
  const gd = L.baseD * 0.5 - L.wallThick * 0.5;
  const gasketGeo = makeTaperedTube(
    [[-gw, 0, -gd], [gw, 0, -gd], [gw, 0, gd], [-gw, 0, gd]],
    0.010 * S, 24, 8, { closed: true, profile: 'round' }
  );
  const gasketMesh = makeMesh('cooler_rim_gasket', gasketGeo, matBumper);
  gasketMesh.position.set(0, L.lidHingeY - 0.002 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Interior Cryo Floor Tray, Cooling Ribs & Localized Stasis Rails
  const innerW = L.baseW - L.wallThick * 2 - 0.016 * S;
  const innerD = L.baseD - L.wallThick * 2 - 0.016 * S;
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW, 0.018 * S, innerD, 0.006 * S, 1, 2.8));
  const trayMesh = markNamedPart(makeMesh('cryo_chamber_tray', trayGeo, matLiner));
  trayMesh.position.set(0, L.cavityFloorY + 0.009 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const ribGeo = makeRoundedBox(innerW * 0.88, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.8);
  for (let i = 0; i < 4; i++) {
    const rz = (-0.36 + i * 0.24) * innerD;
    const rib = makeMesh(`cryo_floor_rib_${i + 1}`, ribGeo, matMetal);
    rib.position.set(0, L.cavityFloorY + 0.022 * S, rz);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const railGeo = makeRoundedBox(0.012 * S, 0.014 * S, innerD * 0.72, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`cryo_stasis_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matGlow, false);
    rail.position.set(sx * (innerW * 0.5 - 0.006 * S), L.cavityFloorY + L.recessDepth * 0.58, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 2. Front Control Bay: Recessed Telemetry OLED + Compression Latches + Louvers
  const screenW = Math.min(0.24 * S, L.baseW * 0.34);
  const screenH = 0.12 * S;
  const bezelGeo = makeRecessedPanel(screenW + 0.036 * S, screenH + 0.036 * S, 0.026 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('telemetry_bezel', bezelGeo, matBumper));
  bezelMesh.position.set(-L.baseW * 0.09, L.footH + L.baseH * 0.58, L.baseD * 0.5 + 0.007 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenPlateGeo = makeRoundedBox(screenW, screenH, 0.008 * S, 0.003 * S, 1, 2.8);
  const screenPlate = makeMesh('telemetry_screen_plate', screenPlateGeo, matBumper);
  screenPlate.position.set(-L.baseW * 0.09, L.footH + L.baseH * 0.58, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('telemetry_oled_decal', screenPlate, matTelemetry, [screenW * 0.94, screenH * 0.90], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  const statusBarGeo = makeRoundedBox(0.085 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.6);
  const statusBar = makeMesh('front_status_led', statusBarGeo, matGlow, false);
  statusBar.position.set(L.baseW * 0.14, L.footH + L.baseH * 0.72, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  const latchBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, 0.048 * S], [0.028 * S, 0.048 * S], [0.022 * S, -0.048 * S], [-0.022 * S, -0.048 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const lx = sx * (L.baseW * 0.34);
    const latch = makeMesh(`front_latch_${sx > 0 ? 'l' : 'r'}`, latchBodyGeo, matMetal);
    latch.position.set(lx, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(latch);

    const tab = makeMesh(`front_latch_tab_${sx > 0 ? 'l' : 'r'}`, latchTabGeo, matAccent);
    tab.position.set(lx, L.lidHingeY - 0.092 * S, L.baseD * 0.5 + 0.018 * S);
    animGroup.add(tab);
  }
  latchBodyGeo.dispose(); latchTabGeo.dispose();

  const louverGeo = makeRoundedBox(L.baseW * 0.44, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.8);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`front_louver_${i + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.footH + 0.052 * S + i * 0.024 * S, L.baseD * 0.5 + 0.006 * S);
    louver.rotation.x = 0.22;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 3. Rear Heat-Exchanger Radiator, Hinges & Spec Plate (back_34 polish)
  const radW = L.baseW * 0.44;
  const radH = L.baseH * 0.52;
  const radHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(radW, radH, 0.036 * S, 0.008 * S, 1, 2.8));
  const radHousing = markNamedPart(makeMesh('rear_radiator_pack', radHousingGeo, matBumper));
  radHousing.position.set(0, L.footH + L.baseH * 0.36, -L.baseD * 0.5 - 0.010 * S);
  animGroup.add(radHousing);
  radHousingGeo.dispose();

  const finGeo = makeRoundedBox(0.012 * S, radH * 0.78, 0.022 * S, 0.003 * S, 1, 2.8);
  for (let i = 0; i < 5; i++) {
    const fx = (-0.36 + i * 0.18) * radW;
    const fin = makeMesh(`rear_radiator_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(fx, L.footH + L.baseH * 0.36, -L.baseD * 0.5 - 0.024 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const specPlateGeo = makeRoundedBox(0.18 * S, 0.088 * S, 0.010 * S, 0.003 * S, 1, 2.8);
  const specPlate = makeMesh('rear_spec_plate', specPlateGeo, matBumper);
  specPlate.position.set(0, L.footH + L.baseH * 0.78, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', specPlate, matBackSpec, [0.168 * S, 0.078 * S], {
    face: '-z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.086 * S, 12);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hx = sx * (L.baseW * 0.30);
    const knuckle = makeMesh(`rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);

    const strap = makeMesh(`rear_hinge_strap_${sx > 0 ? 'l' : 'r'}`, hingeStrapGeo, matMetal);
    strap.position.set(hx, L.lidHingeY - 0.036 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);
  }
  hingeKnuckleGeo.dispose(); hingeStrapGeo.dispose();

  // 4. Side Carry Handles + External Cryo-Coolant Canisters (cryoPodCount 0..2)
  const sideBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.042 * S, 0.18 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const bkt = makeMesh(`side_handle_bracket_${sideTag}`, sideBracketGeo, matMetal);
    bkt.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.72, 0);
    animGroup.add(bkt);

    const gripPts = [
      [sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.72, -0.072 * S],
      [sx * (L.baseW * 0.5 + 0.038 * S), L.footH + L.baseH * 0.64, -0.056 * S],
      [sx * (L.baseW * 0.5 + 0.042 * S), L.footH + L.baseH * 0.62, 0],
      [sx * (L.baseW * 0.5 + 0.038 * S), L.footH + L.baseH * 0.64, 0.056 * S],
      [sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.72, 0.072 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, 0.011 * S, 16, 8, { profile: 'round' });
    const grip = makeMesh(`side_handle_grip_${sideTag}`, gripGeo, matBumper);
    animGroup.add(grip);
    gripGeo.dispose();
  }
  sideBracketGeo.dispose();

  if (cryoPodCount > 0) {
    const podSides = cryoPodCount === 1 ? [-1] : [-1, 1];
    const podGeo = makeLatheProfile([
      [0, 0],
      [L.rPod * 0.85, 0],
      [L.rPod, 0.018 * S],
      [L.rPod, L.podH * 0.78],
      [L.rPod * 0.68, L.podH * 0.90],
      [L.rPod * 0.45, L.podH * 0.92],
      [L.rPod * 0.45, L.podH],
      [0, L.podH]
    ], 16);
    const podRingGeo = new THREE.TorusGeometry(L.rPod * 1.03, 0.007 * S, 8, 16);
    podRingGeo.rotateX(Math.PI * 0.5);
    const collarGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.044 * S, 0.005 * S, 1, 2.8);

    for (const sx of podSides) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const podX = sx * (L.baseW * 0.5 + L.rPod + 0.018 * S);
      const podY = L.footH + 0.034 * S;
      const podZ = -L.baseD * 0.14;

      const podMesh = markNamedPart(makeMesh(`cryo_pod_${sideTag}`, podGeo, matPod));
      podMesh.position.set(podX, podY, podZ);
      animGroup.add(podMesh);

      const glowRing = makeMesh(`cryo_pod_ring_${sideTag}`, podRingGeo, matGlow, false);
      glowRing.position.set(podX, podY + L.podH * 0.66, podZ);
      animGroup.add(glowRing);

      for (const [cIdx, cyFrac] of [[1, 0.25], [2, 0.70]]) {
        const collar = makeMesh(`cryo_pod_mount_${sideTag}_${cIdx}`, collarGeo, matMetal);
        collar.position.set(sx * (L.baseW * 0.5 + 0.014 * S), podY + L.podH * cyFrac, podZ);
        animGroup.add(collar);
      }

      const hosePts = [
        [podX, podY + L.podH * 0.95, podZ],
        [podX - sx * 0.012 * S, podY + L.podH + 0.036 * S, podZ - 0.022 * S],
        [sx * (L.baseW * 0.5 + 0.016 * S), L.footH + L.baseH * 0.84, podZ - 0.055 * S],
        [sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.78, podZ - 0.068 * S]
      ];
      const hoseGeo = makeTaperedTube(hosePts, 0.009 * S, 14, 8, { profile: 'round' });
      const hose = makeMesh(`cryo_pod_hose_${sideTag}`, hoseGeo, matBumper);
      animGroup.add(hose);
      hoseGeo.dispose();
    }
    podGeo.dispose(); podRingGeo.dispose(); collarGeo.dispose();
  }

  // 5. Interior Synthetic Organ & Bio-Stasis Cradle (hasSyntheticOrgan)
  if (hasSyntheticOrgan) {
    const cradleY = L.cavityFloorY + 0.068 * S;
    const cradleRingGeo = new THREE.TorusGeometry(L.rOrgan * 1.24, 0.010 * S, 8, 22);
    cradleRingGeo.rotateX(Math.PI * 0.5);
    const cradleRing = markNamedPart(makeMesh('organ_cradle_ring', cradleRingGeo, matMetal));
    cradleRing.scale.set(1.18, 1.0, 0.88);
    cradleRing.position.set(0, cradleY, 0);
    animGroup.add(cradleRing);
    cradleRingGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        makeStrutBetween(
          `cradle_strut_${tag}`,
          [sx * innerW * 0.42, L.cavityFloorY + 0.014 * S, sz * innerD * 0.36],
          [sx * L.rOrgan * 1.15, cradleY, sz * L.rOrgan * 0.72],
          0.008 * S, matMetal, { embed: 0.010 * S, parent: animGroup }
        );
      }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, cradleY + L.rOrgan * 0.42, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-15, 15] },
      idleMotion: { bobAmpMeters: 0.004, bobHz: 1.2 }
    }));

    const organGeo = makeImplicitBlob([
      { pos: [0, 0, 0], rx: L.rOrgan * 1.12, ry: L.rOrgan * 0.72, rz: L.rOrgan * 0.82 },
      { pos: [-L.rOrgan * 0.52, L.rOrgan * 0.16, 0.01 * S], rx: L.rOrgan * 0.66, ry: L.rOrgan * 0.56, rz: L.rOrgan * 0.62 },
      { pos: [L.rOrgan * 0.48, -L.rOrgan * 0.10, -0.01 * S], rx: L.rOrgan * 0.62, ry: L.rOrgan * 0.52, rz: L.rOrgan * 0.58 },
      { pos: [0.01 * S, L.rOrgan * 0.42, 0.015 * S], rx: L.rOrgan * 0.48, ry: L.rOrgan * 0.42, rz: L.rOrgan * 0.46 }
    ], { resolution: 22, blend: 0.042 * S, noiseAmp: 0.005 * S, noiseFreq: 4.0, seed: 11 });
    const organMesh = markNamedPart(makeMesh('synthetic_organ_body', organGeo, matOrgan));
    corePivot.add(organMesh);
    organGeo.dispose();

    const valveGeo = makeLatheProfile([
      [0, 0],
      [L.rOrgan * 0.36, 0],
      [L.rOrgan * 0.40, 0.016 * S],
      [L.rOrgan * 0.30, 0.032 * S],
      [L.rOrgan * 0.34, 0.044 * S],
      [0, 0.044 * S]
    ], 14);
    const valveMesh = makeMesh('organ_titanium_manifold', valveGeo, matMetal);
    valveMesh.position.set(0, L.rOrgan * 0.52, 0);
    corePivot.add(valveMesh);
    valveGeo.dispose();

    const bioCoreGeo = new THREE.SphereGeometry(L.rOrgan * 0.24, 12, 10);
    const bioCore = makeMesh('organ_bio_core', bioCoreGeo, matGlow, false);
    bioCore.position.set(-L.rOrgan * 0.20, L.rOrgan * 0.12, L.rOrgan * 0.62);
    corePivot.add(bioCore);
    bioCoreGeo.dispose();

    const tubePaths = [
      [
        [-L.rOrgan * 0.28, L.rOrgan * 0.54, -0.01 * S],
        [-L.rOrgan * 0.95, L.rOrgan * 0.58, -innerD * 0.28],
        [-innerW * 0.36, -0.01 * S, -innerD * 0.48]
      ],
      [
        [L.rOrgan * 0.26, L.rOrgan * 0.54, 0.01 * S],
        [L.rOrgan * 0.92, L.rOrgan * 0.52, -innerD * 0.22],
        [innerW * 0.36, -0.01 * S, -innerD * 0.48]
      ],
      [
        [0, L.rOrgan * 0.68, -0.01 * S],
        [0.02 * S, L.rOrgan * 0.72, -innerD * 0.32],
        [0, -0.01 * S, -innerD * 0.48]
      ]
    ];
    for (let i = 0; i < tubePaths.length; i++) {
      const tGeo = makeTaperedTube(tubePaths[i], 0.0085 * S, 14, 8, { profile: 'round' });
      const tMesh = makeMesh(`organ_perfusion_tube_${i + 1}`, tGeo, i === 2 ? matGlow : matMetal, i !== 2);
      corePivot.add(tMesh);
      tGeo.dispose();
    }
  }

  // 6. Articulated Hinged Lid (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW * 1.01, L.baseW * 0.94, L.lidH, L.baseD * 1.01, L.baseD * 0.90, L.lidArchH, {
    hollow: true, wallThickness: 0.034 * S
  });
  const lidMesh = markNamedPart(makeMesh('cooler_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.056 * S, 0.058 * S, L.lidH + 0.014 * S, L.baseD + 0.022 * S, L.baseD * 0.92 + 0.022 * S, L.lidArchH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.34], [2, L.baseW * 0.34]]) {
    const band = makeMesh(`cooler_lid_band_${bIdx}`, bandGeo, matBumper);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Top Lid Medical Decal Backing + Viewport + Carry Handle
  const topCapW = L.baseW * 0.52;
  const topCapD = L.baseD * 0.44;
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(topCapW, 0.014 * S, topCapD, 0.005 * S, 1, 2.8));
  const topCap = makeMesh('lid_top_plate', topCapGeo, matShell);
  topCap.position.set(0, L.lidH + L.lidArchH - 0.004 * S, L.baseD * 0.48);
  lidOffset.add(topCap);
  topCapGeo.dispose();

  mountSurfaceDecal('lid_medical_stencil', topCap, matLidStencil, [topCapW * 0.90, topCapD * 0.86], {
    face: '+y', surfaceOffset: 0.004 * S, parent: lidOffset
  });

  const winFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.36, 0.024 * S, 0.072 * S, 0.006 * S, 1, 2.8));
  const winFrame = makeMesh('lid_viewport_frame', winFrameGeo, matBumper);
  winFrame.position.set(0, L.lidH * 0.82, L.baseD * 0.84);
  winFrame.rotation.x = 0.34;
  lidOffset.add(winFrame);
  winFrameGeo.dispose();

  const winGlassGeo = makeRoundedBox(L.baseW * 0.31, 0.010 * S, 0.052 * S, 0.003 * S, 1, 2.6);
  const winGlass = makeMesh('lid_viewport_glass', winGlassGeo, matGlass, false);
  winGlass.position.set(0, L.lidH * 0.85, L.baseD * 0.845);
  winGlass.rotation.x = 0.34;
  lidOffset.add(winGlass);
  winGlassGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hasp = makeMesh(`lid_catch_${sx > 0 ? 'l' : 'r'}`, lidHaspGeo, matMetal);
    hasp.position.set(sx * (L.baseW * 0.34), 0.016 * S, L.baseD + 0.010 * S);
    lidOffset.add(hasp);
  }
  lidHaspGeo.dispose();

  const lidLedGeo = makeRoundedBox(L.baseW * 0.24, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const lidLed = makeMesh('lid_front_led', lidLedGeo, matGlow, false);
  lidLed.position.set(0, L.lidH * 0.36, L.baseD + 0.006 * S);
  lidOffset.add(lidLed);
  lidLedGeo.dispose();

  const topHandleSpan = L.baseW * 0.26;
  const topHandleGeo = makeTaperedTube([
    [-topHandleSpan, L.lidH + L.lidArchH - 0.012 * S, L.baseD * 0.14],
    [-topHandleSpan * 0.88, L.lidH + L.lidArchH + 0.052 * S, L.baseD * 0.14],
    [0, L.lidH + L.lidArchH + 0.058 * S, L.baseD * 0.14],
    [topHandleSpan * 0.88, L.lidH + L.lidArchH + 0.052 * S, L.baseD * 0.14],
    [topHandleSpan, L.lidH + L.lidArchH - 0.012 * S, L.baseD * 0.14]
  ], 0.013 * S, 18, 8, { profile: 'round' });
  const topHandle = markNamedPart(makeMesh('lid_top_handle', topHandleGeo, matMetal));
  lidOffset.add(topHandle);
  topHandleGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.005 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.018 * S, L.footH + L.baseH * 0.46, -L.baseD * 0.14], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'pipe_port']
  });

  addAutoCollider(baseMesh, {
    name: 'col_cooler_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_cooler_lid',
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