// Asset: space_oxygen_cylinder | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'space_oxygen_cylinder',
  name: 'Space Oxygen Cylinder',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_machinery', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['space', 'oxygen', 'cylinder', 'scifi', 'eva', 'life_support', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Side high-pressure regulator outlet for umbilical or transfer hoses',
    port_b: 'Rear EVA dock umbilical port for wall or station manifold connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lunar_white',
      options: ['lunar_white', 'eva_amber', 'orbital_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasRollCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasManifoldHose: {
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
      label: 'Lunar EVA O2 Tank',
      values: { colorway: 'lunar_white', accentColor: '', tankHeight: 1.15, hasRollCage: true, hasManifoldHose: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Reserve Canister',
      values: { colorway: 'orbital_teal', accentColor: '', tankHeight: 0.85, hasRollCage: false, hasManifoldHose: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Habitat O2 Cylinder',
      values: { colorway: 'eva_amber', accentColor: '', tankHeight: 1.45, hasRollCage: true, hasManifoldHose: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Telemetry Night Tank',
      values: { colorway: 'lunar_white', accentColor: '#00E5FF', tankHeight: 1.20, hasRollCage: true, hasManifoldHose: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Caged Airlock Spare',
      values: { colorway: 'eva_amber', accentColor: '#3FB950', tankHeight: 1.00, hasRollCage: true, hasManifoldHose: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'space_eva_airlock_panel',
    'space_cryo_coolant_manifold',
    'space_solar_battery_pack',
    'space_habitat_hose_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lunar_white', 'eva_amber', 'orbital_teal'], 'lunar_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.85, 1.45, 1.15);
  const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
  const hasManifoldHose = options.hasManifoldHose !== undefined ? Boolean(options.hasManifoldHose) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasRollCage, hasManifoldHose, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    lunar_white:  { tank: '#E6EEF5', trim: '#394554', metal: '#B8C4D0', valve: '#2F6FD6', rubber: '#262B33', glow: '#00E5FF', stripe: '#2F6FD6' },
    eva_amber:    { tank: '#E59A38', trim: '#3B424C', metal: '#C6CED8', valve: '#C93B4B', rubber: '#252930', glow: '#FF9E2C', stripe: '#252930' },
    orbital_teal: { tank: '#3A8D8C', trim: '#2E3A46', metal: '#C2CCD6', valve: '#D4A24C', rubber: '#232830', glow: '#3FB950', stripe: '#E6EEF5' }
  };
  const pal = PALETTES[colorway] || PALETTES.lunar_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBase = 0.255 * S;
  const baseH = 0.075 * S;
  const skirtH = 0.055 * S;
  const rTank = 0.210 * S;
  const rBand = rTank + 0.014 * S;
  const rNeck = 0.078 * S;
  const tankBotY = baseH + skirtH * 0.55;
  const cylH = Math.max(0.42, tankHeight - 0.44) * S;
  const cylTopY = tankBotY + cylH;
  const domeH = 0.175 * S;
  const tankTopY = cylTopY + domeH;
  const bandLowerY = tankBotY + cylH * 0.20;
  const bandUpperY = tankBotY + cylH * 0.80;
  const midZoneY = 0.5 * (bandLowerY + bandUpperY);
  const collarH = 0.068 * S;
  const regY = tankTopY + collarH + 0.055 * S;
  const valveY = regY + 0.125 * S;
  const rValve = 0.105 * S;
  const rGauge = 0.058 * S;
  const gaugeZ = 0.095 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, rBase, baseH, skirtH, rTank, rBand, rNeck,
    tankBotY, cylH, cylTopY, domeH, tankTopY,
    bandLowerY, bandUpperY, midZoneY, collarH,
    regY, valveY, rValve, rGauge, gaugeZ, smooth
  });

  const matTank = makeMat('mat_o2_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.34, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_o2_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.38, hdrMetalness: 0.68, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_o2_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matValve = makeMat('mat_o2_valve', 'metal_hardware', {
    color: pal.valve, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y'
  });
  const matRubber = makeMat('mat_o2_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_o2_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_o2_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_o2_tank) matByName.mat_o2_tank.color.set(p.tank);
    if (matByName.mat_o2_trim) matByName.mat_o2_trim.color.set(p.trim);
    if (matByName.mat_o2_metal) matByName.mat_o2_metal.color.set(p.metal);
    if (matByName.mat_o2_valve) matByName.mat_o2_valve.color.set(p.valve);
    if (matByName.mat_o2_rubber) matByName.mat_o2_rubber.color.set(p.rubber);
    if (matByName.mat_o2_glow) {
      matByName.mat_o2_glow.color.set(g);
      setDayEmissive(matByName.mat_o2_glow, g, 0.28);
      setNightEmissive(matByName.mat_o2_glow, g, 1.45);
    }
  });

  const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBase * 0.94, 0], [L.rBase, 0.016 * S], [L.rBase, L.baseH * 0.72],
    [L.rBase * 0.91, L.baseH], [0, L.baseH]
  ], 16));
  const basePlinth = markNamedPart(makeMesh('o2_base_plinth', basePlinthGeo, matTrim));
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, L.baseH - 0.01 * S], [L.rTank + 0.022 * S, L.baseH - 0.01 * S],
    [L.rTank + 0.024 * S, L.baseH + L.skirtH], [L.rTank - 0.008 * S, L.baseH + L.skirtH + 0.018 * S],
    [0, L.baseH + L.skirtH + 0.018 * S]
  ], 18);
  const skirtMesh = markNamedPart(makeMesh('o2_rubber_skirt', skirtGeo, matRubber));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const footGeo = makeRoundedBox(0.085 * S, 0.036 * S, 0.075 * S, 0.010 * S, 1, L.smooth);
  const boltGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.019 * S, 0.022 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const fx = Math.cos(ang) * (L.rBase - 0.006 * S);
    const fz = Math.sin(ang) * (L.rBase - 0.006 * S);
    const foot = makeMesh(`o2_base_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0.018 * S, fz);
    foot.rotation.y = -ang;
    animGroup.add(foot);

    const bolt = makeMesh(`o2_base_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(ang) * (L.rBase - 0.024 * S), L.baseH - 0.006 * S, Math.sin(ang) * (L.rBase - 0.024 * S));
    animGroup.add(bolt);
  }
  footGeo.dispose();
  boltGeo.dispose();

  const tankPts = [
    [0, L.tankBotY],
    [L.rTank * 0.88, L.tankBotY],
    [L.rTank, L.tankBotY + 0.032 * S],
    [L.rTank, L.cylTopY],
    [L.rTank * 0.96, L.cylTopY + L.domeH * 0.32],
    [L.rTank * 0.82, L.cylTopY + L.domeH * 0.64],
    [L.rTank * 0.56, L.cylTopY + L.domeH * 0.88],
    [L.rNeck * 1.15, L.tankTopY],
    [0, L.tankTopY]
  ];
  const tankGeo = makeLatheProfile(tankPts, 24);
  const tankMesh = markNamedPart(makeMesh('o2_tank_body', tankGeo, matTank));
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTank - 0.005 * S, -0.024 * S], [L.rBand, -0.020 * S],
    [L.rBand, 0.020 * S], [L.rTank - 0.005 * S, 0.024 * S]
  ], 22));
  const bandLower = markNamedPart(makeMesh('o2_band_lower', bandGeo, matTrim));
  bandLower.position.set(0, L.bandLowerY, 0);
  const bandUpper = markNamedPart(makeMesh('o2_band_upper', bandGeo, matTrim));
  bandUpper.position.set(0, L.bandUpperY, 0);
  animGroup.add(bandLower, bandUpper);
  bandGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.048 * S, 0.008 * S, 1, L.smooth));
  for (const sgn of [-1, 1]) {
    const cl = makeMesh(`o2_band_clamp_${sgn > 0 ? 'l' : 'r'}`, clampGeo, matMetal);
    cl.position.set(sgn * (L.rBand + 0.006 * S), L.bandLowerY, 0);
    animGroup.add(cl);
  }
  clampGeo.dispose();

  const matStencil = makeCanvasDecal('mat_o2_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(16, 12, w - 32, 24);
    ctx2d.fillRect(16, h - 36, w - 32, 24);
    ctx2d.fillStyle = colorway === 'eva_amber' ? '#1E232B' : '#1F2A38';
    ctx2d.font = 'bold 112px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('O2', w * 0.5, h * 0.44, w - 64);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('BREATHING OXYGEN · 300 BAR', w * 0.5, h * 0.72, w - 56);
  }, { width: 512, height: 256, roughness: 0.44, metalness: 0.08 });
  const stencilH = Math.min(0.24 * S, (L.bandUpperY - L.bandLowerY) - 0.09 * S);
  const stencilW = L.rTank * 1.32;
  const tankMidY = 0.5 * (L.tankBotY + L.tankTopY);
  mountSurfaceDecal('o2_front_stencil', tankMesh, matStencil, [stencilW, stencilH], {
    face: '+z',
    offsetUV: [0, L.midZoneY - tankMidY],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const sightH = Math.max(0.16 * S, (L.bandUpperY - L.bandLowerY) * 0.62);
  const sightFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.046 * S, sightH, 0.092 * S, 0.015 * S, 0.024 * S, 0.006 * S, { upAxis: '+x' }));
  const sightFrame = markNamedPart(makeMesh('o2_sight_frame', sightFrameGeo, matTrim));
  sightFrame.position.set(L.rTank + 0.004 * S, L.midZoneY, 0);
  animGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const sightCoreGeo = makeRoundedBox(0.016 * S, sightH * 0.72, 0.044 * S, 0.005 * S, 1, 2.2);
  const sightCore = markNamedPart(makeMesh('o2_sight_core', sightCoreGeo, matGlow, false));
  sightCore.position.set(L.rTank + 0.010 * S, L.midZoneY - sightH * 0.04, 0);
  animGroup.add(sightCore);
  sightCoreGeo.dispose();

  const sightGlassGeo = makeRoundedBox(0.008 * S, sightH * 0.80, 0.056 * S, 0.003 * S, 1, 2.2);
  const sightGlass = makeMesh('o2_sight_glass', sightGlassGeo, matGlass, false);
  sightGlass.position.set(L.rTank + 0.024 * S, L.midZoneY, 0);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  const railH = (L.bandUpperY - L.bandLowerY) + 0.10 * S;
  const backRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, railH, 0.048 * S, 0.010 * S, 1, L.smooth));
  const backRail = markNamedPart(makeMesh('o2_back_rail', backRailGeo, matTrim));
  backRail.position.set(0, L.midZoneY, -(L.rTank + 0.016 * S));
  animGroup.add(backRail);
  backRailGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, L.smooth));
  const latchUpper = makeMesh('o2_back_latch_upper', latchGeo, matMetal);
  latchUpper.position.set(0, L.bandUpperY, -(L.rTank + 0.038 * S));
  const latchLower = makeMesh('o2_back_latch_lower', latchGeo, matMetal);
  latchLower.position.set(0, L.bandLowerY, -(L.rTank + 0.038 * S));
  animGroup.add(latchUpper, latchLower);
  latchGeo.dispose();

  const portFlangeGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.048 * S, 0.018 * S], [0.034 * S, 0.018 * S],
    [0.034 * S, 0.056 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]
  ], 12);
  const portB = markNamedPart(makeMesh('o2_port_b_flange', portFlangeGeo, matMetal));
  portB.rotation.x = -Math.PI * 0.5;
  portB.position.set(0, L.midZoneY, -(L.rTank + 0.036 * S));
  animGroup.add(portB);

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.020 * S], [L.rNeck * 1.38, -0.020 * S], [L.rNeck * 1.42, 0.018 * S],
    [L.rNeck * 1.18, L.collarH], [0, L.collarH]
  ], 14));
  const neckCollar = markNamedPart(makeMesh('o2_neck_collar', neckCollarGeo, matMetal));
  neckCollar.position.set(0, L.tankTopY - 0.008 * S, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const regGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.125 * S, 0.135 * S, 0.018 * S, 2, L.smooth));
  const regBlock = markNamedPart(makeMesh('o2_regulator_block', regGeo, matMetal));
  regBlock.position.set(0, L.regY, 0);
  animGroup.add(regBlock);
  regGeo.dispose();

  const portA = markNamedPart(makeMesh('o2_port_a_flange', portFlangeGeo, matTrim));
  portA.rotation.z = Math.PI * 0.5;
  portA.position.set(-0.068 * S, L.regY, 0);
  animGroup.add(portA);
  portFlangeGeo.dispose();

  const gaugeDepth = 0.044 * S;
  const gaugeGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 0.88, 0], [L.rGauge, 0.010 * S],
    [L.rGauge, gaugeDepth - 0.006 * S], [L.rGauge * 0.92, gaugeDepth], [0, gaugeDepth]
  ], 18);
  gaugeGeo.rotateX(Math.PI * 0.5);
  const gaugeHousing = markNamedPart(makeMesh('o2_gauge_housing', gaugeGeo, matTrim));
  gaugeHousing.position.set(0, L.regY + 0.006 * S, 0.062 * S);
  animGroup.add(gaugeHousing);
  gaugeGeo.dispose();

  const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.92, 0.009 * S, 8, 18);
  const gaugeRim = makeMesh('o2_gauge_rim', gaugeRimGeo, matMetal);
  gaugeRim.position.set(0, L.regY + 0.006 * S, 0.062 * S + gaugeDepth - 0.002 * S);
  animGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_o2_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#141922';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.80, Math.PI * 0.78, Math.PI * 1.65); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.80, Math.PI * 1.65, Math.PI * 2.02); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.80, Math.PI * 2.02, Math.PI * 2.24); ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('O2 BAR', cx, cy + r * 0.52, w * 0.58);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.56, cy - r * 0.44); ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 12, 0, Math.PI * 2); ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  const dialDiameter = L.rGauge * 1.56;
  mountSurfaceDecal('o2_gauge_dial', gaugeHousing, matGaugeDecal, [dialDiameter, dialDiameter], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const stemGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.075 * S], [0, 0.075 * S]], 10);
  const valveStem = makeMesh('o2_valve_stem', stemGeo, matMetal);
  valveStem.position.set(0, L.regY + 0.056 * S, 0);
  animGroup.add(valveStem);
  stemGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.017 * S, 10, 20);
  valveRimGeo.rotateX(Math.PI * 0.5);
  valvePivot.add(markNamedPart(makeMesh('o2_valve_rim', valveRimGeo, matValve)));
  valveRimGeo.dispose();

  const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  const sp1 = makeMesh('o2_valve_spoke_1', spokeGeo, matValve);
  const sp2 = makeMesh('o2_valve_spoke_2', spokeGeo, matValve);
  sp2.rotation.y = Math.PI * 0.5;
  valvePivot.add(sp1, sp2);
  spokeGeo.dispose();

  const hubGeo = makeLatheProfile([[0, -0.018 * S], [0.032 * S, -0.018 * S], [0.032 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 8);
  valvePivot.add(makeMesh('o2_valve_hub', hubGeo, matMetal));
  hubGeo.dispose();

  if (hasRollCage) {
    const rCageX = L.rValve + 0.072 * S;
    const cageBotY = L.cylTopY + L.domeH * 0.56;
    const cageTopY = L.valveY + 0.048 * S;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.068 * S, 0.008 * S, 1, L.smooth));
    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const lug = makeMesh(`o2_cage_lug_${sideTag}`, lugGeo, matTrim);
      lug.position.set(sgn * (L.rTank * 0.80), cageBotY - 0.012 * S, 0);
      animGroup.add(lug);

      const archPts = [
        [sgn * (L.rTank * 0.80), cageBotY, 0.022 * S],
        [sgn * rCageX, L.regY + 0.02 * S, 0.048 * S],
        [sgn * rCageX, cageTopY, 0.022 * S],
        [sgn * rCageX, cageTopY, -0.056 * S],
        [sgn * (L.rTank * 0.78), cageBotY, -0.052 * S]
      ];
      const archGeo = makeTaperedTube(archPts, 0.017 * S, 16, 10, { capEnds: true });
      animGroup.add(markNamedPart(makeMesh(`o2_roll_cage_${sideTag}`, archGeo, matTrim)));
      archGeo.dispose();
    }
    lugGeo.dispose();

    const rearBridgePts = [
      [-rCageX, cageTopY, -0.056 * S],
      [-0.08 * S, cageTopY + 0.012 * S, -0.145 * S],
      [0.08 * S, cageTopY + 0.012 * S, -0.145 * S],
      [rCageX, cageTopY, -0.056 * S]
    ];
    const rearBridgeGeo = makeTaperedTube(rearBridgePts, 0.016 * S, 14, 10, { capEnds: true });
    animGroup.add(makeMesh('o2_roll_cage_rear_bar', rearBridgeGeo, matTrim));
    rearBridgeGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.028 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]], 10);
    const beaconBase = makeMesh('o2_beacon_base', beaconBaseGeo, matMetal);
    beaconBase.position.set(-0.085 * S, cageTopY + 0.008 * S, -0.142 * S);
    const beaconDome = makeMesh('o2_status_beacon', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.085 * S, cageTopY + 0.046 * S, -0.142 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();
  }

  if (hasManifoldHose) {
    const lowerPortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.056 * S, 0.009 * S, 1, L.smooth));
    const lowerPort = markNamedPart(makeMesh('o2_lower_check_valve', lowerPortGeo, matMetal));
    lowerPort.position.set(-(L.rTank + 0.014 * S), L.bandLowerY + 0.075 * S, 0.024 * S);
    animGroup.add(lowerPort);
    lowerPortGeo.dispose();

    const hosePts = [
      [-0.095 * S, L.regY, 0],
      [-(L.rTank + 0.058 * S), L.regY - 0.05 * S, 0.010 * S],
      [-(L.rTank + 0.072 * S), L.bandUpperY, 0.036 * S],
      [-(L.rTank + 0.064 * S), L.midZoneY, 0.042 * S],
      [-(L.rTank + 0.030 * S), L.bandLowerY + 0.075 * S, 0.026 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.016 * S, 20, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('o2_manifold_hose', hoseGeo, matRubber)));
    hoseGeo.dispose();

    const collarNutGeo = makeLatheProfile([[0, -0.016 * S], [0.024 * S, -0.016 * S], [0.024 * S, 0.016 * S], [0, 0.016 * S]], 8);
    const hoseNut = makeMesh('o2_hose_collar_nut', collarNutGeo, matMetal);
    hoseNut.position.set(-(L.rTank + 0.068 * S), L.bandUpperY, 0.036 * S);
    animGroup.add(hoseNut);
    collarNutGeo.dispose();
  }

  addSocket('port_a', animGroup, [-0.124 * S, L.regY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0, L.midZoneY, -(L.rTank + 0.092 * S)], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_o2_cylinder_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(basePlinth, {
    name: 'col_o2_base_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}