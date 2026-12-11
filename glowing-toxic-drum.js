// Asset: glowing_toxic_drum | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Persona: industrial_heavy_hazard

export const meta = {
  id: 'glowing_toxic_drum',
  name: 'Glowing Toxic Drum',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'hazard_prop', 'customizable_colorway'],
  sceneTags: ['toxic', 'drum', 'barrel', 'hazard', 'industrial', 'radioactive', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper drum cavity for toxic sludge VFX, bubbles, or hidden pickups',
    top_stack: 'Top center of the hinged drum lid for stacking small crates, lamps, or tools',
    pipe_port_1: 'Right-side manifold port for industrial hoses, vents, or leaking gas VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'bio_steel', 'corroded_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.16,
      step: 0.04
    },
    hasContainmentFrame: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Hazard Yellow Containment Drum',
      values: { colorway: 'hazard_yellow', accentColor: '', drumHeight: 0.94, hasContainmentFrame: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Bio-Steel Keg',
      values: { colorway: 'bio_steel', accentColor: '', drumHeight: 0.78, hasContainmentFrame: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Crimson Reactor Barrel',
      values: { colorway: 'corroded_crimson', accentColor: '', drumHeight: 1.16, hasContainmentFrame: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Radioactive Breach',
      values: { colorway: 'bio_steel', accentColor: '#39FF14', drumHeight: 0.98, hasContainmentFrame: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Uncaged Coolant Drum',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', drumHeight: 1.06, hasContainmentFrame: false, openAmount: 0.55, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'hazard_warning_barricade',
    'industrial_spill_pallet',
    'pressurized_gas_canister',
    'cracked_concrete_rubble'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'bio_steel', 'corroded_crimson'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.78, 1.16, 0.94);
  const hasContainmentFrame = options.hasContainmentFrame !== undefined ? Boolean(options.hasContainmentFrame) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, hasContainmentFrame, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hazard_yellow:    { body: '#D9A726', stripe: '#2B3038', iron: '#38404B', brass: '#D4A24C', rubber: '#262B31', glow: '#6BFF2B', valve: '#C93B4B' },
    bio_steel:        { body: '#4F6272', stripe: '#252D36', iron: '#323A44', brass: '#C7A052', rubber: '#22272D', glow: '#39FF14', valve: '#E07A2E' },
    corroded_crimson: { body: '#A8383B', stripe: '#2A2528', iron: '#3A363B', brass: '#D49A42', rubber: '#272326', glow: '#B8FF2C', valve: '#E6B84C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const drumH = drumHeight * S;
  const rDrum = 0.295 * S;
  const rBelly = rDrum * 1.028;
  const rRib = rDrum * 1.068;
  const rRim = rDrum * 1.045;
  const rInner = rDrum * 0.885;
  const baseLift = hasContainmentFrame ? 0.042 * S : 0.0;
  const interiorFloorY = baseLift + drumH * 0.64;
  const oozeY = baseLift + drumH * 0.87;
  const lidHingeY = baseLift + drumH;
  const lidHingeZ = -rRim;
  const lidThick = 0.038 * S;
  const rGauge = 0.068 * S;
  const rValve = 0.062 * S;
  const frameOuterR = rRib + 0.044 * S;
  const frameTopY = baseLift + drumH * 0.74;

  const L = strictLayout({
    S, drumH, rDrum, rBelly, rRib, rRim, rInner, baseLift,
    interiorFloorY, oozeY, lidHingeY, lidHingeZ, lidThick,
    rGauge, rValve, frameOuterR, frameTopY, hasContainmentFrame
  });

  const matDrum = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.46,
    metalness: 0.16,
    hdrMetalness: 0.35,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_drum_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_drum_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matValve = makeMat('mat_drum_valve', 'cloth_accent', {
    color: pal.valve,
    roughness: 0.40,
    metalness: 0.14
  });
  const matRubber = makeMat('mat_drum_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_drum_glass', 'glass_clear', {
    color: '#D4F8E8',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matToxicCore = makeMat('mat_toxic_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.48,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.48,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matToxicCore, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
    if (matByName.mat_drum_iron) matByName.mat_drum_iron.color.set(p.iron);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_valve) matByName.mat_drum_valve.color.set(p.valve);
    if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
    if (matByName.mat_toxic_core) {
      matByName.mat_toxic_core.color.set(gHex);
      setDayEmissive(matByName.mat_toxic_core, gHex, 0.48);
      setNightEmissive(matByName.mat_toxic_core, gHex, 1.55);
    }
  });

  // 1. Primary Hollow Double-Walled Industrial Drum Body
  const drumPts = [
    [0, 0],
    [L.rDrum * 0.94, 0],
    [L.rRim * 0.98, 0.012 * S],
    [L.rRim * 0.99, 0.044 * S],
    [L.rDrum, 0.058 * S],
    [L.rBelly, L.drumH * 0.28],
    [L.rRib, L.drumH * 0.315],
    [L.rRib, L.drumH * 0.355],
    [L.rBelly, L.drumH * 0.39],
    [L.rBelly * 1.005, L.drumH * 0.61],
    [L.rRib, L.drumH * 0.645],
    [L.rRib, L.drumH * 0.685],
    [L.rDrum, L.drumH * 0.72],
    [L.rDrum, L.drumH * 0.935],
    [L.rRim, L.drumH * 0.96],
    [L.rRim, L.drumH],
    [L.rInner, L.drumH],
    [L.rInner, L.drumH * 0.64],
    [0, L.drumH * 0.64]
  ];
  const drumGeo = makeLatheProfile(drumPts, 24, null, 34);
  const drumMesh = markNamedPart(makeMesh('toxic_drum_body', drumGeo, matDrum));
  drumMesh.position.set(0, L.baseLift, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Heavy dark-iron upper locking clamp band around top rim
  const clampGeo = makeLatheProfile([
    [L.rDrum * 0.99, -0.024 * S],
    [L.rRim * 1.032, -0.024 * S],
    [L.rRim * 1.044, -0.012 * S],
    [L.rRim * 1.044, 0.014 * S],
    [L.rRim * 1.028, 0.024 * S],
    [L.rDrum * 0.99, 0.024 * S]
  ], 24, null, 28);
  const clampBand = markNamedPart(makeMesh('drum_clamp_ring', clampGeo, matIron));
  clampBand.position.set(0, L.lidHingeY - 0.014 * S, 0);
  animGroup.add(clampBand);
  clampGeo.dispose();

  // Front clamp toggle latch assembly (+Z)
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.044 * S, 0.009 * S, 1, 2.5));
  const latchBase = markNamedPart(makeMesh('drum_front_latch_base', latchBaseGeo, matIron));
  latchBase.position.set(0, L.lidHingeY - 0.022 * S, L.rRim * 1.038);
  animGroup.add(latchBase);
  latchBaseGeo.dispose();

  const latchLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0.018 * S], [0.016 * S, 0.018 * S], [0.024 * S, -0.085 * S], [-0.024 * S, -0.085 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchLever = makeMesh('drum_latch_lever', latchLeverGeo, matBrass);
  latchLever.position.set(0, L.lidHingeY - 0.032 * S, L.rRim * 1.058);
  latchLever.rotation.x = openAmount > 0.05 ? -0.35 : 0.08;
  animGroup.add(latchLever);
  latchLeverGeo.dispose();

  const latchPinGeo = makeLatheProfile([[0, -0.048 * S], [0.011 * S, -0.048 * S], [0.011 * S, 0.048 * S], [0, 0.048 * S]], 10);
  const latchPin = makeMesh('drum_latch_pin', latchPinGeo, matBrass);
  latchPin.rotation.z = Math.PI * 0.5;
  latchPin.position.set(0, L.lidHingeY - 0.022 * S, L.rRim * 1.056);
  animGroup.add(latchPin);
  latchPinGeo.dispose();

  // Rear heavy hinge knuckle (-Z)
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.054 * S, 0.052 * S, 0.010 * S, 1, 2.6));
  const rearHinge = markNamedPart(makeMesh('drum_rear_hinge', hingeGeo, matIron));
  rearHinge.position.set(0, L.lidHingeY - 0.012 * S, -L.rRim * 1.015);
  animGroup.add(rearHinge);
  hingeGeo.dispose();

  // 2. Glowing Toxic Sludge Core, Bubbles & Rim Drips (under core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.oozeY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
  }));

  const poolGeo = makeLatheProfile([
    [0, -0.025 * S],
    [L.rInner * 0.99, -0.025 * S],
    [L.rInner * 0.99, 0.008 * S],
    [L.rInner * 0.72, 0.022 * S],
    [L.rInner * 0.34, 0.016 * S],
    [0, 0.028 * S]
  ], 20, null, 45);
  const poolMesh = markNamedPart(makeMesh('toxic_sludge_pool', poolGeo, matToxicCore, false));
  corePivot.add(poolMesh);
  poolGeo.dispose();

  const bubbleSpecs = [
    [0.085 * S, 0.026 * S, 0.065 * S, 0.052 * S, 11],
    [-0.095 * S, 0.022 * S, 0.032 * S, 0.044 * S, 23],
    [0.015 * S, 0.028 * S, -0.088 * S, 0.048 * S, 37],
    [-0.042 * S, 0.024 * S, 0.118 * S, 0.034 * S, 51]
  ];
  for (const [idx, [bx, by, bz, br, bSeed]] of bubbleSpecs.entries()) {
    const bGeo = makeSmoothBlob(br, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.4, scaleX: 1.05, scaleY: 0.84, scaleZ: 1.0, seed: bSeed });
    const bMesh = makeMesh(`toxic_bubble_${idx + 1}`, bGeo, matToxicCore, false);
    bMesh.position.set(bx, by, bz);
    corePivot.add(bMesh);
    bGeo.dispose();
  }

  // Asymmetric glowing ooze drips spilling over the front-right rim
  const drip1Pts = [
    [0.095 * S, L.lidHingeY - 0.025 * S, L.rInner * 0.92],
    [0.115 * S, L.lidHingeY + 0.010 * S, L.rRim * 0.98],
    [0.128 * S, L.lidHingeY - 0.055 * S, L.rRim * 1.032],
    [0.132 * S, L.lidHingeY - 0.145 * S, L.rDrum * 1.022],
    [0.126 * S, L.lidHingeY - 0.235 * S, L.rDrum * 1.018]
  ];
  const drip1Geo = makeTaperedTube(drip1Pts, [0.024 * S, 0.028 * S, 0.022 * S, 0.018 * S, 0.025 * S], 14, 8, { capEnds: true });
  const drip1 = markNamedPart(makeMesh('toxic_rim_drip_1', drip1Geo, matToxicCore, false));
  animGroup.add(drip1);
  drip1Geo.dispose();

  const drip2Pts = [
    [0.158 * S, L.lidHingeY - 0.020 * S, L.rInner * 0.84],
    [0.182 * S, L.lidHingeY + 0.006 * S, L.rRim * 0.89],
    [0.194 * S, L.lidHingeY - 0.062 * S, L.rRim * 0.94],
    [0.192 * S, L.lidHingeY - 0.128 * S, L.rDrum * 0.93]
  ];
  const drip2Geo = makeTaperedTube(drip2Pts, [0.018 * S, 0.020 * S, 0.016 * S, 0.021 * S], 10, 8, { capEnds: true });
  const drip2 = makeMesh('toxic_rim_drip_2', drip2Geo, matToxicCore, false);
  animGroup.add(drip2);
  drip2Geo.dispose();

  // 3. Left-Side Bolted Toxic Level Sight Glass (+X flank — glows even when lid is closed)
  const sightY = L.baseLift + L.drumH * 0.50;
  const sightFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.24 * S, 0.105 * S, 0.012 * S, 1, 2.5));
  const sightFrame = markNamedPart(makeMesh('drum_sight_frame', sightFrameGeo, matIron));
  sightFrame.position.set(L.rBelly - 0.006 * S, sightY, 0);
  animGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const sightCoreGeo = makeRoundedBox(0.022 * S, 0.175 * S, 0.056 * S, 0.008 * S, 1, 2.2);
  const sightCore = makeMesh('drum_sight_level_glow', sightCoreGeo, matToxicCore, false);
  sightCore.position.set(L.rBelly + 0.014 * S, sightY - 0.008 * S, 0);
  animGroup.add(sightCore);
  sightCoreGeo.dispose();

  const sightGlassGeo = makeRoundedBox(0.014 * S, 0.19 * S, 0.068 * S, 0.005 * S, 1, 2.2);
  const sightGlass = makeMesh('drum_sight_glass', sightGlassGeo, matGlass, false);
  sightGlass.position.set(L.rBelly + 0.024 * S, sightY, 0);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [rIdx, [ry, rz]] of [[0.095, 0.036], [0.095, -0.036], [-0.095, 0.036], [-0.095, -0.036]].entries()) {
    const rv = makeMesh(`sight_rivet_${rIdx + 1}`, rivetGeo, matBrass);
    rv.position.set(L.rBelly + 0.021 * S, sightY + ry * S, rz * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 4. Front Hazard Stencil & Rear Inspection Placard Decals
  const matHazardDecal = makeCanvasDecal('mat_drum_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i + 18 - 28, 28);
      ctx2d.lineTo(i - 28, 28);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(i, h - 28);
      ctx2d.lineTo(i + 18, h - 28);
      ctx2d.lineTo(i + 18 - 28, h);
      ctx2d.lineTo(i - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    const cx = w * 0.5;
    const cy = h * 0.44;
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E232A';
    for (let k = 0; k < 3; k++) {
      const a0 = -Math.PI * 0.5 + k * ((Math.PI * 2) / 3);
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, 40, a0 - 0.44, a0 + 0.44);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOXIC // CLASS-6', cx, h * 0.80, w - 28);
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('drum_front_hazard_stencil', drumMesh, matHazardDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_drum_rear_placard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HAZMAT-09', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    for (let x = 32; x < w - 32; x += 14) {
      ctx2d.fillRect(x, h * 0.58, (x % 28 === 0 ? 8 : 4), 28);
    }
  }, { width: 256, height: 128, roughness: 0.50, metalness: 0.15 });

  mountSurfaceDecal('drum_rear_placard', drumMesh, matRearDecal, [0.20 * S, 0.10 * S], {
    face: '-z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Hinged Containment Lid (Zeroed Rest Pose: lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rInner * 0.96, -0.012 * S],
    [L.rInner * 0.96, 0],
    [L.rRim * 1.01, 0],
    [L.rRim * 1.01, L.lidThick],
    [L.rRim * 0.88, L.lidThick],
    [L.rRim * 0.85, L.lidThick * 0.55],
    [L.rRim * 0.42, L.lidThick * 0.65],
    [0, L.lidThick * 0.72]
  ], 24, null, 32);
  const lidMesh = markNamedPart(makeMesh('drum_hinged_lid', lidGeo, matDrum));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Main 2-inch brass bung cap + smaller vent bung cap on lid (asymmetric top-down detail)
  const mainBungGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.024 * S], [0.048 * S, 0.032 * S], [0, 0.032 * S]
  ], 14, null, 30);
  const mainBung = markNamedPart(makeMesh('lid_main_bung', mainBungGeo, matBrass));
  mainBung.position.set(-0.11 * S, L.lidThick * 0.58, L.rRim + 0.095 * S);
  lidOffset.add(mainBung);
  mainBungGeo.dispose();

  const bungBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const bungBar = makeMesh('lid_main_bung_bar', bungBarGeo, matIron);
  bungBar.position.set(-0.11 * S, L.lidThick * 0.58 + 0.034 * S, L.rRim + 0.095 * S);
  lidOffset.add(bungBar);
  bungBarGeo.dispose();

  const ventBungGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.022 * S], [0.028 * S, 0.028 * S], [0, 0.028 * S]
  ], 12, null, 30);
  const ventBung = makeMesh('lid_vent_bung', ventBungGeo, matIron);
  ventBung.position.set(0.125 * S, L.lidThick * 0.58, L.rRim - 0.085 * S);
  lidOffset.add(ventBung);
  ventBungGeo.dispose();

  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  const lidHandle = makeMesh('lid_front_pull_handle', lidHandleGeo, matIron);
  lidHandle.position.set(0, L.lidThick + 0.008 * S, L.rRim * 1.76);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // 6. Optional Heavy Containment Frame, Spill Plinth & Pressure Gauge Manifold (structure knob)
  if (L.hasContainmentFrame) {
    // Low-profile beveled spill-containment plinth seated flush at y = 0
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.frameOuterR * 1.03, 0],
      [L.frameOuterR * 1.05, 0.016 * S],
      [L.frameOuterR * 1.01, L.baseLift + 0.024 * S],
      [L.rRim * 1.01, L.baseLift + 0.024 * S],
      [L.rRim * 1.01, L.baseLift],
      [0, L.baseLift]
    ], 8, null, 25);
    const plinth = markNamedPart(makeMesh('drum_spill_plinth', plinthGeo, matRubber));
    animGroup.add(plinth);
    plinthGeo.dispose();

    // Mid-height protective bumper ring (strictly below lidHingeY so lid clears 100%)
    const ringGeo = new THREE.TorusGeometry(L.frameOuterR, 0.017 * S, 8, 24);
    const bumperRing = markNamedPart(makeMesh('frame_bumper_ring', ringGeo, matIron));
    bumperRing.rotation.x = Math.PI * 0.5;
    bumperRing.position.set(0, L.frameTopY, 0);
    animGroup.add(bumperRing);
    ringGeo.dispose();

    // 4 protective vertical guard struts at ±45° / ±135°
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.4));
    for (const [sIdx, deg] of [45, 135, 225, 315].entries()) {
      const rad = (deg * Math.PI) / 180;
      const sx = Math.cos(rad) * L.frameOuterR;
      const sz = Math.sin(rad) * L.frameOuterR;
      makeStrutBetween(
        `frame_guard_post_${sIdx + 1}`,
        [sx, L.baseLift + 0.012 * S, sz],
        [sx, L.frameTopY, sz],
        0.016 * S,
        matIron,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
      const pad = makeMesh(`frame_corner_bumper_${sIdx + 1}`, padGeo, matRubber);
      pad.position.set(sx, L.frameTopY, sz);
      pad.rotation.y = -rad;
      animGroup.add(pad);
    }
    padGeo.dispose();

    // Right-side (-X) asymmetric pressure gauge manifold & red handwheel valve
    const manifoldY = L.baseLift + L.drumH * 0.62;
    const pipePts = [
      [-L.rDrum * 0.94, manifoldY, 0],
      [-L.rDrum - 0.055 * S, manifoldY, 0],
      [-L.rDrum - 0.088 * S, manifoldY + 0.042 * S, 0.025 * S],
      [-L.rDrum - 0.088 * S, manifoldY + 0.115 * S, 0.032 * S]
    ];
    const pipeGeo = makeTaperedTube(pipePts, [0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S], 12, 8, { capEnds: true });
    const pipeMesh = markNamedPart(makeMesh('manifold_feed_pipe', pipeGeo, matIron));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    // Round brass pressure gauge facing +Z (front)
    const gaugePos = [-L.rDrum - 0.088 * S, manifoldY + 0.145 * S, 0.032 * S];
    const gaugeGeo = makeLatheProfile([
      [0, -0.024 * S],
      [L.rGauge * 0.92, -0.024 * S],
      [L.rGauge, -0.014 * S],
      [L.rGauge, 0.018 * S],
      [L.rGauge * 0.88, 0.024 * S],
      [0, 0.024 * S]
    ], 18, null, 30);
    const gaugeMesh = markNamedPart(makeMesh('manifold_pressure_gauge', gaugeGeo, matBrass));
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.36, Math.PI * 0.78, Math.PI * 1.48);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.36, Math.PI * 1.48, Math.PI * 2.18);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1E232A';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.27, cy - h * 0.16);
      ctx2d.stroke();
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#1E232A';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + h * 0.24, w * 0.55);
    }, {
      width: 128,
      height: 128,
      clipCircle: true,
      roughness: 0.22,
      metalness: 0.08,
      dayEmissive: '#000000',
      dayEmissiveIntensity: 0.0,
      nightEmissive: '#B8FF9E',
      nightEmissiveIntensity: 0.65
    });

    const dialDia = L.rGauge * 1.62;
    mountSurfaceDecal('pressure_gauge_face', gaugeMesh, matGaugeDial, [dialDia, dialDia], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Chunky side handwheel shutoff valve
    const valveX = -L.rDrum - 0.082 * S;
    const valveY = manifoldY - 0.032 * S;
    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.011 * S, 8, 16);
    const valveWheel = markNamedPart(makeMesh('manifold_valve_wheel', valveRimGeo, matValve));
    valveWheel.rotation.y = Math.PI * 0.5;
    valveWheel.position.set(valveX, valveY, 0);
    animGroup.add(valveWheel);
    valveRimGeo.dispose();

    const valveStem = makeStrutBetween(
      'manifold_valve_stem',
      [-L.rDrum - 0.048 * S, manifoldY, 0],
      [valveX, valveY, 0],
      0.012 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    valveStem.castShadow = true;

    for (let sp = 0; sp < 3; sp++) {
      const a = (sp * Math.PI * 2) / 3;
      makeStrutBetween(
        `manifold_valve_spoke_${sp + 1}`,
        [valveX, valveY, 0],
        [valveX, valveY + Math.cos(a) * L.rValve, Math.sin(a) * L.rValve],
        0.007 * S,
        matValve,
        { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.oozeY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port_1', animGroup, [-L.rDrum - 0.02 * S, L.baseLift + L.drumH * 0.62, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_toxic_drum_body',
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