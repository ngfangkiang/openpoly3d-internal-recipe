// Asset: thumper_vibration_pole | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Ground-staked seismic thumper vibration pole with reciprocating piston head, arming lever, and pulse core.
// 3-tier industrial vinyl silhouette with 4-view detailing, day/night emissives, and zeroed kinematic pivots.

export const meta = {
  id: 'thumper_vibration_pole',
  name: 'Thumper Vibration Pole',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_trigger', 'seismic_emitter', 'customizable_colorway'],
  sceneTags: ['thumper', 'seismic', 'vibration', 'pole', 'desert', 'trigger', 'scifi', 'device'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of reciprocating thumper anvil cap for beacon or status markers',
    interior_socket: 'Central seismic resonator core bay for power cell or pulse VFX',
    slot_1: 'Ground baseplate collar anchor for shockwave VFX or auxiliary sensor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'desert_brass',
      options: ['desert_brass', 'industrial_hazard', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasStabilizerCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    strikeDepth: {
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
      label: 'Desert Brass Thumper',
      values: { colorway: 'desert_brass', accentColor: '', poleHeight: 1.28, hasStabilizerCage: true, strikeDepth: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Stake',
      values: { colorway: 'tactical_slate', accentColor: '', poleHeight: 0.95, hasStabilizerCage: false, strikeDepth: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Seismic Driver',
      values: { colorway: 'industrial_hazard', accentColor: '', poleHeight: 1.65, hasStabilizerCage: true, strikeDepth: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Pulse',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', poleHeight: 1.35, hasStabilizerCage: true, strikeDepth: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Nomad Spike',
      values: { colorway: 'desert_brass', accentColor: '#FF9E2C', poleHeight: 1.45, hasStabilizerCage: false, strikeDepth: 0.5, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'seismic_ground_sensor',
    'desert_beacon_tripod',
    'portable_power_cell',
    'sand_anchor_winch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['desert_brass', 'industrial_hazard', 'tactical_slate'], 'desert_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 0.95, 1.65, 1.28);
  const hasStabilizerCage = options.hasStabilizerCage !== undefined ? Boolean(options.hasStabilizerCage) : true;
  const strikeDepth = clamp(options.strikeDepth, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasStabilizerCage, strikeDepth, nightMode, scale: scaleVal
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
    desert_brass:      { body: '#C79B63', trim: '#5B4636', steel: '#464E58', brass: '#D4A24C', rubber: '#2F333A', grip: '#C93B4B', core: '#FF9E2C' },
    industrial_hazard: { body: '#E0A82E', trim: '#343A42', steel: '#3C434D', brass: '#B8C4D0', rubber: '#272B31', grip: '#D94336', core: '#FF6B2C' },
    tactical_slate:    { body: '#525E6C', trim: '#2E353E', steel: '#7D8A99', brass: '#C49A52', rubber: '#252930', grip: '#2F6FD6', core: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.desert_brass;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = poleHeight * S;
  const rBase = 0.195 * S;
  const baseH = 0.115 * S;
  const lowerShaftY0 = baseH * 0.78;
  const lowerShaftY1 = totalH * 0.44;
  const rShaft = 0.078 * S;
  const coreY0 = lowerShaftY1;
  const coreY1 = totalH * 0.68;
  const coreCenterY = (coreY0 + coreY1) * 0.5;
  const rCore = 0.044 * S;
  const rGlass = 0.068 * S;
  const upperCollarY0 = coreY1;
  const upperCollarY1 = totalH * 0.78;
  const rRod = 0.036 * S;
  const strokeLen = Math.max(0.11 * S, totalH * 0.13);
  const plungerBaseY = totalH * 0.85;
  const plungerCapH = totalH - plungerBaseY;
  const rPlunger = 0.118 * S;
  const leverY = lowerShaftY0 + (lowerShaftY1 - lowerShaftY0) * 0.62;
  const rFootSpan = 0.30 * S;

  const L = strictLayout({
    S, totalH, rBase, baseH, lowerShaftY0, lowerShaftY1, rShaft,
    coreY0, coreY1, coreCenterY, rCore, rGlass,
    upperCollarY0, upperCollarY1, rRod, strokeLen,
    plungerBaseY, plungerCapH, rPlunger, leverY, rFootSpan
  });

  const matBody = makeMat('mat_thumper_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.46,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_thumper_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.58,
    metalness: 0.18,
    microTexture: true,
    microKind: 'metal'
  });
  const matSteel = makeMat('mat_thumper_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_thumper_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matChrome = makeMat('mat_thumper_chrome', 'metal_hardware', {
    color: '#D8E2EC',
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_thumper_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_thumper_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_thumper_glass', 'glass_clear', {
    color: '#9ADBF5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCore = makeMat('mat_thumper_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.desert_brass;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_thumper_body) matByName.mat_thumper_body.color.set(p.body);
    if (matByName.mat_thumper_trim) matByName.mat_thumper_trim.color.set(p.trim);
    if (matByName.mat_thumper_steel) matByName.mat_thumper_steel.color.set(p.steel);
    if (matByName.mat_thumper_brass) matByName.mat_thumper_brass.color.set(p.brass);
    if (matByName.mat_thumper_rubber) matByName.mat_thumper_rubber.color.set(p.rubber);
    if (matByName.mat_thumper_grip) matByName.mat_thumper_grip.color.set(p.grip);
    if (matByName.mat_thumper_core) {
      matByName.mat_thumper_core.color.set(cHex);
      setDayEmissive(matByName.mat_thumper_core, cHex, 0.22);
      setNightEmissive(matByName.mat_thumper_core, cHex, 1.45);
    }
  });

  // 1. Primary Seismic Ground Baseplate & Shock-Pad Collar
  const segRadial = lodSeg(18, 12);
  const basePlateGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, 0.022 * S],
    [L.rBase * 0.92, 0.036 * S],
    [L.rBase * 0.86, 0.064 * S],
    [L.rBase * 0.64, L.baseH * 0.88],
    [L.rBase * 0.56, L.baseH],
    [0, L.baseH]
  ], segRadial, null, 34);
  const basePlate = markNamedPart(makeMesh('thumper_base_plate', basePlateGeo, matSteel));
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const shockRingGeo = makeLatheProfile([
    [0, 0.026 * S],
    [L.rBase * 0.97, 0.026 * S],
    [L.rBase * 1.01, 0.044 * S],
    [L.rBase * 0.95, 0.062 * S],
    [0, 0.062 * S]
  ], segRadial, null, 38);
  const shockRing = makeMesh('thumper_base_shock_ring', shockRingGeo, matRubber);
  animGroup.add(shockRing);
  shockRingGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.014 * S, 0.015 * S, 0.022 * S, 6)));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`thumper_base_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * L.rBase * 0.72, L.baseH * 0.72, Math.sin(ang) * L.rBase * 0.72);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Lower Armored Drive Shaft & Acoustic Cooling Fins
  const lowerShaftGeo = makeLatheProfile([
    [0, L.lowerShaftY0],
    [L.rShaft * 1.18, L.lowerShaftY0],
    [L.rShaft * 1.14, L.lowerShaftY0 + 0.045 * S],
    [L.rShaft, L.lowerShaftY0 + 0.075 * S],
    [L.rShaft * 0.96, L.lowerShaftY1 - 0.03 * S],
    [L.rShaft * 1.18, L.lowerShaftY1 - 0.01 * S],
    [L.rShaft * 1.18, L.lowerShaftY1 + 0.015 * S],
    [0, L.lowerShaftY1 + 0.015 * S]
  ], segRadial, null, 34);
  const lowerShaft = markNamedPart(makeMesh('thumper_lower_shaft', lowerShaftGeo, matBody));
  animGroup.add(lowerShaft);
  lowerShaftGeo.dispose();

  const finGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rShaft * 1.24, -0.010 * S],
    [L.rShaft * 1.28, 0],
    [L.rShaft * 1.24, 0.010 * S],
    [0, 0.012 * S]
  ], segRadial, null, 36);
  const finSpan = (L.lowerShaftY1 - L.lowerShaftY0) * 0.56;
  for (let i = 0; i < 3; i++) {
    const fy = L.lowerShaftY0 + 0.08 * S + (i / 2) * finSpan;
    const fin = makeMesh(`thumper_cooling_fin_${i + 1}`, finGeo, matTrim);
    fin.position.set(0, fy, 0);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 3. Front Telemetry Control Housing (+Z) & Circular Seismic Dial Decal
  const panelW = 0.125 * S;
  const panelH = 0.145 * S;
  const panelD = 0.056 * S;
  const telemetryGeo = makeRecessedPanel(panelW, panelH, panelD, 0.016 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const telemetryBox = markNamedPart(makeMesh('thumper_telemetry_box', telemetryGeo, matTrim));
  telemetryBox.position.set(0, L.leverY, L.rShaft + panelD * 0.34);
  animGroup.add(telemetryBox);
  telemetryGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.046 * S, 0.012 * S],
    [0.038 * S, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(16, 12), null, 36);
  const dialBezel = makeMesh('thumper_dial_bezel', bezelGeo, matBrass);
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(0, L.leverY + 0.012 * S, L.rShaft + panelD * 0.66);
  animGroup.add(dialBezel);
  bezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_thumper_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#141B24';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let t = 0; t < 12; t++) {
      const a = (t / 12) * Math.PI * 2;
      ctx2d.strokeStyle = t % 3 === 0 ? '#FF9E2C' : '#7E91A8';
      ctx2d.lineWidth = t % 3 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.58, cy + r * 0.14);
    ctx2d.lineTo(cx - r * 0.28, cy + r * 0.14);
    ctx2d.lineTo(cx - r * 0.12, cy - r * 0.34);
    ctx2d.lineTo(cx + r * 0.08, cy + r * 0.36);
    ctx2d.lineTo(cx + r * 0.24, cy - r * 0.18);
    ctx2d.lineTo(cx + r * 0.58, cy + r * 0.14);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HZ-09', cx, cy + r * 0.62, w * 0.62);
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.22,
    metalness: 0.10,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.16,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('thumper_dial_face', telemetryBox, matDialDecal, [0.072 * S, 0.072 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.017 * S,
    parent: animGroup
  });

  // 4. Rear Battery Cell Pack (-Z, Back-3/4 Polish) & Stencil Decal
  const packW = 0.118 * S;
  const packH = 0.175 * S;
  const packD = 0.068 * S;
  const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.014 * S, 2, 2.35));
  const batteryPack = markNamedPart(makeMesh('thumper_rear_battery', batteryGeo, matTrim));
  batteryPack.position.set(0, L.leverY - 0.01 * S, -(L.rShaft + packD * 0.36));
  animGroup.add(batteryPack);
  batteryGeo.dispose();

  const matRearStencil = makeCanvasDecal('mat_thumper_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0A82E';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx - 18, 34);
      ctx2d.lineTo(sx - 36, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 42, w - 16, h - 50);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THUMP-09', w * 0.5, 102, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SEISMIC UNIT', w * 0.5, 146, w - 32);
  }, { width: 256, height: 192, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('thumper_rear_plate', batteryPack, matRearStencil, [packW * 0.78, packH * 0.62], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Asymmetric Side Conduit (+X) & Carry Loop (+X)
  const conduitGeo = makeTaperedTube([
    [packW * 0.42, L.leverY - 0.05 * S, -(L.rShaft + packD * 0.25)],
    [L.rShaft + 0.048 * S, L.leverY + 0.01 * S, -0.02 * S],
    [L.rShaft + 0.052 * S, L.coreY0 + 0.03 * S, 0.015 * S],
    [L.rShaft * 0.75, L.coreY0 + 0.05 * S, 0.01 * S]
  ], 0.014 * S, 14, 8);
  const sideConduit = makeMesh('thumper_power_conduit', conduitGeo, matRubber);
  animGroup.add(sideConduit);
  conduitGeo.dispose();

  const handleGeo = makeTaperedTube([
    [L.rShaft * 0.85, L.lowerShaftY0 + 0.08 * S, 0],
    [L.rShaft + 0.068 * S, L.lowerShaftY0 + 0.10 * S, 0],
    [L.rShaft + 0.068 * S, L.lowerShaftY0 + 0.22 * S, 0],
    [L.rShaft * 0.85, L.lowerShaftY0 + 0.24 * S, 0]
  ], 0.013 * S, 14, 8);
  const carryHandle = makeMesh('thumper_carry_handle', handleGeo, matBrass);
  animGroup.add(carryHandle);
  handleGeo.dispose();

  // 6. Articulated Manual Arming Lever (-X, Hinge Mechanism Pivot)
  const leverHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.058 * S, 0.058 * S, 0.010 * S, 1, 2.5));
  const leverHub = makeMesh('thumper_lever_hub', leverHubGeo, matSteel);
  leverHub.position.set(-(L.rShaft + 0.014 * S), L.leverY, 0);
  animGroup.add(leverHub);
  leverHubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.rShaft + 0.032 * S), L.leverY, 0], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 10] },
    defaultOpenRatio: strikeDepth
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_arm_offset', { rot: [-strikeDepth * 0.78, 0, 0] });

  const leverRod = makeStrutBetween('thumper_lever_arm', [0, 0, 0], [-0.022 * S, 0.125 * S, 0.035 * S], [0.011 * S, 0.009 * S], matChrome, {
    embedA: 0.01 * S,
    embedB: 0.01 * S,
    radialSeg: 8,
    parent: leverOffset
  });
  markNamedPart(leverRod);

  const leverKnobGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.022 * S, -0.024 * S],
    [0.026 * S, 0],
    [0.022 * S, 0.024 * S],
    [0, 0.028 * S]
  ], 12, null, 34);
  const leverKnob = makeMesh('thumper_lever_knob', leverKnobGeo, matGrip);
  leverKnob.rotation.z = Math.PI * 0.5;
  leverKnob.position.set(-0.026 * S, 0.132 * S, 0.038 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 7. Central Seismic Resonator Core (`core_pivot`) & Containment Cage
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.5 }
  }));

  const coreCrystalH = (L.coreY1 - L.coreY0) * 0.72;
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  coreGeo.scale(0.85, coreCrystalH / (L.rCore * 2), 0.85);
  const coreMesh = markNamedPart(makeMesh('thumper_pulse_core', coreGeo, matCore, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.04, 0.009 * S, 8, 16);
  const coreBand = makeMesh('thumper_core_coil', coreBandGeo, matBrass);
  coreBand.rotation.x = Math.PI * 0.5;
  corePivot.add(coreBand);
  coreBandGeo.dispose();

  const glassGeo = new THREE.CylinderGeometry(L.rGlass, L.rGlass, L.coreY1 - L.coreY0 + 0.016 * S, segRadial, 1, true);
  const glassMesh = makeMesh('thumper_core_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.coreCenterY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rx = Math.cos(ang) * (L.rGlass + 0.016 * S);
    const rz = Math.sin(ang) * (L.rGlass + 0.016 * S);
    makeStrutBetween(
      `thumper_cage_bar_${i + 1}`,
      [rx, L.coreY0 - 0.012 * S, rz],
      [rx, L.coreY1 + 0.018 * S, rz],
      0.010 * S,
      matSteel,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 8. Upper Guide Collar & Hydraulic Bushing
  const upperCollarGeo = makeLatheProfile([
    [0, L.upperCollarY0 - 0.012 * S],
    [L.rShaft * 1.18, L.upperCollarY0 - 0.012 * S],
    [L.rShaft * 1.20, L.upperCollarY0 + 0.025 * S],
    [L.rShaft * 1.02, L.upperCollarY1 - 0.018 * S],
    [L.rShaft * 0.90, L.upperCollarY1],
    [L.rRod * 1.38, L.upperCollarY1 + 0.018 * S],
    [0, L.upperCollarY1 + 0.018 * S]
  ], segRadial, null, 34);
  const upperCollar = markNamedPart(makeMesh('thumper_upper_collar', upperCollarGeo, matBody));
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  const bushingGeo = makeLatheProfile([
    [0, L.upperCollarY1 + 0.01 * S],
    [L.rRod * 1.44, L.upperCollarY1 + 0.01 * S],
    [L.rRod * 1.34, L.upperCollarY1 + 0.042 * S],
    [0, L.upperCollarY1 + 0.042 * S]
  ], segRadial, null, 36);
  const bushing = makeMesh('thumper_piston_bushing', bushingGeo, matBrass);
  animGroup.add(bushing);
  bushingGeo.dispose();

  // 9. Reciprocating Thumper Plunger & Dome Anvil (`plunger_pivot`, Prismatic Slide)
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.plungerBaseY, 0], {
    role: 'piston_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.strokeLen, 0] },
    slideAxis: [0, 1, 0],
    defaultOpenRatio: strikeDepth
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', {
    pos: [0, -strikeDepth * L.strokeLen, 0]
  });

  const rodLen = (L.plungerBaseY - L.upperCollarY0) + 0.04 * S;
  const rodGeo = makeLatheProfile([
    [0, -rodLen],
    [L.rRod, -rodLen],
    [L.rRod, 0.025 * S],
    [0, 0.025 * S]
  ], lodSeg(14, 10), null, 38);
  const pistonRod = markNamedPart(makeMesh('thumper_piston_rod', rodGeo, matChrome));
  plungerOffset.add(pistonRod);
  rodGeo.dispose();

  const anvilGeo = makeLatheProfile([
    [0, 0],
    [L.rPlunger * 0.72, 0],
    [L.rPlunger * 0.96, L.plungerCapH * 0.22],
    [L.rPlunger, L.plungerCapH * 0.56],
    [L.rPlunger * 0.86, L.plungerCapH * 0.84],
    [L.rPlunger * 0.54, L.plungerCapH * 0.97],
    [0, L.plungerCapH]
  ], segRadial, null, 32);
  const anvilCap = markNamedPart(makeMesh('thumper_anvil_cap', anvilGeo, matBody));
  plungerOffset.add(anvilCap);
  anvilGeo.dispose();

  const anvilCollarGeo = makeLatheProfile([
    [0, L.plungerCapH * 0.16],
    [L.rPlunger * 1.04, L.plungerCapH * 0.18],
    [L.rPlunger * 1.06, L.plungerCapH * 0.34],
    [L.rPlunger * 1.02, L.plungerCapH * 0.44],
    [0, L.plungerCapH * 0.44]
  ], segRadial, null, 34);
  const anvilCollar = makeMesh('thumper_anvil_collar', anvilCollarGeo, matBrass);
  plungerOffset.add(anvilCollar);
  anvilCollarGeo.dispose();

  // Top-down visible diffuser ring + beacon LED
  const diffuserGeo = new THREE.TorusGeometry(L.rPlunger * 0.58, 0.012 * S, 8, 18);
  const diffuser = makeMesh('thumper_top_diffuser', diffuserGeo, matSteel);
  diffuser.rotation.x = Math.PI * 0.5;
  diffuser.position.set(0, L.plungerCapH * 0.91, 0);
  plungerOffset.add(diffuser);
  diffuserGeo.dispose();

  const beaconGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.024 * S, 0.022 * S],
    [0.012 * S, 0.032 * S],
    [0, 0.035 * S]
  ], 12, null, 36);
  const topBeacon = makeMesh('thumper_top_beacon', beaconGeo, matCore, false);
  topBeacon.position.set(0, L.plungerCapH * 0.95, 0);
  plungerOffset.add(topBeacon);
  beaconGeo.dispose();

  const ribShape = [
    [L.rPlunger * 0.44, L.plungerCapH * 0.88],
    [L.rPlunger * 1.05, L.plungerCapH * 0.56],
    [L.rPlunger * 1.04, L.plungerCapH * 0.16],
    [L.rPlunger * 0.68, L.plungerCapH * 0.06],
    [L.rPlunger * 0.44, L.plungerCapH * 0.55]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribShape, 0.024 * S, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 1
  }));
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`thumper_cap_rib_${i + 1}`, ribGeo, matTrim);
    rib.rotation.y = (i / 3) * Math.PI * 2 + Math.PI / 6;
    plungerOffset.add(rib);
  }
  ribGeo.dispose();

  // 10. Optional Structural Stabilizer Outriggers & Upper Bumper Hoops
  if (hasStabilizerCage) {
    const finLegShape = [
      [L.rBase * 0.52, L.lowerShaftY0 + 0.12 * S],
      [L.rFootSpan, 0.032 * S],
      [L.rFootSpan, 0.0],
      [L.rBase * 0.84, 0.0],
      [L.rBase * 0.46, L.lowerShaftY0 + 0.02 * S]
    ];
    const legGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finLegShape, 0.034 * S, 0.006 * S, {
      axis: 'z',
      cornerRadius: 0.008 * S,
      bevelSegments: 1
    }));
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.072 * S, 0.008 * S, 1, 2.5));

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
      const legMesh = markNamedPart(makeMesh(`thumper_stabilizer_leg_${i + 1}`, legGeo, matSteel));
      legMesh.rotation.y = ang;
      animGroup.add(legMesh);

      const footPad = makeMesh(`thumper_stabilizer_pad_${i + 1}`, padGeo, matRubber);
      footPad.position.set(Math.cos(-ang) * (L.rFootSpan - 0.022 * S), 0.013 * S, Math.sin(-ang) * (L.rFootSpan - 0.022 * S));
      footPad.rotation.y = ang;
      animGroup.add(footPad);

      const hoopGeo = makeTaperedTube([
        [Math.cos(-ang) * (L.rShaft * 0.95), L.coreY0 - 0.005 * S, Math.sin(-ang) * (L.rShaft * 0.95)],
        [Math.cos(-ang) * (L.rShaft * 1.56), L.coreY0 + 0.035 * S, Math.sin(-ang) * (L.rShaft * 1.56)],
        [Math.cos(-ang) * (L.rShaft * 1.56), L.coreY1 - 0.025 * S, Math.sin(-ang) * (L.rShaft * 1.56)],
        [Math.cos(-ang) * (L.rShaft * 0.95), L.coreY1 + 0.010 * S, Math.sin(-ang) * (L.rShaft * 0.95)]
      ], 0.012 * S, 14, 8);
      const hoop = makeMesh(`thumper_guard_hoop_${i + 1}`, hoopGeo, matBrass);
      animGroup.add(hoop);
      hoopGeo.dispose();
    }
    legGeo.dispose();
    padGeo.dispose();
  }

  // 11. Sockets & Analytical Colliders
  addSocket('top_stack', plungerOffset, [0, L.plungerCapH + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([basePlate, lowerShaft, upperCollar], {
    name: 'col_thumper_body',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plungerOffset, {
    name: 'col_thumper_plunger',
    type: 'box',
    parentNode: plungerOffset,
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