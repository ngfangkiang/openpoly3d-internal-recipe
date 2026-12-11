// Asset: tactical_fuel_drum | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_fuel_drum',
  name: 'Tactical Fuel Drum',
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
  affordances: ['placeable_floor', 'destructible_hazard', 'openable_container', 'customizable_colorway'],
  sceneTags: ['tactical', 'fuel', 'drum', 'barrel', 'industrial', 'hazard', 'military', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top filler neck for fuel siphon hose or status VFX',
    top_stack: 'Top center of closed armored hatch for stacking small crates or tools',
    slot_1: 'Front brass fuel spigot port for hose coupling or leak VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_crimson',
      options: ['hazard_crimson', 'olive_tactical', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.16,
      step: 0.04
    },
    hasRollCage: {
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
      label: 'Crimson Armored Fuel Drum',
      values: { colorway: 'hazard_crimson', accentColor: '', drumHeight: 0.92, hasRollCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Olive Field Drum',
      values: { colorway: 'olive_tactical', accentColor: '', drumHeight: 0.72, hasRollCage: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Fuel Tank',
      values: { colorway: 'industrial_amber', accentColor: '', drumHeight: 1.16, hasRollCage: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pressurized Drum',
      values: { colorway: 'hazard_crimson', accentColor: '#FF9E2C', drumHeight: 0.96, hasRollCage: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Uncaged Military Drum',
      values: { colorway: 'olive_tactical', accentColor: '#00E5FF', drumHeight: 1.08, hasRollCage: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'explosive_jerrycan_cluster',
    'portable_fuel_pump_station',
    'reinforced_ammo_crate',
    'hazard_barricade_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_crimson', 'olive_tactical', 'industrial_amber'], 'hazard_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.72, 1.16, 0.92);
  const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, hasRollCage, openAmount, nightMode, scale: scaleVal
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
    hazard_crimson:   { body: '#B8333E', frame: '#323842', steel: '#AEB9C6', brass: '#D4A24C', rubber: '#262A30', glow: '#FF9E2C', stripe: '#F0B429' },
    olive_tactical:   { body: '#4D6644', frame: '#2E342E', steel: '#9AA59E', brass: '#C89B48', rubber: '#242825', glow: '#00E5FF', stripe: '#E6C25A' },
    industrial_amber: { body: '#CC7E24', frame: '#353A44', steel: '#B8C4D0', brass: '#D9A74A', rubber: '#282C33', glow: '#FF3B6B', stripe: '#22262C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const skidH = hasRollCage ? 0.044 * S : 0.022 * S;
  const baseY = skidH - 0.006 * S;
  const drumH = drumHeight * S;
  const rDrum = 0.295 * S;
  const rRib = rDrum + 0.018 * S;
  const rChime = rDrum + 0.013 * S;
  const rimH = 0.032 * S;
  const topRimY = baseY + drumH;
  const topDeckY = topRimY - rimH;
  const rHatch = 0.108 * S;
  const hatchZ = -0.018 * S;
  const hatchCollarH = 0.036 * S;
  const rGauge = 0.048 * S;
  const rSight = 0.016 * S;
  const rCage = 0.016 * S;
  const manifoldY = baseY + drumH * 0.75;
  const L = strictLayout({
    S, skidH, baseY, drumH, rDrum, rRib, rChime, rimH, topRimY, topDeckY,
    rHatch, hatchZ, hatchCollarH, rGauge, rSight, rCage, manifoldY, hasRollCage
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matBody = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.54,
    microTexture: true, microKind: 'panel_lines', weathering: weatherMode
  });
  const matFrame = makeMat('mat_drum_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.72, metalness: 0.22, hdrMetalness: 0.40,
    microTexture: true, microKind: 'metal', weathering: weatherMode
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_drum_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_drum_glass', 'glass_clear', {
    color: '#A9DFF7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_drum_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
    if (matByName.mat_drum_frame) matByName.mat_drum_frame.color.set(p.frame);
    if (matByName.mat_drum_steel) matByName.mat_drum_steel.color.set(p.steel);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
    if (matByName.mat_drum_core) {
      matByName.mat_drum_core.color.set(gHex);
      setDayEmissive(matByName.mat_drum_core, gHex, 0.20);
      setNightEmissive(matByName.mat_drum_core, gHex, 1.35);
    }
  });

  // 1. Primary Watertight Lathe Drum Shell (recessed top deck, rolled chimes, dual rolling ribs)
  const y0 = L.baseY;
  const yRib1 = y0 + L.drumH * 0.30;
  const yRib2 = y0 + L.drumH * 0.65;
  const ribHalfH = 0.028 * S;
  const drumProfile = [
    [0, y0 + 0.012 * S],
    [L.rDrum - 0.025 * S, y0 + 0.012 * S],
    [L.rDrum - 0.012 * S, y0],
    [L.rChime, y0],
    [L.rChime, y0 + 0.028 * S],
    [L.rDrum, y0 + 0.040 * S],
    [L.rDrum, yRib1 - ribHalfH],
    [L.rRib, yRib1 - ribHalfH * 0.35],
    [L.rRib, yRib1 + ribHalfH * 0.35],
    [L.rDrum, yRib1 + ribHalfH],
    [L.rDrum, yRib2 - ribHalfH],
    [L.rRib, yRib2 - ribHalfH * 0.35],
    [L.rRib, yRib2 + ribHalfH * 0.35],
    [L.rDrum, yRib2 + ribHalfH],
    [L.rDrum, L.topRimY - 0.040 * S],
    [L.rChime, L.topRimY - 0.028 * S],
    [L.rChime, L.topRimY],
    [L.rDrum - 0.012 * S, L.topRimY],
    [L.rDrum - 0.018 * S, L.topDeckY],
    [0, L.topDeckY]
  ];
  const drumGeo = makeLatheProfile(drumProfile, lodSeg(26, 18), null, 38);
  const drumMesh = markNamedPart(makeMesh('drum_body', drumGeo, matBody));
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Top and bottom steel chime armor bands (stepped cleanly outside chimes)
  const chimeBandGeo = makeLatheProfile([
    [L.rChime - 0.002 * S, 0],
    [L.rChime + 0.007 * S, 0],
    [L.rChime + 0.007 * S, 0.026 * S],
    [L.rChime - 0.002 * S, 0.026 * S]
  ], lodSeg(24, 16), null, 35);
  const botChime = makeMesh('drum_chime_bot', chimeBandGeo, matFrame);
  botChime.position.y = y0 + 0.001 * S;
  animGroup.add(botChime);
  const topChime = makeMesh('drum_chime_top', chimeBandGeo, matFrame);
  topChime.position.y = L.topRimY - 0.027 * S;
  animGroup.add(topChime);
  chimeBandGeo.dispose();

  // 2. Base Support & Optional Tactical Roll-Cage Assembly
  if (L.hasRollCage) {
    const skidSpan = (L.rDrum + 0.055 * S) * 2;
    const skidX = L.rDrum * 0.72;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.skidH, skidSpan, 0.010 * S, 2, smoothVal));
    for (const sx of [-1, 1]) {
      const skid = markNamedPart(makeMesh(`cage_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matFrame));
      skid.position.set(sx * skidX, L.skidH * 0.5, 0);
      animGroup.add(skid);
    }
    skidGeo.dispose();

    const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidX * 2 + 0.02 * S, L.skidH * 0.68, 0.058 * S, 0.008 * S, 1, smoothVal));
    for (const sz of [-1, 1]) {
      const tie = makeMesh(`cage_skid_tie_${sz > 0 ? 'f' : 'b'}`, tieGeo, matFrame);
      tie.position.set(0, L.skidH * 0.56, sz * (L.rDrum + 0.018 * S));
      animGroup.add(tie);
    }
    tieGeo.dispose();

    // 4 vertical corner tactical roll-cage rails + rubber shock bumpers
    const cageR = L.rDrum + 0.044 * S;
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.048 * S, 0.010 * S, 2, 2.2));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.036 * S, 0.007 * S, 1, smoothVal));
    const cornerAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    cornerAngles.forEach((ang, idx) => {
      const cx = Math.cos(ang) * cageR;
      const cz = Math.sin(ang) * cageR;
      const inX = Math.cos(ang) * (L.rDrum - 0.015 * S);
      const inZ = Math.sin(ang) * (L.rDrum - 0.015 * S);
      const railPts = [
        [inX, L.skidH * 0.55, inZ],
        [cx, L.skidH * 0.75, cz],
        [cx, L.topRimY + 0.025 * S, cz],
        [inX, L.topRimY - 0.012 * S, inZ]
      ];
      const railGeo = makeTaperedTube(railPts, L.rCage, lodSeg(18, 12), lodSeg(8, 6));
      const rail = markNamedPart(makeMesh(`cage_rail_${idx + 1}`, railGeo, matFrame));
      animGroup.add(rail);
      railGeo.dispose();

      const topBumper = makeMesh(`cage_bumper_top_${idx + 1}`, bumperGeo, matRubber);
      topBumper.position.set(cx, L.topRimY - 0.010 * S, cz);
      topBumper.rotation.y = -ang;
      animGroup.add(topBumper);

      const midClamp = makeMesh(`cage_clamp_mid_${idx + 1}`, clampGeo, matSteel);
      midClamp.position.set(cx, y0 + L.drumH * 0.48, cz);
      midClamp.rotation.y = -ang;
      animGroup.add(midClamp);
    });
    bumperGeo.dispose();
    clampGeo.dispose();

    // Side carry handles bridging left and right cage rails
    const gripGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.14 * S, 0.012 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
      const hx = sx * (cageR + 0.008 * S);
      const hz = Math.sin(Math.PI * 0.25) * cageR;
      const hy = y0 + L.drumH * 0.48;
      const handlePts = [
        [sx * Math.cos(Math.PI * 0.25) * cageR, hy, -hz],
        [hx, hy, -hz * 0.55],
        [hx, hy, hz * 0.55],
        [sx * Math.cos(Math.PI * 0.25) * cageR, hy, hz]
      ];
      const hGeo = makeTaperedTube(handlePts, 0.013 * S, lodSeg(14, 10), 8);
      animGroup.add(makeMesh(`cage_handle_${sx > 0 ? 'l' : 'r'}`, hGeo, matSteel));
      hGeo.dispose();

      const grip = makeMesh(`cage_handle_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matRubber);
      grip.position.set(hx, hy, 0);
      animGroup.add(grip);
    }
    gripGeo.dispose();
  } else {
    // 4 heavy rubber stabilizer feet when uncaged (clean floor contact at y = 0)
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.skidH, 0.095 * S, 0.012 * S, 2, 2.3));
    for (const [fi, ang] of [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25].entries()) {
      const pad = makeMesh(`drum_foot_pad_${fi + 1}`, padGeo, matRubber);
      pad.position.set(Math.cos(ang) * (L.rDrum * 0.78), L.skidH * 0.5, Math.sin(ang) * (L.rDrum * 0.78));
      pad.rotation.y = -ang;
      animGroup.add(pad);
    }
    padGeo.dispose();
  }

  // 3. Recessed Top Deck: Main Hinged Armored Filler Hatch (lid_pivot at rear rim Z < 0)
  const collarGeo = makeLatheProfile([
    [0, L.topDeckY - 0.008 * S],
    [L.rHatch * 0.72, L.topDeckY - 0.008 * S],
    [L.rHatch * 0.72, L.topDeckY + L.hatchCollarH - 0.004 * S],
    [L.rHatch, L.topDeckY + L.hatchCollarH],
    [L.rHatch + 0.012 * S, L.topDeckY + L.hatchCollarH - 0.008 * S],
    [L.rHatch + 0.016 * S, L.topDeckY - 0.008 * S],
    [0, L.topDeckY - 0.008 * S]
  ], lodSeg(20, 14), null, 35);
  const collarMesh = markNamedPart(makeMesh('drum_hatch_collar', collarGeo, matFrame));
  collarMesh.position.set(0, 0, L.hatchZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const innerWellGeo = makeLatheProfile([
    [0, 0],
    [L.rHatch * 0.68, 0],
    [L.rHatch * 0.68, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(16, 12));
  const innerWell = makeMesh('drum_filler_well', innerWellGeo, matRubber);
  innerWell.position.set(0, L.topDeckY + 0.002 * S, L.hatchZ);
  animGroup.add(innerWell);
  innerWellGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topDeckY + L.hatchCollarH, L.hatchZ - L.rHatch], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const hatchCapGeo = makeLatheProfile([
    [0, 0],
    [L.rHatch + 0.008 * S, 0],
    [L.rHatch + 0.010 * S, 0.018 * S],
    [L.rHatch * 0.86, 0.032 * S],
    [L.rHatch * 0.45, 0.040 * S],
    [0, 0.042 * S]
  ], lodSeg(20, 14), null, 35);
  const hatchCap = markNamedPart(makeMesh('drum_hatch_lid', hatchCapGeo, matSteel));
  hatchCap.position.set(0, 0, L.rHatch);
  lidOffset.add(hatchCap);
  hatchCapGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, L.rHatch * 1.68, 0.005 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`hatch_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matFrame);
    rib.position.set(sx * 0.042 * S, 0.036 * S, L.rHatch);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.028 * S, 0.008 * S, 1, smoothVal));
  const hingeKnuckle = makeMesh('hatch_hinge_knuckle', hingeKnuckleGeo, matBrass);
  hingeKnuckle.position.set(0, 0.006 * S, 0.004 * S);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.028 * S, 0.007 * S, 1, smoothVal));
  const latch = makeMesh('hatch_front_latch', latchGeo, matBrass);
  latch.position.set(0, 0.010 * S, L.rHatch * 2 + 0.008 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 4. Secondary Top Deck Instruments: Pressure Gauge Pod, Vent Bung, & Status Beacon
  const gaugePos = [0.155 * S, L.topDeckY, 0.088 * S];
  const gaugeStemGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.024 * S, -0.010 * S],
    [0.024 * S, 0.012 * S],
    [0.015 * S, 0.018 * S],
    [0.015 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 12);
  const gaugeStem = makeMesh('drum_gauge_stem', gaugeStemGeo, matBrass);
  gaugeStem.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
  animGroup.add(gaugeStem);
  gaugeStemGeo.dispose();

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rGauge * 0.92, -0.018 * S],
    [L.rGauge, -0.010 * S],
    [L.rGauge, 0.016 * S],
    [L.rGauge * 0.90, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(18, 14), null, 35);
  const gaugeBody = markNamedPart(makeMesh('drum_gauge_pod', gaugeBodyGeo, matSteel));
  gaugeBody.position.set(gaugePos[0], gaugePos[1] + 0.056 * S, gaugePos[2] + 0.008 * S);
  gaugeBody.rotation.set(0.42, 0.18, 0);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_drum_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F5F2E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.78, Math.PI * 1.45);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.45, Math.PI * 1.82);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.82, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#242930';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.56, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#242930';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + r * 0.54, r * 1.1);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });
  mountSurfaceDecal('drum_gauge_dial_decal', gaugeBody, matGaugeDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: gaugeBody
  });

  // Hexagonal Pressure Vent Bung (right-rear of top deck)
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * 0.038 * S, Math.sin(a) * 0.038 * S]);
  }
  const bungGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.032 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 }));
  const bungMesh = markNamedPart(makeMesh('drum_vent_bung', bungGeo, matBrass));
  bungMesh.position.set(-0.150 * S, L.topDeckY + 0.010 * S, -0.095 * S);
  animGroup.add(bungMesh);
  bungGeo.dispose();

  // Status Beacon LED (left-rear of top deck, clear of lid sweep)
  const beaconBaseGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.032 * S, -0.008 * S],
    [0.032 * S, 0.018 * S],
    [0.022 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 14);
  const beaconBase = makeMesh('drum_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(0.148 * S, L.topDeckY, -0.118 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 1)));
  const beaconLens = markNamedPart(makeMesh('drum_status_beacon', beaconLensGeo, matCore, false));
  beaconLens.position.set(0.148 * S, L.topDeckY + 0.034 * S, -0.118 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 5. Front Tactical Spigot Manifold & Articulated Shutoff Valve (lever_pivot)
  const manifoldGeo = makeRecessedPanel(0.145 * S, 0.115 * S, 0.044 * S, 0.018 * S, 0.016 * S, 0.006 * S, { face: '+z' });
  const manifoldMesh = markNamedPart(makeMesh('drum_front_manifold', manifoldGeo, matFrame));
  manifoldMesh.position.set(0, L.manifoldY, L.rDrum - 0.004 * S);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.022 * S],
    [0.019 * S, 0.028 * S],
    [0.019 * S, 0.068 * S],
    [0.024 * S, 0.072 * S],
    [0.024 * S, 0.088 * S],
    [0.015 * S, 0.088 * S],
    [0, 0.082 * S]
  ], 14, null, 35);
  const nozzleMesh = markNamedPart(makeMesh('drum_front_nozzle', nozzleGeo, matBrass));
  nozzleMesh.rotation.x = Math.PI * 0.5;
  nozzleMesh.position.set(0, L.manifoldY - 0.010 * S, L.rDrum + 0.008 * S);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.manifoldY + 0.014 * S, L.rDrum + 0.048 * S], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -openAmount * Math.PI * 0.48] });

  const leverHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, smoothVal));
  leverOffset.add(makeMesh('valve_lever_hub', leverHubGeo, matSteel));
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.020 * S, 0.018 * S, 0.006 * S, 1, smoothVal));
  const leverArm = makeMesh('valve_lever_arm', leverArmGeo, matSteel);
  leverArm.position.set(0.045 * S, 0, 0.006 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.028 * S, 0.026 * S, 0.009 * S, 2, 2.2));
  const leverGrip = markNamedPart(makeMesh('valve_lever_grip', leverGripGeo, matCore, false));
  leverGrip.position.set(0.082 * S, 0, 0.006 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 6. Armored Fuel Sight-Glass Column (front-right shoulder, clear of front stencil)
  const sightAng = -0.68;
  const sightR = L.rDrum + 0.028 * S;
  const sightX = Math.sin(sightAng) * sightR;
  const sightZ = Math.cos(sightAng) * sightR;
  const sightYBot = y0 + L.drumH * 0.36;
  const sightYTop = y0 + L.drumH * 0.60;
  const sightH = sightYTop - sightYBot;

  const banjoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.055 * S, 0.007 * S, 1, smoothVal));
  for (const [bi, by] of [[1, sightYBot], [2, sightYTop]]) {
    const banjo = makeMesh(`sight_banjo_${bi}`, banjoGeo, matBrass);
    banjo.position.set(Math.sin(sightAng) * (L.rDrum + 0.012 * S), by, Math.cos(sightAng) * (L.rDrum + 0.012 * S));
    banjo.rotation.y = sightAng;
    animGroup.add(banjo);
  }
  banjoGeo.dispose();

  const sightCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rSight * 0.66, 0],
    [L.rSight * 0.66, sightH * 0.78],
    [0, sightH * 0.78]
  ], 12);
  const sightCore = markNamedPart(makeMesh('drum_sight_fuel', sightCoreGeo, matCore, false));
  sightCore.position.set(sightX, sightYBot + 0.008 * S, sightZ);
  animGroup.add(sightCore);
  sightCoreGeo.dispose();

  const sightGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rSight, 0],
    [L.rSight, sightH],
    [0, sightH]
  ], 14);
  const sightGlass = markNamedPart(makeMesh('drum_sight_glass', sightGlassGeo, matGlass, false));
  sightGlass.position.set(sightX, sightYBot, sightZ);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  for (const sSide of [-1, 1]) {
    const offA = sightAng + sSide * 0.09;
    const gx = Math.sin(offA) * (sightR + 0.010 * S);
    const gz = Math.cos(offA) * (sightR + 0.010 * S);
    makeStrutBetween(`sight_guard_${sSide > 0 ? 'l' : 'r'}`, [gx, sightYBot, gz], [gx, sightYTop, gz], 0.0045 * S, matSteel, { parent: animGroup });
  }

  // 7. Back-3/4 Polish: Welded Spine Seam + Coiled Rear Transfer Hose on Twin Hooks
  const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.drumH * 0.88, 0.016 * S, 0.005 * S, 1, smoothVal));
  const seamMesh = makeMesh('drum_rear_seam', seamGeo, matFrame);
  seamMesh.position.set(0, y0 + L.drumH * 0.50, -L.rDrum - 0.002 * S);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.048 * S, 0.006 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const hook = makeMesh(`rear_hose_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matSteel);
    hook.position.set(sx * 0.105 * S, y0 + L.drumH * 0.47, -L.rDrum - 0.012 * S);
    animGroup.add(hook);
  }
  hookGeo.dispose();

  const hoseYTop = y0 + L.drumH * 0.48;
  const hoseYBot = y0 + L.drumH * 0.16;
  const hoseZ = -L.rDrum - 0.024 * S;
  const hosePts = [
    [-0.105 * S, hoseYTop, hoseZ],
    [-0.145 * S, (hoseYTop + hoseYBot) * 0.5, hoseZ - 0.006 * S],
    [-0.085 * S, hoseYBot, hoseZ - 0.010 * S],
    [0.085 * S, hoseYBot, hoseZ - 0.010 * S],
    [0.145 * S, (hoseYTop + hoseYBot) * 0.5, hoseZ - 0.006 * S],
    [0.105 * S, hoseYTop, hoseZ],
    [0.0, hoseYTop + 0.028 * S, hoseZ - 0.004 * S],
    [-0.105 * S, hoseYTop, hoseZ]
  ];
  const hoseGeo = makeTaperedTube(hosePts, 0.015 * S, lodSeg(24, 16), 8);
  const hoseMesh = markNamedPart(makeMesh('drum_rear_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // 8. High-Contrast Tactical Hazard & Serial Stencil Decals
  const matHazardDecal = makeCanvasDecal('mat_drum_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F0B429';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillRect(0, h - 34, w, 34);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -40; x < w + 40; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 24, 0); ctx2d.lineTo(x + 6, 34); ctx2d.lineTo(x - 18, 34);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 34); ctx2d.lineTo(x + 24, h - 34); ctx2d.lineTo(x + 6, h); ctx2d.lineTo(x - 18, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    // Hazard diamond on left
    ctx2d.save();
    ctx2d.translate(106, h * 0.5);
    ctx2d.rotate(Math.PI * 0.25);
    ctx2d.fillStyle = '#D9383A';
    ctx2d.fillRect(-44, -44, 88, 88);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(-38, -38, 76, 76);
    ctx2d.restore();
    // Stylized flame glyph inside diamond
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(106, h * 0.5 - 26);
    ctx2d.quadraticCurveTo(128, h * 0.5, 118, h * 0.5 + 22);
    ctx2d.lineTo(94, h * 0.5 + 22);
    ctx2d.quadraticCurveTo(84, h * 0.5, 106, h * 0.5 - 26);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FLAMMABLE', 186, h * 0.46, w - 210);
    ctx2d.fillStyle = '#F0B429';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('JP-8 // TACTICAL', 186, h * 0.70, w - 210);
  }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });
  mountSurfaceDecal('drum_front_hazard_decal', drumMesh, matHazardDecal, [0.34 * S, 0.17 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearSpec = makeCanvasDecal('mat_drum_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#AEB9C6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UNIT 55-G', w * 0.5, 52, w - 36);
    ctx2d.fillStyle = '#F0B429';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MAX 45 PSI', w * 0.5, 92, w - 36);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.15 });
  mountSurfaceDecal('drum_rear_spec_decal', drumMesh, matRearSpec, [0.22 * S, 0.105 * S], {
    face: '-z',
    offsetUV: [0, 0.24 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.topDeckY + 0.015 * S, L.hatchZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.044 * S, L.rHatch], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.manifoldY - 0.010 * S, L.rDrum + 0.098 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_drum_body',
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