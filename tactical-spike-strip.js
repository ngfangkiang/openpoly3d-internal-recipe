// Asset: tactical_spike_strip | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Deployable tactical roadblock spike strip with hinged armor cover, rising hollow-quill spike rail, and arming lever.
export const meta = {
  id: 'tactical_spike_strip',
  name: 'Tactical Spike Strip',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'deployable_barrier', 'customizable_colorway'],
  sceneTags: ['tactical', 'spike', 'strip', 'roadblock', 'trap', 'hazard', 'police', 'military'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed spike channel center for status VFX or sensor modules',
    top_stack: 'Top center of hinged protective cover when stowed',
    slot_1: 'Tactical control housing top mount for remote trigger or beacon module'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'swat_hazard',
      options: ['swat_hazard', 'military_olive', 'cyber_enforcer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stripLength: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.20,
      max: 2.40,
      step: 0.20
    },
    spikeColumns: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 11,
      step: 2
    },
    hasWarningBeacons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.8,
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
      label: 'SWAT Roadblock Deployed',
      values: { colorway: 'swat_hazard', accentColor: '', stripLength: 1.80, spikeColumns: 7, hasWarningBeacons: true, openAmount: 0.8, nightMode: false }
    },
    compact_min: {
      label: 'Stowed Patrol Strip',
      values: { colorway: 'swat_hazard', accentColor: '', stripLength: 1.20, spikeColumns: 5, hasWarningBeacons: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Highway Blockade Array',
      values: { colorway: 'military_olive', accentColor: '', stripLength: 2.40, spikeColumns: 11, hasWarningBeacons: true, openAmount: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Interception Armed',
      values: { colorway: 'cyber_enforcer', accentColor: '#00E5FF', stripLength: 1.80, spikeColumns: 9, hasWarningBeacons: true, openAmount: 0.9, nightMode: true }
    },
    alt_silhouette: {
      label: 'Stealth Unlit Ambush',
      values: { colorway: 'military_olive', accentColor: '#FF9E2C', stripLength: 2.00, spikeColumns: 7, hasWarningBeacons: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'police_roadblock_barricade',
    'portable_traffic_cone_set',
    'tactical_remote_detonator',
    'foldable_warning_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['swat_hazard', 'military_olive', 'cyber_enforcer'], 'swat_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stripLength = clamp(options.stripLength, 1.20, 2.40, 1.80);
  const spikeColumns = clampInt(options.spikeColumns, 5, 11, 7);
  const hasWarningBeacons = options.hasWarningBeacons !== undefined ? Boolean(options.hasWarningBeacons) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, stripLength, spikeColumns, hasWarningBeacons, openAmount, nightMode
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
    swat_hazard:    { body: '#343B44', rubber: '#22262C', hazard: '#F2B83B', steel: '#C2CDD8', darkMetal: '#434C58', grip: '#D93B3B', glow: '#FF3B30' },
    military_olive: { body: '#46523E', rubber: '#262B24', hazard: '#D4A24C', steel: '#B4BEC8', darkMetal: '#394038', grip: '#C96A2B', glow: '#FF9E2C' },
    cyber_enforcer: { body: '#2B3140', rubber: '#1C2029', hazard: '#3A7BD5', steel: '#CBD6E2', darkMetal: '#384152', grip: '#E03E6B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.swat_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smoothVal = roleProfile.smoothness || 2.45;
  const ctrlW = 0.24;
  const anchorW = 0.18;
  const chanW = Math.max(0.76, stripLength - ctrlW - anchorW);
  const chanD = 0.30;
  const padH = 0.016;
  const baseH = 0.072;
  const recessBorder = 0.034;
  const recessDepth = 0.052;
  const recessFloorY = padH + baseH - recessDepth;
  const lidH = 0.024;
  const lidD = chanD - 0.016;
  const lidHingeY = padH + baseH;
  const lidHingeZ = -chanD * 0.5 + 0.014;
  const railRestY = recessFloorY + 0.008;
  const spikeStroke = 0.048;
  const spikeH = 0.042;
  const rSpike = 0.011;
  const ctrlH = 0.128;
  const ctrlD = chanD + 0.044;
  const ctrlX = -chanW * 0.5 - ctrlW * 0.5 + 0.012;
  const ctrlTopY = padH + ctrlH;
  const anchorH = 0.096;
  const anchorD = chanD + 0.028;
  const anchorX = chanW * 0.5 + anchorW * 0.5 - 0.012;
  const rReel = 0.042;
  const rBeacon = 0.030;
  const rPin = 0.009;

  const L = strictLayout({
    smoothVal, ctrlW, anchorW, chanW, chanD, padH, baseH, recessBorder, recessDepth,
    recessFloorY, lidH, lidD, lidHingeY, lidHingeZ, railRestY, spikeStroke, spikeH,
    rSpike, ctrlH, ctrlD, ctrlX, ctrlTopY, anchorH, anchorD, anchorX, rReel, rBeacon, rPin
  });

  const matBody = makeMat('mat_strip_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_strip_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matHazard = makeMat('mat_strip_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.42, metalness: 0.08
  });
  const matSteel = makeMat('mat_strip_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_strip_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGrip = makeMat('mat_strip_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_strip_glass', 'glass_clear', {
    color: '#D8EEFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46,
    depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_strip_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.swat_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_strip_body) matByName.mat_strip_body.color.set(p.body);
    if (matByName.mat_strip_rubber) matByName.mat_strip_rubber.color.set(p.rubber);
    if (matByName.mat_strip_hazard) matByName.mat_strip_hazard.color.set(p.hazard);
    if (matByName.mat_strip_steel) matByName.mat_strip_steel.color.set(p.steel);
    if (matByName.mat_strip_dark_metal) matByName.mat_strip_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_strip_grip) matByName.mat_strip_grip.color.set(p.grip);
    if (matByName.mat_strip_glow) {
      matByName.mat_strip_glow.color.set(gHex);
      setDayEmissive(matByName.mat_strip_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_strip_glow, gHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.chanW, L.baseH, L.chanD, L.recessBorder, L.recessDepth, 0.010, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('strip_base_channel', baseGeo, matBody));
  baseMesh.position.set(0, L.padH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const padGeo = makeRoundedBox(0.18, L.padH + 0.008, L.chanD + 0.024, 0.006, 2, L.smoothVal);
  const padXs = [L.ctrlX, -L.chanW * 0.28, L.chanW * 0.28, L.anchorX];
  for (const [pi, px] of padXs.entries()) {
    const pad = makeMesh(`strip_traction_pad_${pi + 1}`, padGeo, matRubber);
    pad.position.set(px, (L.padH + 0.008) * 0.5, 0);
    animGroup.add(pad);
  }
  padGeo.dispose();

  const rampPts = [[-L.chanD * 0.5 - 0.042, 0], [-L.chanD * 0.5 + 0.012, 0], [-L.chanD * 0.5 + 0.012, L.baseH * 0.72]];
  const frontRampPts = [[L.chanD * 0.5 - 0.012, 0], [L.chanD * 0.5 + 0.042, 0], [L.chanD * 0.5 - 0.012, L.baseH * 0.72]];
  const rampBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, L.chanW - 0.06, 0.005, { axis: 'x', cornerRadius: 0.004, bevelSegments: 2 }));
  const rampFrontGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontRampPts, L.chanW - 0.06, 0.005, { axis: 'x', cornerRadius: 0.004, bevelSegments: 2 }));
  const rampBack = makeMesh('strip_ramp_rear', rampBackGeo, matRubber);
  rampBack.position.set(0, L.padH * 0.5, 0);
  animGroup.add(rampBack);
  const rampFront = makeMesh('strip_ramp_front', rampFrontGeo, matRubber);
  rampFront.position.set(0, L.padH * 0.5, 0);
  animGroup.add(rampFront);
  rampBackGeo.dispose();
  rampFrontGeo.dispose();

  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.016, 2, L.smoothVal, 0.94));
  const ctrlMesh = markNamedPart(makeMesh('ctrl_housing', ctrlGeo, matBody));
  ctrlMesh.position.set(L.ctrlX, L.padH + L.ctrlH * 0.5, 0);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  const ctrlBumperGeo = makeRoundedBox(L.ctrlW + 0.018, 0.026, L.ctrlD + 0.018, 0.008, 2, L.smoothVal);
  const ctrlBumper = makeMesh('ctrl_lower_bumper', ctrlBumperGeo, matRubber);
  ctrlBumper.position.set(L.ctrlX, L.padH + 0.018, 0);
  animGroup.add(ctrlBumper);
  ctrlBumperGeo.dispose();

  const statusBezelGeo = makeRoundedBox(0.11, 0.022, 0.028, 0.005, 1, 2.6);
  const statusBezel = makeMesh('ctrl_status_bezel', statusBezelGeo, matDarkMetal);
  statusBezel.position.set(L.ctrlX, L.padH + L.ctrlH * 0.66, L.ctrlD * 0.5 + 0.004);
  animGroup.add(statusBezel);
  statusBezelGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.084, 0.012, 0.014, 0.003, 1, 2.4);
  const statusLed = markNamedPart(makeMesh('ctrl_status_led', statusLedGeo, matGlow, false));
  statusLed.position.set(L.ctrlX, L.padH + L.ctrlH * 0.66, L.ctrlD * 0.5 + 0.014);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const reelFlangeGeo = makeLatheProfile([
    [0, -0.024], [L.rReel, -0.024], [L.rReel, -0.016], [L.rReel * 0.54, -0.014],
    [L.rReel * 0.54, 0.014], [L.rReel, 0.016], [L.rReel, 0.024], [0, 0.024]
  ], lodSeg(14, 10));
  const reelMesh = markNamedPart(makeMesh('ctrl_cord_reel', reelFlangeGeo, matDarkMetal));
  reelMesh.rotation.x = Math.PI * 0.5;
  reelMesh.position.set(L.ctrlX, L.padH + L.ctrlH * 0.52, -L.ctrlD * 0.5 - 0.018);
  animGroup.add(reelMesh);
  reelFlangeGeo.dispose();

  const cordWrapGeo = new THREE.CylinderGeometry(L.rReel * 0.78, L.rReel * 0.78, 0.026, lodSeg(12, 8));
  const cordWrap = makeMesh('ctrl_cord_spool', cordWrapGeo, matGrip);
  cordWrap.rotation.x = Math.PI * 0.5;
  cordWrap.position.set(L.ctrlX, L.padH + L.ctrlH * 0.52, -L.ctrlD * 0.5 - 0.018);
  animGroup.add(cordWrap);
  cordWrapGeo.dispose();

  const crankKnobGeo = makeRoundedBox(0.018, 0.018, 0.032, 0.005, 1, 2.5);
  const crankKnob = makeMesh('ctrl_reel_crank', crankKnobGeo, matSteel);
  crankKnob.position.set(L.ctrlX + L.rReel * 0.62, L.padH + L.ctrlH * 0.52, -L.ctrlD * 0.5 - 0.044);
  animGroup.add(crankKnob);
  crankKnobGeo.dispose();

  const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.anchorW, L.anchorH, L.anchorD, 0.015, 2, L.smoothVal, 0.92));
  const anchorMesh = markNamedPart(makeMesh('anchor_end_cap', anchorGeo, matBody));
  anchorMesh.position.set(L.anchorX, L.padH + L.anchorH * 0.5, 0);
  animGroup.add(anchorMesh);
  anchorGeo.dispose();

  const anchorStripeGeo = makeRoundedBox(L.anchorW * 0.42, L.anchorH + 0.008, L.anchorD + 0.012, 0.006, 2, L.smoothVal);
  const anchorStripe = makeMesh('anchor_hazard_band', anchorStripeGeo, matHazard);
  anchorStripe.position.set(L.anchorX, L.padH + L.anchorH * 0.5, 0);
  animGroup.add(anchorStripe);
  anchorStripeGeo.dispose();

  const handleMountGeo = makeRoundedBox(0.030, 0.038, 0.11, 0.006, 1, 2.6);
  const handleMount = makeMesh('anchor_handle_clevis', handleMountGeo, matDarkMetal);
  handleMount.position.set(L.anchorX + L.anchorW * 0.5 + 0.006, L.padH + L.anchorH * 0.52, 0);
  animGroup.add(handleMount);
  handleMountGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.022, 0.022, 0.14, 0.008, 1, 2.4);
  const handleBar = markNamedPart(makeMesh('anchor_carry_handle', handleBarGeo, matSteel));
  handleBar.position.set(L.anchorX + L.anchorW * 0.5 + 0.048, L.padH + L.anchorH * 0.52, 0);
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  for (const sz of [-1, 1]) {
    const leg = makeStrutBetween(
      `anchor_handle_leg_${sz > 0 ? 'f' : 'b'}`,
      [L.anchorX + L.anchorW * 0.5 + 0.006, L.padH + L.anchorH * 0.52, sz * 0.052],
      [L.anchorX + L.anchorW * 0.5 + 0.048, L.padH + L.anchorH * 0.52, sz * 0.056],
      0.009,
      matSteel,
      { embed: 0.010, radialSeg: 8, parent: animGroup }
    );
    void leg;
  }

  const rivetGeo = new THREE.SphereGeometry(L.rPin, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`strip_corner_rivet_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rv.position.set(sx * (L.chanW * 0.5 - 0.028), L.padH + L.baseH + 0.002, sz * (L.chanD * 0.5 - 0.020));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_strip_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let i = -2; i < 12; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 28, 0);
      ctx2d.lineTo(i * 28 + 14, 0);
      ctx2d.lineTo(i * 28 - 4, h);
      ctx2d.lineTo(i * 28 - 18, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.fillRect(36, 14, w - 72, h - 28);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(38, 16, w - 76, h - 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · SPIKES', w * 0.5, h * 0.5 + 1, w - 92);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('strip_front_stencil', baseMesh, matHazardDecal, [Math.min(0.56, L.chanW * 0.52), L.baseH * 0.62], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matCtrlDecal = makeCanvasDecal('mat_ctrl_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D93B3B';
    ctx2d.fillRect(18, 18, w - 36, 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARM / SAFE', w * 0.5, 32, w - 44);
    ctx2d.fillStyle = '#C2CDD8';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('UNIT MK-IV', w * 0.5, 86, w - 32);
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('ctrl_top_plate', ctrlMesh, matCtrlDecal, [0.13, 0.13], {
    face: '+y',
    offsetUV: [-0.032, -0.025],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.ctrlX + 0.056, L.ctrlTopY - 0.008, 0.036], {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 15] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_arm_offset', { rot: [0.22 - openAmount * 1.05, 0, 0] });

  const leverBaseGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.020, 10);
  const leverBase = makeMesh('lever_hub', leverBaseGeo, matDarkMetal);
  leverBase.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverBase);
  leverBaseGeo.dispose();

  const leverStemGeo = makeRoundedBox(0.014, 0.088, 0.016, 0.004, 1, 2.5);
  const leverStem = makeMesh('lever_stem', leverStemGeo, matSteel);
  leverStem.position.set(0, 0.044, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverGripGeo = makeRoundedBox(0.032, 0.026, 0.032, 0.009, 2, 2.2);
  const leverGrip = markNamedPart(makeMesh('lever_grip', leverGripGeo, matGrip));
  leverGrip.position.set(0, 0.092, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const spikeRailPivot = markNamedPart(mountPivotAtLocal('spike_rail_pivot', animGroup, [0, L.railRestY, 0], {
    role: 'spike_deploy_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.spikeStroke] },
    defaultOpenRatio: openAmount
  }));
  const spikeRailOffset = makeOffsetGroup(spikeRailPivot, 'spike_rail_offset', {
    rot: [0, 0, 0],
    pos: [0, openAmount * L.spikeStroke, 0]
  });

  const innerSpanW = L.chanW - L.recessBorder * 2 - 0.028;
  const railZ = (L.chanD - L.recessBorder * 2) * 0.28;
  const carrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, 0.014, 0.026, 0.004, 1, 2.6));
  for (const [ri, sz] of [-1, 1].entries()) {
    const carrier = makeMesh(`spike_carrier_bar_${ri + 1}`, carrierGeo, matDarkMetal);
    carrier.position.set(0, 0, sz * railZ);
    spikeRailOffset.add(carrier);
  }
  carrierGeo.dispose();

  const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004], [L.rSpike * 1.18, -0.004], [L.rSpike * 1.18, 0.005],
    [L.rSpike * 0.88, 0.008], [L.rSpike * 0.72, L.spikeH * 0.62],
    [L.rSpike * 0.22, L.spikeH * 0.94], [0, L.spikeH]
  ], lodSeg(10, 8)));

  const colStep = innerSpanW / Math.max(1, spikeColumns);
  const colStart = -innerSpanW * 0.5 + colStep * 0.5;
  for (let ci = 0; ci < spikeColumns; ci++) {
    const cx = colStart + ci * colStep;
    for (const [rzIdx, sz] of [-1, 1].entries()) {
      const sp = makeMesh(`spike_quill_${ci + 1}_${rzIdx + 1}`, spikeGeo, matSteel);
      sp.position.set(cx, 0.004, sz * railZ);
      spikeRailOffset.add(sp);
    }
    if (ci < spikeColumns - 1) {
      const nx = cx + colStep;
      makeStrutBetween(
        `spike_scissor_brace_${ci + 1}`,
        [cx, 0, -railZ],
        [nx, 0, railZ],
        0.0055,
        matDarkMetal,
        { embed: 0.006, radialSeg: 6, parent: spikeRailOffset }
      );
    }
  }
  spikeGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chanW - 0.016, L.lidH, L.lidD, 0.007, 2, L.smoothVal));
  const lidMesh = markNamedPart(makeMesh('strip_armor_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidHazardGeo = makeRoundedBox(L.chanW - 0.06, 0.008, 0.056, 0.003, 1, 2.6);
  const lidHazard = makeMesh('lid_hazard_stripe', lidHazardGeo, matHazard);
  lidHazard.position.set(0, L.lidH + 0.002, L.lidD * 0.5);
  lidOffset.add(lidHazard);
  lidHazardGeo.dispose();

  const lidRibGeo = makeRoundedBox(0.036, 0.012, L.lidD - 0.03, 0.004, 1, 2.5);
  for (const [ri, rx] of [-L.chanW * 0.30, L.chanW * 0.30].entries()) {
    const rib = makeMesh(`lid_stiffener_rib_${ri + 1}`, lidRibGeo, matDarkMetal);
    rib.position.set(rx, L.lidH + 0.003, L.lidD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.052, 8);
  for (const [hi, hx] of [-L.chanW * 0.34, L.chanW * 0.34].entries()) {
    const kn = makeMesh(`lid_hinge_knuckle_${hi + 1}`, hingeKnuckleGeo, matSteel);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(hx, 0, 0);
    lidOffset.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.026, 0.018, 0.004, 1, 2.6));
  const latch = makeMesh('lid_front_latch', latchGeo, matSteel);
  latch.position.set(0, 0.002, L.lidD + 0.006);
  lidOffset.add(latch);
  latchGeo.dispose();

  if (hasWarningBeacons) {
    const bBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.18, 0.014],
      [L.rBeacon * 0.96, 0.020], [0, 0.020]
    ], lodSeg(12, 8));
    const bCoreGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.58, 0], [L.rBeacon * 0.56, 0.026], [0, 0.032]
    ], lodSeg(10, 8));
    const bDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.88, 0.026],
      [L.rBeacon * 0.62, 0.044], [0, 0.050]
    ], lodSeg(12, 8));
    const bCageGeo = new THREE.TorusGeometry(L.rBeacon * 1.08, 0.0045, 6, 14, Math.PI);

    const beaconMounts = [
      { tag: 'l', x: L.ctrlX + 0.048, y: L.ctrlTopY - 0.004, z: -0.088 },
      { tag: 'r', x: L.anchorX, y: L.padH + L.anchorH - 0.004, z: 0 }
    ];
    for (const bm of beaconMounts) {
      const bBase = makeMesh(`beacon_base_${bm.tag}`, bBaseGeo, matDarkMetal);
      bBase.position.set(bm.x, bm.y, bm.z);
      animGroup.add(bBase);

      const bCore = markNamedPart(makeMesh(`beacon_core_${bm.tag}`, bCoreGeo, matGlow, false));
      bCore.position.set(bm.x, bm.y + 0.018, bm.z);
      animGroup.add(bCore);

      const bDome = makeMesh(`beacon_dome_${bm.tag}`, bDomeGeo, matGlass, false);
      bDome.position.set(bm.x, bm.y + 0.016, bm.z);
      animGroup.add(bDome);

      const cageA = makeMesh(`beacon_cage_a_${bm.tag}`, bCageGeo, matSteel);
      cageA.position.set(bm.x, bm.y + 0.016, bm.z);
      animGroup.add(cageA);

      const cageB = makeMesh(`beacon_cage_b_${bm.tag}`, bCageGeo, matSteel);
      cageB.position.set(bm.x, bm.y + 0.016, bm.z);
      cageB.rotation.y = Math.PI * 0.5;
      animGroup.add(cageB);
    }
    bBaseGeo.dispose();
    bCoreGeo.dispose();
    bDomeGeo.dispose();
    bCageGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.recessFloorY + 0.022, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.ctrlX - 0.04, L.ctrlTopY + 0.004, 0.06], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_spike_strip_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_spike_strip_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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