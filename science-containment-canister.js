// Asset: science_containment_canister | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'science_containment_canister',
  name: 'Science Containment Canister',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'energy_source', 'customizable_colorway'],
  sceneTags: ['science', 'lab', 'containment', 'canister', 'scifi', 'prop', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside containment chamber for specimen vials, glowing cores, or pickups',
    top_stack: 'Top center of the containment lid for stacking small lab sensors or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cryo_lab',
      options: ['cryo_lab', 'bio_hazard', 'plasma_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canisterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.74,
      max: 1.22,
      step: 0.04
    },
    hasSpecimenCore: {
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
      label: 'Cryo Lab Canister',
      values: { colorway: 'cryo_lab', accentColor: '', canisterHeight: 0.96, hasSpecimenCore: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Vessel',
      values: { colorway: 'bio_hazard', accentColor: '', canisterHeight: 0.74, hasSpecimenCore: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Plasma Vault',
      values: { colorway: 'plasma_vault', accentColor: '', canisterHeight: 1.22, hasSpecimenCore: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Containment',
      values: { colorway: 'cryo_lab', accentColor: '#00E5FF', canisterHeight: 1.00, hasSpecimenCore: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Empty Bio-Tank',
      values: { colorway: 'bio_hazard', accentColor: '#FF9E2C', canisterHeight: 1.12, hasSpecimenCore: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lab_specimen_vial_rack',
    'hazmat_storage_crate',
    'portable_diagnostic_console',
    'cryo_coolant_manifold'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cryo_lab', 'bio_hazard', 'plasma_vault'], 'cryo_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canisterHeight = clamp(options.canisterHeight, 0.74, 1.22, 0.96);
  const hasSpecimenCore = options.hasSpecimenCore !== undefined ? Boolean(options.hasSpecimenCore) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, canisterHeight, hasSpecimenCore, openAmount, nightMode, scale: scaleVal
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
    cryo_lab: {
      body: '#DDE5EE',
      trim: '#3D4756',
      steel: '#B4C0CE',
      brass: '#D4A24C',
      rubber: '#2B313B',
      glass: '#9BE2FA',
      glow: '#00E5FF',
      latch: '#FF9E2C',
      code: 'CRYO-07'
    },
    bio_hazard: {
      body: '#D9A73A',
      trim: '#383E46',
      steel: '#9EA8B4',
      brass: '#C9933B',
      rubber: '#272C33',
      glass: '#A8F0C6',
      glow: '#39E56A',
      latch: '#D9433B',
      code: 'BIO-04'
    },
    plasma_vault: {
      body: '#4B5566',
      trim: '#2A303A',
      steel: '#BCC7D4',
      brass: '#DFAA4A',
      rubber: '#22262E',
      glass: '#B8D4FA',
      glow: '#FF3B6B',
      latch: '#FF9E2C',
      code: 'PLSM-09'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cryo_lab;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = canisterHeight * S;
  const footH = 0.036 * S;
  const baseH = 0.20 * S;
  const baseTopY = footH + baseH;
  const collarH = 0.088 * S;
  const lidH = 0.135 * S;
  const chamberBotY = baseTopY;
  const chamberTopY = Math.max(baseTopY + 0.24 * S, totalH - lidH - collarH);
  const chamberH = chamberTopY - chamberBotY;
  const chamberMidY = chamberBotY + chamberH * 0.5;
  const collarBotY = chamberTopY;
  const lidHingeY = collarBotY + collarH;

  const rBaseFoot = 0.275 * S;
  const rBaseBody = 0.252 * S;
  const rGlass = 0.188 * S;
  const rRib = 0.224 * S;
  const rCollar = 0.246 * S;
  const rCollarInner = 0.182 * S;
  const rCore = 0.068 * S;
  const rGauge = 0.046 * S;
  const rWheel = 0.082 * S;
  const rHandle = 0.013 * S;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, totalH, footH, baseH, baseTopY, collarH, lidH,
    chamberBotY, chamberTopY, chamberH, chamberMidY, collarBotY, lidHingeY,
    rBaseFoot, rBaseBody, rGlass, rRib, rCollar, rCollarInner, rCore, rGauge, rWheel, rHandle,
    smoothness, hasSpecimenCore, openAmount
  });

  const matBody = makeMat('mat_canister_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_canister_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.52, microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_canister_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_canister_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_canister_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matLatch = makeMat('mat_canister_latch', 'cloth_accent', {
    color: pal.latch, roughness: 0.42, metalness: 0.12
  });
  const matGlass = makeMat('mat_canister_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_canister_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_canister_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_canister_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E4C66';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(pal.code, 18, 42, w - 36);
    ctx2d.fillStyle = '#9BD4E8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SEAL: NOMINAL', 18, 72, w - 36);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? glowHex : '#283C4F';
      ctx2d.fillRect(18 + i * 36, 90, 28, 18);
    }
  }, {
    width: 256, height: 128, roughness: 0.20, metalness: 0.08, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_canister_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#D9433B' : '#2B313B';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kPa', cx, cy + r * 0.52, r * 1.1);
    ctx2d.strokeStyle = '#D9433B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.05, clipCircle: true });

  const matHazardDecal = makeCanvasDecal('mat_canister_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B83A';
    for (let i = -2; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 36, h);
      ctx2d.lineTo(i * 36 + 18, h);
      ctx2d.lineTo(i * 36 + 34, 0);
      ctx2d.lineTo(i * 36 + 16, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(44, 12, w - 88, h - 24);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CONTAINMENT', w * 0.5, h * 0.62, w - 104);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cryo_lab;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canister_body) matByName.mat_canister_body.color.set(p.body);
    if (matByName.mat_canister_trim) matByName.mat_canister_trim.color.set(p.trim);
    if (matByName.mat_canister_steel) matByName.mat_canister_steel.color.set(p.steel);
    if (matByName.mat_canister_brass) matByName.mat_canister_brass.color.set(p.brass);
    if (matByName.mat_canister_rubber) matByName.mat_canister_rubber.color.set(p.rubber);
    if (matByName.mat_canister_latch) matByName.mat_canister_latch.color.set(p.latch);
    if (matByName.mat_canister_glass) matByName.mat_canister_glass.color.set(p.glass);
    if (matByName.mat_canister_core) {
      matByName.mat_canister_core.color.set(gHex);
      setDayEmissive(matByName.mat_canister_core, gHex, 0.32);
      setNightEmissive(matByName.mat_canister_core, gHex, 1.45);
    }
    if (matByName.mat_canister_led) {
      matByName.mat_canister_led.color.set(gHex);
      setDayEmissive(matByName.mat_canister_led, gHex, 0.24);
      setNightEmissive(matByName.mat_canister_led, gHex, 1.35);
    }
    if (matByName.mat_canister_screen_decal) {
      setDayEmissive(matByName.mat_canister_screen_decal, gHex, 0.15);
      setNightEmissive(matByName.mat_canister_screen_decal, gHex, 0.85);
    }
  });

  // 1. Primary Lower Pedestal & Rubber Stabilizer Feet
  const baseProfile = [
    [0, 0.008 * S],
    [L.rBaseFoot * 0.92, 0.008 * S],
    [L.rBaseFoot, L.footH],
    [L.rBaseFoot, L.footH + 0.028 * S],
    [L.rBaseBody, L.footH + 0.052 * S],
    [L.rBaseBody, L.baseTopY - 0.022 * S],
    [L.rBaseBody - 0.018 * S, L.baseTopY],
    [L.rGlass + 0.012 * S, L.baseTopY],
    [L.rGlass - 0.010 * S, L.baseTopY - 0.016 * S],
    [0, L.baseTopY - 0.016 * S]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, 24));
  const baseMesh = markNamedPart(makeMesh('canister_base', baseGeo, matBody));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const lowerSkirtGeo = makeLatheProfile([
    [L.rBaseFoot * 0.90, 0.004 * S],
    [L.rBaseFoot + 0.008 * S, 0.004 * S],
    [L.rBaseFoot + 0.008 * S, L.footH + 0.018 * S],
    [L.rBaseFoot * 0.90, L.footH + 0.018 * S],
    [L.rBaseFoot * 0.90, 0.004 * S]
  ], 24);
  const lowerSkirt = makeMesh('canister_base_skirt', lowerSkirtGeo, matTrim);
  animGroup.add(lowerSkirt);
  lowerSkirtGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.098 * S, 0.010 * S, 2, L.smoothness));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`canister_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.sin(ang) * (L.rBaseFoot - 0.018 * S), L.footH * 0.5, Math.cos(ang) * (L.rBaseFoot - 0.018 * S));
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Inner Floor Emitter Plinth
  const emitterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseTopY - 0.020 * S],
    [L.rGlass - 0.020 * S, L.baseTopY - 0.020 * S],
    [L.rGlass - 0.024 * S, L.baseTopY + 0.024 * S],
    [L.rGlass - 0.052 * S, L.baseTopY + 0.036 * S],
    [0, L.baseTopY + 0.036 * S]
  ], 20));
  const emitterMesh = markNamedPart(makeMesh('canister_emitter_plinth', emitterGeo, matSteel));
  animGroup.add(emitterMesh);
  emitterGeo.dispose();

  const emitterRingGeo = new THREE.TorusGeometry(L.rGlass - 0.044 * S, 0.009 * S, 8, 24);
  const emitterRing = makeMesh('canister_emitter_ring', emitterRingGeo, matStatusLed, false);
  emitterRing.rotation.x = Math.PI / 2;
  emitterRing.position.set(0, L.baseTopY + 0.036 * S, 0);
  animGroup.add(emitterRing);
  emitterRingGeo.dispose();

  // 2. Front Recessed Telemetry Console (+Z)
  const panelW = 0.185 * S;
  const panelH = 0.118 * S;
  const panelD = 0.046 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.016 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
  const controlPanel = markNamedPart(makeMesh('canister_control_panel', panelGeo, matTrim));
  controlPanel.position.set(0, L.footH + L.baseH * 0.54, L.rBaseBody - 0.002 * S);
  animGroup.add(controlPanel);
  panelGeo.dispose();

  mountSurfaceDecal('canister_screen_display', controlPanel, matScreenDecal, [panelW - 0.036 * S, panelH - 0.036 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  for (const [si, sx] of [[1, -panelW * 0.34], [2, panelW * 0.34]]) {
    const sw = makeMesh(`canister_toggle_${si}`, switchGeo, si === 1 ? matLatch : matBrass);
    sw.position.set(sx, L.footH + L.baseH * 0.54 - panelH * 0.5 - 0.010 * S, L.rBaseBody + 0.012 * S);
    animGroup.add(sw);
  }
  switchGeo.dispose();

  const frontLedGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const frontLed = makeMesh('canister_status_led', frontLedGeo, matStatusLed, false);
  frontLed.position.set(panelW * 0.5 + 0.016 * S, L.footH + L.baseH * 0.64, L.rBaseBody - 0.006 * S);
  animGroup.add(frontLed);
  frontLedGeo.dispose();

  // 3. Back-3/4 Power Umbilical & Cooling Radiator (-Z)
  const radW = 0.165 * S;
  const radH = 0.132 * S;
  const radD = 0.056 * S;
  const radBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(radW, radH, radD, 0.010 * S, 2, L.smoothness));
  const radBody = markNamedPart(makeMesh('canister_rear_radiator', radBodyGeo, matTrim));
  radBody.position.set(0, L.footH + L.baseH * 0.54, -(L.rBaseBody - 0.004 * S));
  animGroup.add(radBody);
  radBodyGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(radW * 0.84, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.8));
  for (let fi = 0; fi < 3; fi++) {
    const fin = makeMesh(`canister_rear_fin_${fi + 1}`, finGeo, matSteel);
    fin.position.set(0, L.footH + L.baseH * 0.34 + fi * 0.036 * S, -(L.rBaseBody + radD * 0.5 - 0.002 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  const valveStem = makeMesh('canister_bleed_stem', new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.042 * S, 10), matBrass);
  valveStem.rotation.x = Math.PI / 2;
  valveStem.position.set(radW * 0.42, L.footH + L.baseH * 0.56, -(L.rBaseBody + radD * 0.5 + 0.010 * S));
  animGroup.add(valveStem);

  const valveWheel = makeMesh('canister_bleed_wheel', new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 14), matLatch);
  valveWheel.position.set(radW * 0.42, L.footH + L.baseH * 0.56, -(L.rBaseBody + radD * 0.5 + 0.028 * S));
  animGroup.add(valveWheel);

  // 4. Side Carry Handles (±X) & Analog Pressure Gauge (+X)
  const bossGeo = new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.032 * S, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const handlePts = [
      [sx * (L.rBaseBody - 0.012 * S), L.footH + L.baseH * 0.56, -0.068 * S],
      [sx * (L.rBaseBody + 0.046 * S), L.footH + L.baseH * 0.56, -0.058 * S],
      [sx * (L.rBaseBody + 0.048 * S), L.footH + L.baseH * 0.56, 0.058 * S],
      [sx * (L.rBaseBody - 0.012 * S), L.footH + L.baseH * 0.56, 0.068 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandle, 16, 10);
    const handleMesh = markNamedPart(makeMesh(`canister_handle_${tag}`, handleGeo, matSteel));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    for (const sz of [-1, 1]) {
      const boss = makeMesh(`canister_handle_boss_${tag}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matTrim);
      boss.rotation.z = Math.PI / 2;
      boss.position.set(sx * (L.rBaseBody - 0.004 * S), L.footH + L.baseH * 0.56, sz * 0.066 * S);
      animGroup.add(boss);
    }
  }
  bossGeo.dispose();

  const gaugeBezelGeo = new THREE.CylinderGeometry(L.rGauge, L.rGauge * 1.08, 0.032 * S, 18);
  const gaugeBezel = markNamedPart(makeMesh('canister_pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.z = -Math.PI / 2;
  gaugeBezel.position.set(L.rBaseBody + 0.006 * S, L.footH + L.baseH * 0.84, 0.052 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('canister_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Transparent Glass Containment Chamber & 4 Protective Cage Ribs
  const glassGeo = makeLatheProfile([
    [L.rGlass, L.chamberBotY - 0.010 * S],
    [L.rGlass, L.chamberTopY + 0.014 * S]
  ], 28);
  const glassMesh = markNamedPart(makeMesh('canister_glass_chamber', glassGeo, matGlass, false));
  glassMesh.renderOrder = 4;
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.046 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rx = Math.sin(ang) * L.rRib;
    const rz = Math.cos(ang) * L.rRib;
    const rib = makeStrutBetween(
      `canister_cage_rib_${i + 1}`,
      [rx, L.chamberBotY - 0.018 * S, rz],
      [rx, L.collarBotY + 0.022 * S, rz],
      0.017 * S,
      matSteel,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(rib);

    const midClamp = makeMesh(`canister_rib_clamp_${i + 1}`, clampGeo, matTrim);
    midClamp.position.set(rx, L.chamberMidY, rz);
    midClamp.rotation.y = ang;
    animGroup.add(midClamp);

    const rivet = makeMesh(`canister_rib_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * (L.rRib + 0.022 * S), L.chamberMidY, Math.cos(ang) * (L.rRib + 0.022 * S));
    animGroup.add(rivet);
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // Mid-height Protective Guard Ring connecting the 4 clamps
  const guardRingGeo = new THREE.TorusGeometry(L.rRib, 0.010 * S, 8, 28);
  const guardRing = makeMesh('canister_guard_ring', guardRingGeo, matTrim);
  guardRing.rotation.x = Math.PI / 2;
  guardRing.position.set(0, L.chamberMidY, 0);
  animGroup.add(guardRing);
  guardRingGeo.dispose();

  // 6. Upper Hollow-Bore Retaining Collar Ring
  const collarProfile = [
    [L.rCollarInner, L.collarBotY],
    [L.rCollar - 0.012 * S, L.collarBotY],
    [L.rCollar, L.collarBotY + 0.014 * S],
    [L.rCollar, L.lidHingeY - 0.014 * S],
    [L.rCollar - 0.012 * S, L.lidHingeY],
    [L.rCollarInner + 0.010 * S, L.lidHingeY],
    [L.rCollarInner, L.lidHingeY - 0.010 * S],
    [L.rCollarInner, L.collarBotY]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 24));
  const collarMesh = markNamedPart(makeMesh('canister_upper_collar', collarGeo, matBody));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const hazardPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const hazardPlate = makeMesh('canister_hazard_plate', hazardPlateGeo, matTrim);
  hazardPlate.position.set(0, L.collarBotY + L.collarH * 0.5, L.rCollar + 0.002 * S);
  animGroup.add(hazardPlate);
  hazardPlateGeo.dispose();

  mountSurfaceDecal('canister_hazard_stencil', hazardPlate, matHazardDecal, [0.138 * S, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Internal Glowing Specimen Core (Standard core_pivot)
  if (hasSpecimenCore) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberMidY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
    }));

    makeStrutBetween(
      'canister_core_spindle',
      [0, -L.chamberH * 0.5 + 0.018 * S, 0],
      [0, L.chamberH * 0.34, 0],
      0.014 * S,
      matSteel,
      { embed: 0.010 * S, radialSeg: 10, parent: corePivot }
    );

    const coreH = Math.min(L.chamberH * 0.54, 0.28 * S);
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    coreCrystalGeo.scale(0.86, coreH / (L.rCore * 2.0), 0.86);
    const coreCrystal = markNamedPart(makeMesh('canister_specimen_core', coreCrystalGeo, matCore, false));
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const gimbalGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.008 * S, 8, 20);
    for (const [gi, rx, rz] of [[1, 0.52, 0.35], [2, -0.52, -0.35]]) {
      const gimbal = makeMesh(`canister_core_gimbal_${gi}`, gimbalGeo, matBrass);
      gimbal.rotation.set(rx, 0, rz);
      corePivot.add(gimbal);
    }
    gimbalGeo.dispose();

    const moteGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [mi, mx, my, mz] of [[1, 0.095, 0.06, 0.04], [2, -0.088, -0.05, 0.05], [3, 0.02, 0.08, -0.09]]) {
      const mote = makeMesh(`canister_energy_mote_${mi}`, moteGeo, matCore, false);
      mote.position.set(mx * S, my * S, mz * S);
      mote.userData.allowFloat = true;
      corePivot.add(mote);
    }
    moteGeo.dispose();
  }

  // 8. Rear Hinge Knuckle & Hinged Top Containment Lid (Zeroed Rest Pose)
  const hingeKnuckle = makeMesh('canister_hinge_knuckle', new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.125 * S, 12), matSteel);
  hingeKnuckle.rotation.z = Math.PI / 2;
  hingeKnuckle.position.set(0, L.lidHingeY, -L.rCollar);
  animGroup.add(hingeKnuckle);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.rCollar], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidProfile = [
    [0, 0.012 * S],
    [L.rCollar - 0.016 * S, 0.012 * S],
    [L.rCollar, 0.022 * S],
    [L.rCollar, 0.056 * S],
    [L.rCollar * 0.78, L.lidH - 0.018 * S],
    [L.rCollar * 0.62, L.lidH],
    [0, L.lidH]
  ];
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidProfile, 24));
  const lidMesh = markNamedPart(makeMesh('canister_lid_dome', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.rCollar);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rCollarInner + 0.018 * S, 0.011 * S, 8, 24);
  const gasket = makeMesh('canister_lid_gasket', gasketGeo, matRubber);
  gasket.rotation.x = Math.PI / 2;
  gasket.position.set(0, 0.008 * S, L.rCollar);
  lidOffset.add(gasket);
  gasketGeo.dispose();

  // Top Rotary Pressure-Lock Wheel & Beacon Lens (Top-Down Hero Detail)
  const wheelHub = makeMesh('canister_lid_wheel_hub', new THREE.CylinderGeometry(0.024 * S, 0.032 * S, 0.044 * S, 12), matBrass);
  wheelHub.position.set(0, L.lidH + 0.018 * S, L.rCollar);
  lidOffset.add(wheelHub);

  const lockWheel = markNamedPart(makeMesh('canister_lid_lock_wheel', new THREE.TorusGeometry(L.rWheel, 0.012 * S, 8, 20), matTrim));
  lockWheel.rotation.x = Math.PI / 2;
  lockWheel.position.set(0, L.lidH + 0.036 * S, L.rCollar);
  lidOffset.add(lockWheel);

  for (let si = 0; si < 3; si++) {
    const sa = (si * Math.PI * 2) / 3;
    makeStrutBetween(
      `canister_wheel_spoke_${si + 1}`,
      [0, L.lidH + 0.036 * S, L.rCollar],
      [Math.sin(sa) * L.rWheel, L.lidH + 0.036 * S, L.rCollar + Math.cos(sa) * L.rWheel],
      0.009 * S,
      matSteel,
      { embed: 0.008 * S, radialSeg: 8, parent: lidOffset }
    );
  }

  const topBeacon = makeMesh('canister_lid_beacon', new THREE.SphereGeometry(0.020 * S, 12, 8), matStatusLed, false);
  topBeacon.position.set(0, L.lidH + 0.040 * S, L.rCollar);
  lidOffset.add(topBeacon);

  // Front Cam-Latch Clasp (High-Contrast Affordance)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.028 * S, 0.007 * S, 1, 2.8));
  const lidLatch = markNamedPart(makeMesh('canister_lid_latch', latchGeo, matLatch));
  lidLatch.position.set(0, 0.018 * S, L.rCollar * 2.0 + 0.010 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.chamberBotY + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.052 * S, L.rCollar], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_canister_body',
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