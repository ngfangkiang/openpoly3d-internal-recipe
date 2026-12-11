// Asset: pipette_carousel | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical rotary micropipette carousel with color-coded ISO volume pipettes & telemetry plinth.
export const meta = {
  id: 'pipette_carousel',
  name: 'Clinical Micropipette Carousel',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'rotary_carousel', 'lab_instrument', 'customizable_colorway'],
  sceneTags: ['science', 'lab', 'clinical', 'pipette', 'carousel', 'micropipette', 'research', 'edu'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above carousel crown for floating ISO calibration telemetry or UI label',
    slot_1: 'Primary carousel bay anchor for accessory lab tool or sample tube',
    slot_2: 'Opposite carousel bay anchor for accessory lab tool or sample tube'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'cobalt_lab', 'obsidian_bio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipetteCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.95,
      max: 1.32,
      step: 0.05
    },
    hasTipRackBase: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical 6-Bay Carousel',
      values: { colorway: 'clinical_white', accentColor: '', pipetteCount: 6, standHeight: 1.12, hasTipRackBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 4-Bay Stand',
      values: { colorway: 'cobalt_lab', accentColor: '', pipetteCount: 4, standHeight: 0.95, hasTipRackBase: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 8-Bay Bio Suite',
      values: { colorway: 'obsidian_bio', accentColor: '', pipetteCount: 8, standHeight: 1.30, hasTipRackBase: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'UV Night Sanitize Mode',
      values: { colorway: 'obsidian_bio', accentColor: '#00E5FF', pipetteCount: 6, standHeight: 1.16, hasTipRackBase: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Cobalt 8-Bay Minimal',
      values: { colorway: 'cobalt_lab', accentColor: '#FF9E2C', pipetteCount: 8, standHeight: 1.05, hasTipRackBase: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'lab_microcentrifuge',
    'sterile_pipette_tip_box',
    'digital_analytical_balance',
    'erlenmeyer_flask_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'cobalt_lab', 'obsidian_bio'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawCount = clampInt(options.pipetteCount, 4, 8, 6);
  const pipetteCount = rawCount <= 4 ? 4 : rawCount >= 8 ? 8 : 6;
  const standHeight = clamp(options.standHeight, 0.95, 1.32, 1.12);
  const hasTipRackBase = options.hasTipRackBase !== undefined ? Boolean(options.hasTipRackBase) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, pipetteCount, standHeight, hasTipRackBase, nightMode, scale: S
  });

  const PALETTES = {
    clinical_white: { body: '#ECF2F7', trim: '#2F6FD6', metal: '#B8C4D0', dark: '#27303C', glow: '#00E5FF' },
    cobalt_lab:     { body: '#D9E6F2', trim: '#1E56B0', metal: '#C2CDD8', dark: '#1F2937', glow: '#38BDF8' },
    obsidian_bio:   { body: '#3B4452', trim: '#526074', metal: '#9AA8B8', dark: '#1D232C', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const totalH = standHeight * S;
  const footH = 0.022 * S;
  const baseH = 0.135 * S;
  const rPlinth = 0.315 * S;
  const rShaft = 0.044 * S;
  const hubY = totalH - 0.20 * S;
  const rCrown = 0.195 * S;
  const crownH = 0.072 * S;
  const rPipetteRing = 0.218 * S;
  const guardRingY = hubY - 0.34 * S;
  const rGuardRing = 0.165 * S;
  const crownTopY = hubY + crownH + 0.068 * S;

  const L = strictLayout({
    S, totalH, footH, baseH, rPlinth, rShaft, hubY, rCrown, crownH,
    rPipetteRing, guardRingY, rGuardRing, crownTopY, pipetteCount, hasTipRackBase
  });

  const matBody = makeMat('mat_carousel_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_carousel_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.12
  });
  const matMetal = makeMat('mat_carousel_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_carousel_rubber', 'secondary_trim', {
    color: '#252B34', roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matDark = makeMat('mat_carousel_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.72, metalness: 0.08
  });
  const matGlass = makeMat('mat_carousel_glass', 'glass_clear', {
    color: '#A7E3FA', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_carousel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const capHexes = ['#2F6FD6', '#FF9E2C', '#3B8C5A', '#E0407B'];
  const capMats = capHexes.map((hex, idx) => makeMat(`mat_pipette_cap_${idx + 1}`, 'cloth_accent', {
    color: hex, roughness: 0.34, metalness: 0.06
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_carousel_body) matByName.mat_carousel_body.color.set(p.body);
    if (matByName.mat_carousel_trim) matByName.mat_carousel_trim.color.set(p.trim);
    if (matByName.mat_carousel_metal) matByName.mat_carousel_metal.color.set(p.metal);
    if (matByName.mat_carousel_dark) matByName.mat_carousel_dark.color.set(p.dark);
    if (matByName.mat_carousel_glow) {
      matByName.mat_carousel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_carousel_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_carousel_glow, gHex, 1.45);
    }
    if (matByName.mat_carousel_console_decal) {
      setDayEmissive(matByName.mat_carousel_console_decal, gHex, 0.25);
      setNightEmissive(matByName.mat_carousel_console_decal, gHex, 1.25);
    }
  });

  // 1. Weighted Circular Plinth Base & Anti-Slip Feet
  const rubberRingGeo = makeLatheProfile([
    [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth * 0.98, L.footH * 0.6],
    [L.rPlinth * 0.94, L.footH], [0, L.footH]
  ], 24);
  const rubberRing = markNamedPart(makeMesh('carousel_base_grip', rubberRingGeo, matRubber));
  animGroup.add(rubberRing);
  rubberRingGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH * 1.1, 0.068 * S, 0.012 * S, 2, roleProfile.smoothness);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`carousel_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * L.rPlinth * 0.84, L.footH * 0.55, Math.sin(ang) * L.rPlinth * 0.84);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.footH * 0.7],
    [L.rPlinth * 0.98, L.footH * 0.7],
    [L.rPlinth, L.footH + 0.025 * S],
    [L.rPlinth * 0.96, L.baseH * 0.78],
    [L.rPlinth * 0.84, L.baseH],
    [L.rPlinth * 0.72, L.baseH],
    [L.rPlinth * 0.68, L.baseH - 0.016 * S],
    [L.rShaft * 2.1, L.baseH - 0.016 * S],
    [L.rShaft * 1.85, L.baseH + 0.014 * S],
    [0, L.baseH + 0.014 * S]
  ], 28);
  const plinthMesh = markNamedPart(makeMesh('carousel_plinth', plinthGeo, matBody));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseTrimGeo = new THREE.TorusGeometry(L.rPlinth * 0.965, 0.011 * S, 8, 28);
  const baseTrim = makeMesh('carousel_base_trim_ring', baseTrimGeo, matMetal);
  baseTrim.rotation.x = Math.PI / 2;
  baseTrim.position.set(0, L.footH + 0.048 * S, 0);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  // Front Calibration Telemetry Console (mounted cleanly on +Z plinth bounds)
  const consoleBezel = markNamedPart(makeMesh(
    'carousel_console_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.088 * S, 0.056 * S, 0.012 * S, 2, roleProfile.smoothness)),
    matDark
  ));
  mountOnBounds(consoleBezel, plinthMesh, '+z', 0.026 * S, [0, -0.012 * S, 0], animGroup);

  const matConsoleDecal = makeCanvasDecal('mat_carousel_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText(`ISO-8655  ${pipetteCount}-BAY`, 34, 62, w - 68);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('10 - 1000 uL  CAL OK', 34, 114, w - 68);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.beginPath();
    ctx2d.arc(w - 46, 52, 13, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 160,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('carousel_console_screen', consoleBezel, matConsoleDecal, [0.205 * S, 0.062 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Power & Calibration Service Port (-Z detail for back_34 view)
  const rearPort = markNamedPart(makeMesh(
    'carousel_rear_port',
    makeRecessedPanel(0.15 * S, 0.072 * S, 0.044 * S, 0.014 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
    matDark
  ));
  mountOnBounds(rearPort, plinthMesh, '-z', 0.022 * S, [0, -0.014 * S, 0], animGroup);

  const usbJack = makeMesh('carousel_rear_jack', makeRoundedBox(0.036 * S, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.5), matMetal);
  usbJack.position.set(-0.028 * S, rearPort.position.y, rearPort.position.z - 0.012 * S);
  const powerLed = makeMesh('carousel_rear_led', new THREE.SphereGeometry(0.009 * S, 8, 6), matGlow, false);
  powerLed.position.set(0.036 * S, rearPort.position.y, rearPort.position.z - 0.014 * S);
  animGroup.add(usbJack, powerLed);

  // 2. Central Mast Column, Mid Collar & UV Status Ring
  const shaftGeo = makeLatheProfile([
    [0, L.baseH - 0.015 * S],
    [L.rShaft * 1.72, L.baseH - 0.015 * S],
    [L.rShaft * 1.48, L.baseH + 0.055 * S],
    [L.rShaft * 1.12, L.baseH + 0.14 * S],
    [L.rShaft, L.hubY - 0.08 * S],
    [L.rShaft * 1.28, L.hubY - 0.035 * S],
    [L.rShaft * 1.15, L.hubY + 0.025 * S],
    [0, L.hubY + 0.025 * S]
  ], 22);
  const shaftMesh = markNamedPart(makeMesh('carousel_center_column', shaftGeo, matMetal));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const midCollarGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 1.38, 0], [L.rShaft * 1.46, 0.018 * S],
    [L.rShaft * 1.46, 0.068 * S], [L.rShaft * 1.38, 0.086 * S], [0, 0.086 * S]
  ], 20);
  const midCollar = makeMesh('carousel_column_collar', midCollarGeo, matTrim);
  midCollar.position.set(0, L.baseH + (L.hubY - L.baseH) * 0.44, 0);
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  const uvRingGeo = new THREE.TorusGeometry(L.rShaft * 1.34, 0.012 * S, 8, 24);
  const uvRing = markNamedPart(makeMesh('carousel_uv_status_ring', uvRingGeo, matGlow, false));
  uvRing.rotation.x = Math.PI / 2;
  uvRing.position.set(0, L.hubY - 0.042 * S, 0);
  animGroup.add(uvRing);
  uvRingGeo.dispose();

  // 3. Rotating Carousel Head (Zeroed Rest Pose with idleMotion)
  const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.hubY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const crownGeo = makeLatheProfile([
    [0, -0.015 * S],
    [L.rShaft * 1.35, -0.015 * S],
    [L.rCrown * 0.92, 0.004 * S],
    [L.rCrown, 0.022 * S],
    [L.rCrown, L.crownH - 0.016 * S],
    [L.rCrown * 0.94, L.crownH],
    [L.rCrown * 0.62, L.crownH + 0.014 * S],
    [L.rCrown * 0.56, L.crownH + 0.056 * S],
    [0, L.crownH + 0.056 * S]
  ], 26);
  const crownMesh = markNamedPart(makeMesh('carousel_crown_disc', crownGeo, matBody));
  ringPivot.add(crownMesh);
  crownGeo.dispose();

  const crownBandGeo = new THREE.TorusGeometry(L.rCrown * 0.985, 0.009 * S, 8, 28);
  const crownBand = makeMesh('carousel_crown_rim', crownBandGeo, matTrim);
  crownBand.rotation.x = Math.PI / 2;
  crownBand.position.set(0, L.crownH * 0.5, 0);
  ringPivot.add(crownBand);
  crownBandGeo.dispose();

  // Lower Stabilizing Guard Ring & Spokes
  const guardOffsetY = L.guardRingY - L.hubY;
  const guardRingGeo = new THREE.TorusGeometry(L.rGuardRing, 0.011 * S, 8, 28);
  const guardRing = markNamedPart(makeMesh('carousel_guard_ring', guardRingGeo, matMetal));
  guardRing.rotation.x = Math.PI / 2;
  guardRing.position.set(0, guardOffsetY, 0);
  ringPivot.add(guardRing);
  guardRingGeo.dispose();

  const guardHubGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rShaft * 1.42, -0.022 * S], [L.rShaft * 1.48, 0],
    [L.rShaft * 1.42, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const guardHub = makeMesh('carousel_guard_hub', guardHubGeo, matTrim);
  guardHub.position.set(0, guardOffsetY, 0);
  ringPivot.add(guardHub);
  guardHubGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    makeStrutBetween(
      `carousel_guard_spoke_${i + 1}`,
      [Math.cos(a) * L.rShaft * 1.25, guardOffsetY, Math.sin(a) * L.rShaft * 1.25],
      [Math.cos(a) * L.rGuardRing, guardOffsetY, Math.sin(a) * L.rGuardRing],
      0.009 * S, matMetal, { embed: 0.010 * S, parent: ringPivot }
    );
  }

  // Spinning Top Carry Dial Cap (core_pivot) + Circular Top Medallion Decal
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ringPivot, [0, L.crownH + 0.050 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rTopCap = L.rCrown * 0.44;
  const topCapGeo = makeLatheProfile([
    [0, 0], [rTopCap * 1.04, 0], [rTopCap, 0.016 * S],
    [rTopCap * 0.92, 0.044 * S], [0, 0.044 * S]
  ], 22);
  const topCapMesh = markNamedPart(makeMesh('carousel_top_index_cap', topCapGeo, matMetal));
  corePivot.add(topCapMesh);
  topCapGeo.dispose();

  const matTopDial = makeCanvasDecal('mat_carousel_top_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LAB', w * 0.5, h * 0.48, w * 0.64);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText(`${pipetteCount}X`, w * 0.5, h * 0.68, w * 0.56);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('carousel_top_medallion', topCapMesh, matTopDial, [rTopCap * 1.56, rTopCap * 1.56], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
  });

  // 4. Sculpted Micropipettes & Radial Cradle Forks (Shared Geometries)
  const forkBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.048 * S, 0.008 * S, 2, roleProfile.smoothness));
  const forkProngGeo = makeRoundedBox(0.013 * S, 0.026 * S, 0.046 * S, 0.005 * S, 1, 2.5);

  const pipHandleGeo = makeLatheProfile([
    [0, -0.24 * S],
    [0.017 * S, -0.24 * S],
    [0.021 * S, -0.15 * S],
    [0.028 * S, -0.04 * S],
    [0.027 * S, 0.045 * S],
    [0.022 * S, 0.072 * S],
    [0, 0.072 * S]
  ], 14);
  const pipPlungerGeo = makeLatheProfile([
    [0, 0.064 * S],
    [0.012 * S, 0.064 * S],
    [0.013 * S, 0.105 * S],
    [0.018 * S, 0.114 * S],
    [0.017 * S, 0.132 * S],
    [0, 0.132 * S]
  ], 12);
  const pipHookGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.056 * S, 0.007 * S, 2, 2.4);
  const pipDialGeo = makeRoundedBox(0.020 * S, 0.064 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const pipEjectorGeo = makeRoundedBox(0.014 * S, 0.19 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const pipNozzleGeo = makeLatheProfile([
    [0, -0.45 * S],
    [0.006 * S, -0.45 * S],
    [0.011 * S, -0.34 * S],
    [0.018 * S, -0.23 * S],
    [0, -0.23 * S]
  ], 12);
  const pipTipGeo = makeLatheProfile([
    [0, -0.58 * S],
    [0.0025 * S, -0.58 * S],
    [0.0068 * S, -0.49 * S],
    [0.0095 * S, -0.43 * S],
    [0, -0.43 * S]
  ], 12);
  const pipMeniscusGeo = makeLatheProfile([
    [0, -0.56 * S],
    [0.0020 * S, -0.56 * S],
    [0.0048 * S, -0.50 * S],
    [0, -0.50 * S]
  ], 10);

  for (let i = 0; i < L.pipetteCount; i++) {
    const theta = (i / L.pipetteCount) * Math.PI * 2;
    const bayGroup = K.makeGroup(`pipette_bay_${i + 1}`);
    bayGroup.rotation.y = theta;
    ringPivot.add(bayGroup);

    const forkBase = makeMesh(`carousel_fork_base_${i + 1}`, forkBaseGeo, matTrim);
    forkBase.position.set(0, L.crownH * 0.56, L.rCrown - 0.006 * S);
    bayGroup.add(forkBase);

    for (const [pIdx, sx] of [[-1, -1], [1, 1]].entries()) {
      const prong = makeMesh(`carousel_fork_prong_${i + 1}_${pIdx + 1}`, forkProngGeo, matTrim);
      prong.position.set(sx * 0.022 * S, L.crownH * 0.56, L.rCrown + 0.024 * S);
      bayGroup.add(prong);
    }

    const capMat = capMats[i % capMats.length];
    const pipZ = L.rPipetteRing;
    const pipY = L.crownH * 0.56;

    const handle = makeMesh(`pipette_handle_${i + 1}`, pipHandleGeo, matBody);
    handle.position.set(0, pipY, pipZ);
    const plunger = makeMesh(`pipette_plunger_${i + 1}`, pipPlungerGeo, capMat);
    plunger.position.set(0, pipY, pipZ);
    const hook = makeMesh(`pipette_hook_${i + 1}`, pipHookGeo, capMat);
    hook.position.set(0, pipY + 0.026 * S, pipZ - 0.022 * S);
    const dial = makeMesh(`pipette_dial_${i + 1}`, pipDialGeo, matDark);
    dial.position.set(0, pipY - 0.055 * S, pipZ + 0.024 * S);
    const ejector = makeMesh(`pipette_ejector_${i + 1}`, pipEjectorGeo, matMetal);
    ejector.position.set(0, pipY - 0.14 * S, pipZ - 0.020 * S);
    const nozzle = makeMesh(`pipette_nozzle_${i + 1}`, pipNozzleGeo, matMetal);
    nozzle.position.set(0, pipY, pipZ);
    const tip = makeMesh(`pipette_tip_${i + 1}`, pipTipGeo, matGlass, false);
    tip.position.set(0, pipY, pipZ);
    const meniscus = makeMesh(`pipette_liquid_${i + 1}`, pipMeniscusGeo, capMat, false);
    meniscus.position.set(0, pipY, pipZ);

    bayGroup.add(handle, plunger, hook, dial, ejector, nozzle, tip, meniscus);
  }

  forkBaseGeo.dispose(); forkProngGeo.dispose();
  pipHandleGeo.dispose(); pipPlungerGeo.dispose(); pipHookGeo.dispose();
  pipDialGeo.dispose(); pipEjectorGeo.dispose(); pipNozzleGeo.dispose();
  pipTipGeo.dispose(); pipMeniscusGeo.dispose();

  // 5. Optional Asymmetric Tip-Rack & Calibration Vial Caddy (hasTipRackBase)
  if (L.hasTipRackBase) {
    const rackW = 0.155 * S;
    const rackH = 0.088 * S;
    const rackD = 0.185 * S;
    const rackX = L.rPlinth + 0.048 * S;

    const tipRackBox = markNamedPart(makeMesh(
      'carousel_tip_rack_box',
      makeRecessedPanel(rackW, rackH, rackD, 0.016 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }),
      matBody
    ));
    tipRackBox.position.set(rackX, L.footH + rackH * 0.5, 0.02 * S);
    animGroup.add(tipRackBox);

    makeStrutBetween(
      'carousel_tip_rack_bridge',
      [L.rPlinth * 0.85, L.footH + 0.036 * S, 0.02 * S],
      [rackX - rackW * 0.42, L.footH + 0.036 * S, 0.02 * S],
      0.018 * S, matDark, { embed: 0.014 * S, parent: animGroup }
    );

    const waferDeck = makeMesh(
      'carousel_tip_wafer',
      makeRoundedBox(rackW * 0.78, 0.012 * S, rackD * 0.80, 0.004 * S, 1, 2.4),
      matTrim
    );
    waferDeck.position.set(rackX, L.footH + rackH - 0.018 * S, 0.02 * S);
    animGroup.add(waferDeck);

    const miniTipGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.008 * S, 0.026 * S], [0.005 * S, 0.038 * S], [0, 0.038 * S]
    ], 10);
    let tipIdx = 0;
    for (const dx of [-0.028 * S, 0.028 * S]) {
      for (const dz of [-0.044 * S, 0, 0.044 * S]) {
        tipIdx += 1;
        const miniTip = makeMesh(`carousel_rack_tip_${tipIdx}`, miniTipGeo, matGlass, false);
        miniTip.position.set(rackX + dx, L.footH + rackH - 0.016 * S, 0.02 * S + dz);
        animGroup.add(miniTip);
      }
    }
    miniTipGeo.dispose();

    // Opposite-side 2-Vial Calibration Dock (-X asymmetric lab detail)
    const dockX = -(L.rPlinth + 0.036 * S);
    const vialDock = markNamedPart(makeMesh(
      'carousel_vial_dock',
      bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.058 * S, 0.15 * S, 0.012 * S, 2, roleProfile.smoothness)),
      matDark
    ));
    vialDock.position.set(dockX, L.footH + 0.029 * S, -0.02 * S);
    animGroup.add(vialDock);

    makeStrutBetween(
      'carousel_vial_dock_bridge',
      [-L.rPlinth * 0.85, L.footH + 0.028 * S, -0.02 * S],
      [dockX + 0.042 * S, L.footH + 0.028 * S, -0.02 * S],
      0.016 * S, matDark, { embed: 0.014 * S, parent: animGroup }
    );

    const vialBodyGeo = makeLatheProfile([
      [0, 0], [0.019 * S, 0], [0.020 * S, 0.072 * S], [0.015 * S, 0.088 * S], [0, 0.088 * S]
    ], 12);
    const vialCapGeo = makeLatheProfile([
      [0, 0.082 * S], [0.018 * S, 0.082 * S], [0.018 * S, 0.102 * S], [0, 0.102 * S]
    ], 12);
    const vialLiqGeo = makeLatheProfile([
      [0, 0.008 * S], [0.015 * S, 0.008 * S], [0.015 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);

    for (const [vIdx, dz] of [-0.034 * S, 0.034 * S].entries()) {
      const vz = -0.02 * S + dz;
      const vy = L.footH + 0.046 * S;
      const vBody = makeMesh(`carousel_vial_glass_${vIdx + 1}`, vialBodyGeo, matGlass, false);
      vBody.position.set(dockX, vy, vz);
      const vCap = makeMesh(`carousel_vial_cap_${vIdx + 1}`, vialCapGeo, capMats[vIdx % capMats.length]);
      vCap.position.set(dockX, vy, vz);
      const vLiq = makeMesh(`carousel_vial_reagent_${vIdx + 1}`, vialLiqGeo, vIdx === 0 ? matGlow : capMats[2], false);
      vLiq.position.set(dockX, vy, vz);
      animGroup.add(vBody, vCap, vLiq);
    }
    vialBodyGeo.dispose(); vialCapGeo.dispose(); vialLiqGeo.dispose();
  }

  // 6. Sockets & Analytical Physics Collider
  addSocket('label_anchor', animGroup, [0, L.crownTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', ringPivot, [0, L.crownH * 0.56, L.rPipetteRing], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', ringPivot, [0, L.crownH * 0.56, -L.rPipetteRing], [0, Math.PI, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pipette_carousel',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}